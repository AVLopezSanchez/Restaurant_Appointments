import { Router } from "express";
import { getUserController } from "../controllers/userControllers";
import { getUserByIdController } from "../controllers/userControllers";
import { userRegisterController } from "../controllers/userControllers";
import { userLoginController } from "../controllers/userControllers";

export const usersRouter: Router = Router();

usersRouter.get("/", getUserController);
usersRouter.get("/:id", getUserByIdController);
usersRouter.post("/register", userRegisterController);
usersRouter.post("/login", userLoginController);
