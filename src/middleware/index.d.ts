import type { jwtPayload } from "../modules/auth/auth.service";

declare global {
  namespace Express {
    interface Request {
      user?: jwtPayload;
    }
  }
}
