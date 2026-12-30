import { expect, test } from "vitest";

import { PRODUCT_NAME } from "@shipitfast/protocol";

test("names the product", () => {
  expect(PRODUCT_NAME).toBe("Ship It Fast");
});
