import { Request, Response, NextFunction } from "express";
import { store } from "../data/store.js";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Non authentifié" });
    return;
  }
  const token = authHeader.slice(7);
  const user = store.getUserByToken(token);
  if (!user) {
    res.status(401).json({ message: "Token invalide ou expiré" });
    return;
  }
  (req as any).user = user;
  next();
}
