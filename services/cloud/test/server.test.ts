import { expect, test } from "vitest";

import { buildServer } from "../src/server.js";

test("starts, and has no routes yet", async () => {
  const server = buildServer();
  const response = await server.inject({ method: "GET", url: "/" });
  await server.close();

  expect(response.statusCode).toBe(404);
});
