import { Router } from "express";
import { randomUUID } from "crypto";
import { store, type User } from "../data/store";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.post("/auth/register", (req, res) => {
  const { name, email, phone, country, password } = req.body;
  if (!name || !email || !password) {
    res.status(422).json({ message: "Champs requis manquants" });
    return;
  }
  if (store.users.has(email)) {
    res.status(422).json({ message: "Email déjà utilisé" });
    return;
  }
  const user: User = {
    id: randomUUID(),
    name,
    email,
    phone: phone || "",
    country: country || "",
    password,
    created_at: new Date().toISOString(),
  };
  store.users.set(email, user);
  const token = store.createToken(email);
  const { password: _, ...safeUser } = user;
  res.status(201).json({ token, user: safeUser });
});

router.post("/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(422).json({ message: "Email et mot de passe requis" });
    return;
  }
  const user = store.users.get(email);
  if (!user || user.password !== password) {
    res.status(401).json({ message: "Email ou mot de passe incorrect" });
    return;
  }
  const token = store.createToken(email);
  const { password: _, ...safeUser } = user;
  res.json({ token, user: safeUser });
});

router.post("/auth/logout", requireAuth, (req, res) => {
  const token = (req.headers.authorization as string).slice(7);
  store.invalidateToken(token);
  res.json({ message: "Déconnecté avec succès" });
});

router.post("/auth/forgot-password", (req, res) => {
  const { email } = req.body;
  const user = store.users.get(email);
  if (!user) {
    res.status(404).json({ message: "Aucun compte avec cet email" });
    return;
  }
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  (store as any)._resetCodes = (store as any)._resetCodes || new Map();
  (store as any)._resetCodes.set(email, code);
  res.json({ message: "Code envoyé", code });
});

router.post("/auth/reset-password", (req, res) => {
  const { email, code, password } = req.body;
  const codes: Map<string, string> = (store as any)._resetCodes || new Map();
  if (codes.get(email) !== code) {
    res.status(400).json({ message: "Code incorrect" });
    return;
  }
  const user = store.users.get(email);
  if (!user) {
    res.status(404).json({ message: "Utilisateur introuvable" });
    return;
  }
  user.password = password;
  store.users.set(email, user);
  codes.delete(email);
  res.json({ message: "Mot de passe mis à jour" });
});

router.get("/auth/user", requireAuth, (req, res) => {
  const user = (req as any).user as User;
  const { password: _, ...safeUser } = user;
  res.json(safeUser);
});

router.put("/auth/user", requireAuth, (req, res) => {
  const user = (req as any).user as User;
  const { name, phone, country, photo } = req.body;
  const updated: User = {
    ...user,
    name: name ?? user.name,
    phone: phone ?? user.phone,
    country: country ?? user.country,
    photo: photo ?? user.photo,
  };
  store.users.set(user.email, updated);
  const { password: _, ...safeUser } = updated;
  res.json(safeUser);
});

router.put("/auth/password", requireAuth, (req, res) => {
  const user = (req as any).user as User;
  const { old_password, new_password } = req.body;
  if (user.password !== old_password) {
    res.status(400).json({ message: "Ancien mot de passe incorrect" });
    return;
  }
  user.password = new_password;
  store.users.set(user.email, user);
  res.json({ message: "Mot de passe modifié" });
});

export default router;
