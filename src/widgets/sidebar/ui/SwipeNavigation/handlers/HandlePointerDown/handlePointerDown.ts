import type { PointerEvent as ReactPointerEvent } from "react";
import { SCREEN_EDGE_THRESHOLD } from "../../constantSwipe";
import type { SwipeStartRef } from "../../SwipeStartRef.types";
import { INTERACTIVE_SELECTOR } from "./handlePointerDownConstant";

export function handlePointerDown(
  event: ReactPointerEvent<HTMLDivElement>,
  touchStart: SwipeStartRef,
) {
  if (event.pointerType !== "touch" || !event.isPrimary) return;

  const target = event.target;

  if (!(target instanceof Element)) return;

  const interactive = target.closest(INTERACTIVE_SELECTOR);

  if (interactive) return;

  const isNearScreenEdge =
    event.clientX <= SCREEN_EDGE_THRESHOLD ||
    event.clientX >= window.innerWidth - SCREEN_EDGE_THRESHOLD;

  if (isNearScreenEdge) return;

  touchStart.current = {
    pointerId: event.pointerId,
    x: event.clientX,
    y: event.clientY,
  };
}
