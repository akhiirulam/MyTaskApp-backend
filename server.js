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

const allowedOrigins = ["https://my-task-app-frontend-navy.vercel.app"];

app.get("/cors-test", (req, res) => {
  res.json({
    allowedOrigins,
    origin: req.headers.origin,
  });
});

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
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
