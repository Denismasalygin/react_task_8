import type { ComponentType, SVGProps } from "react";

export interface NavigationLink {
  path: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}
