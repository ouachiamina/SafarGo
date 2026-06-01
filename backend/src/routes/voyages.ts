import { Router } from "express";
import { voyages } from "../data/store";

const router = Router();

router.get("/voyages", (req, res) => {
  const { search, category, min_price, max_price } = req.query;

  let result = [...voyages];

  if (search) {
    const q = (search as string).toLowerCase();
    result = result.filter(
      (v) =>
        v.destination.toLowerCase().includes(q) ||
        v.country.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q)
    );
  }

  if (category && category !== "Tous") {
    result = result.filter((v) => v.category === category);
  }

  if (min_price) {
    result = result.filter((v) => v.price >= Number(min_price));
  }

  if (max_price) {
    result = result.filter((v) => v.price <= Number(max_price));
  }

  res.json({ data: result, total: result.length });
});

router.get("/voyages/:id", (req, res) => {
  const voyage = voyages.find((v) => v.id === req.params.id);
  if (!voyage) {
    res.status(404).json({ message: "Voyage introuvable" });
    return;
  }
  res.json(voyage);
});

export default router;
