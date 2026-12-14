import type { Page } from "@playwright/test";
import type { TouchPoint } from "../types/TouchPoint.types";
import { createTouchPoint } from "./createTouchPoint";

export async function performSwipe(page: Page, start: TouchPoint, end: TouchPoint) {
  const client = await page.context().newCDPSession(page);

  try {
    await client.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [createTouchPoint(start)],
    });

    const steps = 5;

    for (let step = 1; step <= steps; step++) {
      const progress = step / steps;

      await client.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [
          createTouchPoint({
            x: start.x + (end.x - start.x) * progress,
            y: start.y + (end.y - start.y) * progress,
          }),
        ],
      });
    }

    await client.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
  } finally {
    await client.detach();
  }
}
