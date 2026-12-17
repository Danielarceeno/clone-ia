import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 5000,
});

// Sem este tratamento, a queda de uma conexão ociosa derrubaria o servidor.
pool.on("error", (erro) => {
  console.error("Conexão ociosa com o banco caiu:", erro.message);
});

export function consultar(sql, valores) {
  return pool.query(sql, valores);
}
