import { Router } from "express";
import experiencesController from "../controllers/experiences.controller";
import bookingsController from "../controllers/bookings.controller";

const router = Router();

router.get("/experiences", experiencesController.list);
router.get("/experiences/:id", experiencesController.getById);
router.post("/bookings", bookingsController.create);
router.get("/bookings", bookingsController.list);

export default router;

