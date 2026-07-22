import express from "express";
import {
  login,
  logout,
  profile,
  signup,
} from "../controller/authController.js";

const userRouter = express.Router();

userRouter.post("/login", login);
userRouter.post("/signup", signup);
userRouter.get("/profile", profile);
userRouter.post("/logout", logout);

export default userRouter;
