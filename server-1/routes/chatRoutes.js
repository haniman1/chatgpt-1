import express from "express";
import {
  creatChat,
  deleteChat,
  getChat,
} from "../controllers/chatController.js";
import { protect } from "../middleware/auth.js";

const chatRouter = express.Router();

chatRouter.get("/create", protect, creatChat);

chatRouter.get("/get", protect, getChat);

chatRouter.post("/delete", protect, deleteChat);

export default chatRouter;
