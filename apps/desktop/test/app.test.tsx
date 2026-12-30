import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";

import { App } from "../src/app.js";

test("shows the product name", () => {
  expect(renderToStaticMarkup(<App />)).toContain("<h1>Ship It Fast</h1>");
});
