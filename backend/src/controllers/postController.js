import { validationResult } from "express-validator";
import Post from "../models/Post.js";
import Comment from "../models/Comment.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import { deleteImage } from "../services/cloudinaryService.js";

const POPULATE_USER = "name username avatar";

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private
export const createPost = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, "Validation failed", errors.array().map((e) => e.msg));
  }

  if (!req.uploadedImage) {
    throw new ApiError(400, "Post image is required");
  }

  const post = await Post.create({
    user: req.user._id,
    image: { url: req.uploadedImage.url, publicId: req.uploadedImage.publicId },
    caption: req.body.caption || "",
  });

  const populated = await post.populate("user", POPULATE_USER);

  res.status(201).json(new ApiResponse(201, { post: populated }, "Post created successfully"));
});

// @desc    Get home feed (paginated, latest first)
// @route   GET /api/posts?page=1&limit=10
// @access  Public
export const getFeed = asyncHandler(async (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit) || 10, 30);
  const skip = (page - 1) * limit;

  const [posts, total] = await Promise.all([
    Post.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("user", POPULATE_USER),
    Post.countDocuments(),
  ]);

  const userId = req.user?._id?.toString();
  const postsWithMeta = posts.map((post) => ({
    ...post.toObject(),
    likesCount: post.likes.length,
    isLiked: userId ? post.likes.some((id) => id.toString() === userId) : false,
  }));

  res.status(200).json(
    new ApiResponse(200, {
      posts: postsWithMeta,
      pagination: {
        page,
        limit,
        total,
        hasMore: skip + posts.length < total,
      },
    })
  );
});

// @desc    Get single post details
// @route   GET /api/posts/:id
// @access  Public
export const getPostById = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id).populate("user", POPULATE_USER);
  if (!post) throw new ApiError(404, "Post not found");

  const comments = await Comment.find({ post: post._id })
    .sort({ createdAt: -1 })
    .populate("user", POPULATE_USER);

  const userId = req.user?._id?.toString();

  res.status(200).json(
    new ApiResponse(200, {
      post: {
        ...post.toObject(),
        likesCount: post.likes.length,
        isLiked: userId ? post.likes.some((id) => id.toString() === userId) : false,
      },
      comments,
    })
  );
});

// @desc    Get all posts by a specific user
// @route   GET /api/posts/user/:userId
// @access  Public
export const getPostsByUser = asyncHandler(async (req, res) => {
  const posts = await Post.find({ user: req.params.userId })
    .sort({ createdAt: -1 })
    .populate("user", POPULATE_USER);

  res.status(200).json(new ApiResponse(200, { posts }));
});

// @desc    Update own post caption
// @route   PUT /api/posts/:id
// @access  Private
export const updatePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) throw new ApiError(404, "Post not found");

  if (!post.user.equals(req.user._id)) {
    throw new ApiError(403, "You can only edit your own posts");
  }

  if (req.body.caption !== undefined) {
    post.caption = req.body.caption;
  }

  await post.save();
  const populated = await post.populate("user", POPULATE_USER);

  res.status(200).json(new ApiResponse(200, { post: populated }, "Post updated"));
});

// @desc    Delete own post
// @route   DELETE /api/posts/:id
// @access  Private
export const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) throw new ApiError(404, "Post not found");

  if (!post.user.equals(req.user._id)) {
    throw new ApiError(403, "You can only delete your own posts");
  }

  await deleteImage(post.image.publicId);
  await Comment.deleteMany({ post: post._id });
  await post.deleteOne();

  res.status(200).json(new ApiResponse(200, null, "Post deleted"));
});

// @desc    Like a post
// @route   POST /api/posts/:id/like
// @access  Private
export const likePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) throw new ApiError(404, "Post not found");

  if (post.likes.some((id) => id.equals(req.user._id))) {
    throw new ApiError(409, "Post already liked");
  }

  post.likes.push(req.user._id);
  await post.save();

  res.status(200).json(new ApiResponse(200, { likesCount: post.likes.length, isLiked: true }));
});

// @desc    Unlike a post
// @route   POST /api/posts/:id/unlike
// @access  Private
export const unlikePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) throw new ApiError(404, "Post not found");

  post.likes = post.likes.filter((id) => !id.equals(req.user._id));
  await post.save();

  res.status(200).json(new ApiResponse(200, { likesCount: post.likes.length, isLiked: false }));
});
