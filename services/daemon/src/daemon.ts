import { PRODUCT_NAME } from "@shipitfast/protocol";

export const DAEMON_NAME = "shipitfastd";

export function describeDaemon(): string {
  return `${DAEMON_NAME}: the ${PRODUCT_NAME} daemon. It does nothing yet.`;
}
