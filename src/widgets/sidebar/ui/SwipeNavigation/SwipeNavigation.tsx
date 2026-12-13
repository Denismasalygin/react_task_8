"use client";

import type { SwipeNavigationProps } from "./SwipeNavigationProps.types";
import useSwipeNavigation from "./hooks/useSwipeNavigation";

export default function SwipeNavigation({ children, className }: SwipeNavigationProps) {
  const { handlePointerDown, handlePointerUp, handlePointerCancel } = useSwipeNavigation();

  return (
    <div
      className={className}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
    >
      {children}
    </div>
  );
}
