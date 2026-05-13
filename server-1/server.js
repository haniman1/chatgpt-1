import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import userRouter from "./routes/userRoutes.js";
import chatRouter from "./routes/chatRoutes.js";
import messageRouter from "./routes/messageRoutes.js";
import creditRouter from "./routes/creditRouter.js";
import { StripeWebhooks } from "./controllers/webhook.js";

const app = express();

const PORT = 3000;

// middleware
app.use(cors());
app.use(express.json());

// routes
app.get("/", (req, res) => res.send("server is live"));
app.use("/api/user", userRouter);
app.use("/api/chat", chatRouter);
app.use("/api/message", messageRouter);
app.use("/api/credit", creditRouter);

const startServer = async () => {
  await connectDB();

  //strip webhook route
  app.post(
    "api/stripe",
    express.raw({ type: "application/json" }),
    StripeWebhooks,
  );
  app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`);
  });
};

startServer();
