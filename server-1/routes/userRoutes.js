import express from "express";
import {
  getUser,
  loginUser,
  registerUser,
} from "../controllers/userController.js";
import { getPublisshedImages } from "../controllers/messageController.js";
import { protect } from "../middleware/auth.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/data", protect, getUser);
userRouter.get("/published-images", protect, getPublisshedImages);

export default userRouter;
