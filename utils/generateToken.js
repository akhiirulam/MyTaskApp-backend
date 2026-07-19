import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const tokenCreate = (res, id, next) => {
  try {
    const token = jwt.sign({ id }, process.env.JWT_KEY, { expiresIn: "30d" });
  } catch (error) {}
};
