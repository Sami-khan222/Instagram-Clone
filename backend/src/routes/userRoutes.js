import express from "express";
import {
  getUserProfile,
  updateProfile,
  searchUsers,
  followUser,
  unfollowUser,
} from "../controllers/userController.js";
import { updateProfileValidator } from "../validators/userValidator.js";
import { protect } from "../middleware/auth.js";
import optionalAuth from "../middleware/optionalAuth.js";
import upload from "../middleware/upload.js";
import cloudinaryUpload from "../middleware/cloudinaryUpload.js";

const router = express.Router();

router.get("/search", searchUsers);
router.put(
  "/profile",
  protect,
  upload.single("avatar"),
  cloudinaryUpload("instagram-clone/avatars"),
  updateProfileValidator,
  updateProfile
);
router.post("/:id/follow", protect, followUser);
router.post("/:id/unfollow", protect, unfollowUser);
router.get("/:username", optionalAuth, getUserProfile);

export default router;
