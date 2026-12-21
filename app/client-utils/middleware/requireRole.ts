import { fromNodeHeaders } from "better-auth/node";
import type { Request, Response, NextFunction } from "express";
import { auth } from "../../../server/authentication/authConfig";
import Role from "@/server/server-utils/constants/role";

//pre-written code
export function requireRole(...allowedRoles: Role[]) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) return res.status(401).json({ error: "Unauthorized" });

    const role = (session.user as { role?: Role }).role;
    if (!role || !allowedRoles.includes(role)) {
      return res.status(403).json({ error: "Forbidden" });
    }

    res.locals.user = session.user;
    res.locals.session = session.session;
    next();
  };
}
