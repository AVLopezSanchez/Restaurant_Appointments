import { Router } from "express";
import { usersRouter } from "./usersRouters";
import { appointmentsRouter } from "./appointmentRouter";

export const router: Router = Router();

router.use("/users", usersRouter);
router.use("/appointment", appointmentsRouter);
