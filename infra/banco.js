import { Pool } from "pg";

// A DATABASE_URL (Vercel/Neon) tem prioridade e usa SSL com verificação do
// certificado, a menos que a própria URL peça sslmode=disable. Sem ela, usa as
// credenciais separadas do banco local, que não tem SSL.
function credenciais() {
  if (process.env.DATABASE_URL) {
    return { connectionString: process.env.DATABASE_URL, ssl: true };
  }
  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

const pool = new Pool({ ...credenciais(), connectionTimeoutMillis: 5000 });

// Sem este tratamento, a queda de uma conexão ociosa derrubaria o servidor.
pool.on("error", (erro) => {
  console.error("Conexão ociosa com o banco caiu:", erro.message);
});

export function consultar(sql, valores) {
  return pool.query(sql, valores);
}
