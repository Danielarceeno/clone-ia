import { consultar } from "../../../../infra/banco";

// O status precisa ser calculado a cada requisição, nunca no build.
export const dynamic = "force-dynamic";

const CONSULTA = `
  SELECT
    split_part(current_setting('server_version'), ' ', 1) AS versao,
    current_setting('max_connections')::int AS maximo_conexoes,
    (
      SELECT count(*)::int
      FROM pg_stat_activity
      WHERE datname = current_database()
    ) AS conexoes_abertas
`;

export async function GET() {
  const atualizado_em = new Date().toISOString();

  try {
    const { rows } = await consultar(CONSULTA);
    return Response.json({ atualizado_em, banco_de_dados: rows[0] });
  } catch (erro) {
    // O detalhe fica só no log, para não expor dados da infraestrutura.
    console.error("Falha ao consultar o status do banco:", erro);
    return Response.json(
      { atualizado_em, erro: "Banco de dados indisponível." },
      { status: 503 },
    );
  }
}
