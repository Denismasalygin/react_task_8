import "express-serve-static-core";
export interface JwtPayload {
  userId: string;
  role: string;
}

declare module "express-serve-static-core" {
  interface Request {
    userId?: string;
    userRole?: string;
  }
}
