import Confete from "./confete";

// Regenera a página em segundo plano no máximo a cada 60s (ISR), em vez de
// bloquear cada requisição esperando a API do TabNews.
export const revalidate = 60;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new",
      { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) },
    );
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Page() {
  const total = await buscarTotalDeConteudos();

  return (
    <main>
      <Confete />
      <p className="selo">🚧 Em construção 🚧</p>
      <h1>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </h1>
      <p className="total">
        {total === null ? (
          "Não foi possível carregar o total de conteúdos agora."
        ) : (
          <>
            <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos já
            publicados no TabNews
          </>
        )}
      </p>
      <a
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        Visite o TabNews oficial →
      </a>
    </main>
  );
}
