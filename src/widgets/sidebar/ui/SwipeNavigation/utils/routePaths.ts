import type { RoutePath } from "../RoutePath.type";
import { navigationLinks } from "../../../config/navigation";

export const routePaths: RoutePath[] = Object.values(navigationLinks).map((item) => item.path);
