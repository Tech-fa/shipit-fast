import { expect, test } from "vitest";

import appConfig from "../app.json";
import { APP_TITLE } from "../src/title";

test("shows the same name as the phone's home screen", () => {
  expect(APP_TITLE).toBe(appConfig.expo.name);
});
