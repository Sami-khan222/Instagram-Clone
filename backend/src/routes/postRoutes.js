import express from "express";
import {
  createPost,
  getFeed,
  getPostById,
  getPostsByUser,
  updatePost,
  deletePost,
  likePost,
  unlikePost,
} from "../controllers/postController.js";
import { addComment } from "../controllers/commentController.js";
import { createPostValidator, commentValidator } from "../validators/postValidator.js";
import { protect } from "../middleware/auth.js";
import optionalAuth from "../middleware/optionalAuth.js";
import upload from "../middleware/upload.js";
import cloudinaryUpload from "../middleware/cloudinaryUpload.js";

const router = express.Router();

router.post(
  "/",
  protect,
  upload.single("image"),
  cloudinaryUpload("instagram-clone/posts"),
  createPostValidator,
  createPost
);
router.get("/", optionalAuth, getFeed);
router.get("/user/:userId", getPostsByUser);
router.get("/:id", optionalAuth, getPostById);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);
router.post("/:id/like", protect, likePost);
router.post("/:id/unlike", protect, unlikePost);
router.post("/:id/comment", protect, commentValidator, addComment);

export default router;
