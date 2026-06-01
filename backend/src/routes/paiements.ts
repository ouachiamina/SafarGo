import { Router } from "express";
import { randomUUID } from "crypto";
import {
  store,
  type User,
  type PaymentMethod,
  type Payment,
} from "../data/store";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.get("/paiements/methods", requireAuth, (req, res) => {
  const user = (req as any).user as User;
  const methods = store.getUserPaymentMethods(user.id);
  res.json({ data: methods });
});

router.post("/paiements/methods", requireAuth, (req, res) => {
  const user = (req as any).user as User;
  const { type, last4, expiry, holder } = req.body;

  const existing = store.getUserPaymentMethods(user.id);
  const isDefault = existing.length === 0;

  const method: PaymentMethod = {
    id: randomUUID(),
    user_id: user.id,
    type: type || "visa",
    last4: last4 || "0000",
    expiry: expiry || "12/28",
    holder: holder || user.name,
    is_default: isDefault,
  };

  store.paymentMethods.set(method.id, method);
  res.status(201).json(method);
});

router.delete("/paiements/methods/:id", requireAuth, (req, res) => {
  const user = (req as any).user as User;
  const method = store.paymentMethods.get(req.params.id);

  if (!method || method.user_id !== user.id) {
    res.status(404).json({ message: "Méthode introuvable" });
    return;
  }

  store.paymentMethods.delete(req.params.id);
  res.json({ message: "Méthode supprimée" });
});

router.get("/paiements/history", requireAuth, (req, res) => {
  const user = (req as any).user as User;
  const history = store.getUserPayments(user.id);
  res.json({ data: history });
});

router.post("/paiements/pay", requireAuth, (req, res) => {
  const user = (req as any).user as User;
  const { reservation_id, method_id } = req.body;

  const reservation = store.reservations.get(reservation_id);
  if (!reservation || reservation.user_id !== user.id) {
    res.status(404).json({ message: "Réservation introuvable" });
    return;
  }

  const method = store.paymentMethods.get(method_id);
  if (!method || method.user_id !== user.id) {
    res.status(404).json({ message: "Méthode de paiement introuvable" });
    return;
  }

  const payment: Payment = {
    id: randomUUID(),
    user_id: user.id,
    reservation_id,
    amount: reservation.total_price,
    status: "reussi",
    method: `${method.type.toUpperCase()} ****${method.last4}`,
    created_at: new Date().toISOString(),
    description: `Voyage à ${reservation.voyage.destination}`,
  };

  store.payments.set(payment.id, payment);
  reservation.status = "confirmee";
  store.reservations.set(reservation.id, reservation);

  res.status(201).json(payment);
});

export default router;
