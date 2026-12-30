import { expect, test } from "vitest";

import { describeDaemon } from "../src/daemon.js";

test("says which program and product it is", () => {
  expect(describeDaemon()).toMatch(/^shipitfastd: the Ship It Fast daemon/);
});
