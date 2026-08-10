import express from "express";
import {
  getConversations,
  getOrCreateConversation,
  getMessages,
  sendMessage,
} from "../controllers/chatController.js";
import { sendMessageValidator } from "../validators/chatValidator.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.use(protect); // every chat route requires authentication

router.get("/conversations", getConversations);
router.post("/conversations/:userId", getOrCreateConversation);
router.get("/conversations/:id/messages", getMessages);
router.post("/conversations/:id/messages", sendMessageValidator, sendMessage);

export default router;
