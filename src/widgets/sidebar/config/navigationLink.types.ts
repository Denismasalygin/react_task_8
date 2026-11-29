import type { ComponentType, SVGProps } from "react";

export interface NavigationLink {
  label: string;
  path: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}
