import { Router } from "express";
import { getAppointmentsController } from "../controllers/appointmentsControllers";
import { getAppointmenByIdController } from "../controllers/appointmentsControllers";
import { appointmentAddController } from "../controllers/appointmentsControllers";
import { appointmentsCancelController } from "../controllers/appointmentsControllers";

export const appointmentsRouter: Router = Router();

appointmentsRouter.get("/", getAppointmentsController);
appointmentsRouter.get("/:id", getAppointmenByIdController);
appointmentsRouter.post("/schedule", appointmentAddController);
appointmentsRouter.put("/cancel/:id", appointmentsCancelController);
