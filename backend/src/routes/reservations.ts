import { Router } from "express";
import { randomUUID } from "crypto";
import { store, voyages, type Reservation, type User } from "../data/store";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.get("/reservations", requireAuth, (req, res) => {
  const user = (req as any).user as User;
  const userReservations = store.getUserReservations(user.id);
  res.json({ data: userReservations });
});

router.post("/reservations", requireAuth, (req, res) => {
  const user = (req as any).user as User;
  const { voyage_id, departure_date, passengers } = req.body;

  if (!voyage_id || !departure_date || !passengers) {
    res.status(422).json({ message: "Champs requis manquants" });
    return;
  }

  const voyage = voyages.find((v) => v.id === voyage_id);
  if (!voyage) {
    res.status(404).json({ message: "Voyage introuvable" });
    return;
  }

  const reservation: Reservation = {
    id: randomUUID(),
    user_id: user.id,
    voyage_id,
    voyage,
    departure_date,
    passengers: Number(passengers),
    total_price: voyage.price * Number(passengers),
    status: "en_attente",
    created_at: new Date().toISOString(),
  };

  store.reservations.set(reservation.id, reservation);
  res.status(201).json(reservation);
});

router.put("/reservations/:id/cancel", requireAuth, (req, res) => {
  const user = (req as any).user as User;
  const reservation = store.reservations.get(req.params.id);

  if (!reservation) {
    res.status(404).json({ message: "Réservation introuvable" });
    return;
  }

  if (reservation.user_id !== user.id) {
    res.status(403).json({ message: "Non autorisé" });
    return;
  }

  reservation.status = "annulee";
  store.reservations.set(reservation.id, reservation);
  res.json(reservation);
});

router.delete("/reservations/:id", requireAuth, (req, res) => {
  const user = (req as any).user as User;
  const reservation = store.reservations.get(req.params.id);

  if (!reservation) {
    res.status(404).json({ message: "Réservation introuvable" });
    return;
  }

  if (reservation.user_id !== user.id) {
    res.status(403).json({ message: "Non autorisé" });
    return;
  }

  store.reservations.delete(req.params.id);
  res.json({ message: "Réservation supprimée" });
});

export default router;
