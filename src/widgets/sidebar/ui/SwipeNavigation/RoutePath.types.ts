import { navigationLinks } from "../../config/navigation";

export type RoutePath = (typeof navigationLinks)[keyof typeof navigationLinks]["path"];
