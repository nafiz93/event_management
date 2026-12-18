import { Router } from "express";
import { authController } from "./auth.controller";


const router=Router();

export const authRouter=router;

authRouter.post("/signup",authController.signup);
authRouter.post("/login",authController.login);
