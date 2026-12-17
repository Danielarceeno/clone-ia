import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { setTimeout as esperar } from "node:timers/promises";
import { parseEnv } from "node:util";

// Chama o Next direto pelo Node, sem npm/npx no meio, para que o sinal de
// encerramento chegue ao próprio servidor.
const next = createRequire(import.meta.url).resolve("next/dist/bin/next");

const ARQUIVO_ENV = ".env.development";
if (!existsSync(ARQUIVO_ENV)) {
  throw new Error(`Crie o ${ARQUIVO_ENV} a partir do .env.example.`);
}
const variaveis = parseEnv(readFileSync(ARQUIVO_ENV, "utf8"));

// O Vitest define NODE_ENV=test, mas o build e o servidor são de produção. As
// variáveis do arquivo têm prioridade e a DATABASE_URL fica vazia, para o teste
// só acessar o banco local, mesmo que exista uma URL no terminal ou no .env.
const opcoes = {
  stdio: "inherit",
  env: {
    ...process.env,
    ...variaveis,
    DATABASE_URL: "",
    NODE_ENV: "production",
  },
};

const TEMPO_LIMITE = 30_000;

async function buscarPortaLivre() {
  const servidor = createServer().listen(0, "127.0.0.1");
  await once(servidor, "listening");
  const { port } = servidor.address();
  servidor.close();
  await once(servidor, "close");
  return port;
}

async function esperarServidor(url, processo) {
  const limite = Date.now() + TEMPO_LIMITE;
  while (Date.now() < limite) {
    if (processo.exitCode !== null || processo.signalCode !== null) {
      throw new Error("O servidor encerrou antes de ficar pronto.");
    }
    try {
      await fetch(url, { signal: AbortSignal.timeout(5000) });
      return;
    } catch {
      await esperar(200);
    }
  }
  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE / 1000}s.`);
}

async function desligar(processo) {
  if (processo.exitCode !== null || processo.signalCode !== null) return;
  const saiu = once(processo, "exit");
  processo.kill("SIGTERM");
  const forcar = setTimeout(() => processo.kill("SIGKILL"), 5000);
  await saiu;
  clearTimeout(forcar);
}

// Roda uma vez antes de todos os testes; a função retornada roda no final,
// mesmo quando algum teste falha.
export default async function setup(projeto) {
  // Não faz nada se o banco já estiver ligado. Ele continua ligado no final,
  // porque também é o banco de desenvolvimento.
  const banco = spawnSync("docker", ["compose", "up", "-d", "--wait"], opcoes);
  if (banco.status !== 0) throw new Error("Não foi possível ligar o banco.");

  const build = spawnSync(process.execPath, [next, "build"], opcoes);
  if (build.status !== 0) throw new Error("O build falhou.");

  const porta = await buscarPortaLivre();
  const url = `http://127.0.0.1:${porta}`;
  const servidor = spawn(
    process.execPath,
    [next, "start", "--hostname", "127.0.0.1", "--port", String(porta)],
    opcoes,
  );
  // Garantia extra caso o Vitest seja interrompido antes da limpeza.
  process.once("exit", () => servidor.kill("SIGKILL"));

  try {
    await esperarServidor(url, servidor);
  } catch (erro) {
    await desligar(servidor);
    throw erro;
  }

  projeto.provide("url", url);
  projeto.provide("banco", {
    host: variaveis.POSTGRES_HOST,
    port: Number(variaveis.POSTGRES_PORT),
    user: variaveis.POSTGRES_USER,
    password: variaveis.POSTGRES_PASSWORD,
    database: variaveis.POSTGRES_DB,
  });
  return () => desligar(servidor);
}
