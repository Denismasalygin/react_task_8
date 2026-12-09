import type { Page } from "@playwright/test";
import type { TouchPoint } from "../types/TouchPoint.types";
import { createTouchPoint } from "./createTouchPoint";

export async function cancelTouch(page: Page, point: TouchPoint) {
  const client = await page.context().newCDPSession(page);

  try {
    await client.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [createTouchPoint(point)],
    });

    await client.send("Input.dispatchTouchEvent", {
      type: "touchCancel",
      touchPoints: [],
    });
  } finally {
    await client.detach();
  }
}
