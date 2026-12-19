import type { PointerEvent as ReactPointerEvent } from "react";
import type { SwipeStartRef } from "../../SwipeStartRef.type";
import type { RoutePath } from "../../RoutePath.type";

export interface HandlePointerUpParams {
  event: ReactPointerEvent<HTMLDivElement>;
  touchStart: SwipeStartRef;
  pathname: string;
  navigate: (path: RoutePath) => void;
}
