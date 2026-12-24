import { expect, test, vi } from "vitest";

// Temporário: prova que o CI bloqueia cada erro. Será removido antes do merge.

test("variável não usada", () => {
  const naoUsada = 1;

  expect(true).toBe(true);
});

test("mock", () => {
  const funcao = vi.fn(() => 42);

  expect(funcao()).toBe(42);
});

test("expect que nunca é executado", () => {
  [].forEach((item) => {
    expect(item).toBe(1);
  });
});
