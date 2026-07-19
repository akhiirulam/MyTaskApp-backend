import express from "express";
import { login, signup } from "../controller/authController.js";

const userRouter = express.Router();

userRouter.post("/login", login);
userRouter.post("/signup", signup);

export default userRouter;
