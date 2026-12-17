import { expect, inject, test } from "vitest";

const url = inject("url");

test('a home retorna 200 e mostra "Em construção"', async () => {
  const resposta = await fetch(url);
  const html = await resposta.text();
  // Olha só o conteúdo da página: o <title> também fala em "Em Construção".
  const conteudo = html.match(/<main[\s>].*?<\/main>/s)?.[0];

  expect(resposta.status).toBe(200);
  expect(conteudo).toContain("Em construção");
});

test("um endereço que não existe retorna 404", async () => {
  const resposta = await fetch(`${url}/endereco-que-nao-existe`);

  expect(resposta.status).toBe(404);
});
