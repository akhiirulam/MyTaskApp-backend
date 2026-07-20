import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { connectDb } from "./utils/dbConfig.js";
import router from "./routes/router.js";

const app = express();

app.use(express.json());
app.use(cookieParser());

dotenv.config();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://my-task-app-frontend-navy.vercel.app",
    ],
    credentials: true,
  }),
);

app.use("/", router);

const PORT = process.env.PORT || "5500";

const startServer = async () => {
  try {
    await connectDb();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

startServer();
