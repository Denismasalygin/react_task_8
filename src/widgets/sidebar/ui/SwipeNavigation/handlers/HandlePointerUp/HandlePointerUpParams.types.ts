import type { PointerEvent as ReactPointerEvent } from "react";
import type { SwipeStartRef } from "../../SwipeStartRef.types";
import type { RoutePath } from "../../RoutePath.types";

export interface HandlePointerUpParams {
  event: ReactPointerEvent<HTMLDivElement>;
  touchStart: SwipeStartRef;
  pathname: string;
  navigate: (path: RoutePath) => void;
}
