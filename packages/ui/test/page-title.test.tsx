import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";

import { PageTitle } from "@shipitfast/ui";

test("renders its text as the main heading", () => {
  expect(renderToStaticMarkup(<PageTitle>Projects</PageTitle>)).toBe("<h1>Projects</h1>");
});
