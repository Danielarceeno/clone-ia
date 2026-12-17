import { Client } from "pg";
import { expect, inject, onTestFinished, test } from "vitest";

const rota = `${inject("url")}/api/v1/status`;

async function conectar() {
  const cliente = new Client({ connectionString: inject("urlDoBanco") });
  await cliente.connect();
  onTestFinished(() => cliente.end());
  return cliente;
}

test("GET /api/v1/status retorna a data e hora atuais", async () => {
  const antes = Date.now();
  const resposta = await fetch(rota);
  const { atualizado_em } = await resposta.json();

  expect(resposta.status).toBe(200);
  expect(new Date(atualizado_em).toISOString()).toBe(atualizado_em);
  expect(Date.parse(atualizado_em)).toBeGreaterThanOrEqual(antes);
  expect(Date.parse(atualizado_em)).toBeLessThanOrEqual(Date.now());
});

test("GET /api/v1/status retorna os dados reais do banco", async () => {
  // Três conexões do teste, mais pelo menos uma da aplicação.
  const [cliente] = await Promise.all([conectar(), conectar(), conectar()]);
  const versao = await cliente.query("SHOW server_version");
  const maximo = await cliente.query("SHOW max_connections");

  const resposta = await fetch(rota);
  const { banco_de_dados: banco } = await resposta.json();

  expect(resposta.status).toBe(200);
  expect(banco.versao).toBe(versao.rows[0].server_version.split(" ")[0]);
  expect(banco.maximo_conexoes).toBe(Number(maximo.rows[0].max_connections));
  expect(banco.conexoes_abertas).toBeGreaterThanOrEqual(4);
  expect(banco.conexoes_abertas).toBeLessThanOrEqual(banco.maximo_conexoes);
});
