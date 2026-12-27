import type { Request, Response, NextFunction } from "express";
import type { IdentityVerifierPort } from "../../../../../../modules/auth/application/ports/outbound/identity-verifier.port.ts";

export const authGuard = (identityVerifier: IdentityVerifierPort) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const [scheme, token] = req.headers.authorization?.split(" ") ?? [];
    if (scheme !== "Bearer" || !token) {
      res.status(401).json({ error: "Missing token" });
      return;
    }

    const user = await identityVerifier.verify(token);
    if (user == null) {
      res.status(401).json({ error: "Invalid token" });
      return;
    }
    req.user = user;
    next();
  };
};
