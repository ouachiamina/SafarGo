import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import authRouter from "./auth.js";
import voyagesRouter from "./voyages.js";
import reservationsRouter from "./reservations.js";
import paiementsRouter from "./paiements.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(voyagesRouter);
router.use(reservationsRouter);
router.use(paiementsRouter);

export default router;
