import type { TouchPoint } from "../types/TouchPoint.types";

export function createTouchPoint(point: TouchPoint) {
  return {
    ...point,
    id: 1,
    radiusX: 2,
    radiusY: 2,
    force: 1,
  };
}
