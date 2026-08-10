import { validationResult } from "express-validator";
import Comment from "../models/Comment.js";
import Post from "../models/Post.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

// @desc    Add a comment to a post
// @route   POST /api/posts/:id/comment
// @access  Private
export const addComment = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, "Validation failed", errors.array().map((e) => e.msg));
  }

  const post = await Post.findById(req.params.id);
  if (!post) throw new ApiError(404, "Post not found");

  const comment = await Comment.create({
    user: req.user._id,
    post: post._id,
    text: req.body.text,
  });

  post.commentsCount += 1;
  await post.save();

  const populated = await comment.populate("user", "name username avatar");

  res.status(201).json(new ApiResponse(201, { comment: populated }, "Comment added"));
});

// @desc    Delete own comment
// @route   DELETE /api/comments/:id
// @access  Private
export const deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) throw new ApiError(404, "Comment not found");

  if (!comment.user.equals(req.user._id)) {
    throw new ApiError(403, "You can only delete your own comments");
  }

  await Post.findByIdAndUpdate(comment.post, { $inc: { commentsCount: -1 } });
  await comment.deleteOne();

  res.status(200).json(new ApiResponse(200, null, "Comment deleted"));
});
