import { inject, test } from "vitest";

test("GET /api/v1/status responde", async () => {
  await fetch(`${inject("url")}/api/v1/status`);
});
