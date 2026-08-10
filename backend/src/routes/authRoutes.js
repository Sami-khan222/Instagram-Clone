import express from "express";
import { register, login, getMe, logout } from "../controllers/authController.js";
import { registerValidator, loginValidator } from "../validators/authValidator.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", registerValidator, register);
router.post("/login", loginValidator, login);
router.get("/me", protect, getMe);
router.post("/logout", protect, logout);

export default router;
