import { validationResult } from "express-validator";
import User from "../models/User.js";
import Post from "../models/Post.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import { deleteImage } from "../services/cloudinaryService.js";

// @desc    Get a user's public profile by username
// @route   GET /api/users/:username
// @access  Public
export const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findOne({ username: req.params.username.toLowerCase() });
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const postsCount = await Post.countDocuments({ user: user._id });

  const isFollowing = req.user ? user.followers.some((id) => id.equals(req.user._id)) : false;

  res.status(200).json(
    new ApiResponse(200, {
      user: { ...user.toPublicJSON(), postsCount },
      isFollowing,
      isOwnProfile: req.user ? user._id.equals(req.user._id) : false,
    })
  );
});

// @desc    Update own profile
// @route   PUT /api/users/profile
// @access  Private
export const updateProfile = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ApiError(400, "Validation failed", errors.array().map((e) => e.msg));
  }

  const { name, username, bio } = req.body;
  const user = await User.findById(req.user._id);

  if (username && username.toLowerCase() !== user.username) {
    const taken = await User.findOne({ username: username.toLowerCase() });
    if (taken) throw new ApiError(409, "Username is already taken");
    user.username = username.toLowerCase();
  }

  if (name !== undefined) user.name = name;
  if (bio !== undefined) user.bio = bio;

  // Avatar upload: multer buffers the file, cloudinaryUpload middleware pushes it to Cloudinary
  if (req.uploadedImage) {
    if (user.avatar?.publicId) {
      await deleteImage(user.avatar.publicId);
    }
    user.avatar = {
      url: req.uploadedImage.url,
      publicId: req.uploadedImage.publicId,
    };
  }

  await user.save();

  res.status(200).json(new ApiResponse(200, { user: user.toPublicJSON() }, "Profile updated"));
});

// @desc    Search users by username or name
// @route   GET /api/users/search?q=
// @access  Public
export const searchUsers = asyncHandler(async (req, res) => {
  const { q } = req.query;

  if (!q || !q.trim()) {
    return res.status(200).json(new ApiResponse(200, { users: [] }));
  }

  const regex = new RegExp(q.trim(), "i");

  const users = await User.find({
    $or: [{ username: regex }, { name: regex }],
  })
    .select("name username avatar")
    .limit(20);

  res.status(200).json(new ApiResponse(200, { users }));
});

// @desc    Follow a user
// @route   POST /api/users/:id/follow
// @access  Private
export const followUser = asyncHandler(async (req, res) => {
  const targetId = req.params.id;

  if (targetId === req.user._id.toString()) {
    throw new ApiError(400, "You cannot follow yourself");
  }

  const targetUser = await User.findById(targetId);
  if (!targetUser) throw new ApiError(404, "User not found");

  const currentUser = await User.findById(req.user._id);

  if (targetUser.followers.some((id) => id.equals(currentUser._id))) {
    throw new ApiError(409, "Already following this user");
  }

  targetUser.followers.push(currentUser._id);
  currentUser.following.push(targetUser._id);

  await targetUser.save();
  await currentUser.save();

  res.status(200).json(
    new ApiResponse(200, {
      followersCount: targetUser.followers.length,
      followingCount: currentUser.following.length,
    }, "Followed successfully")
  );
});

// @desc    Unfollow a user
// @route   POST /api/users/:id/unfollow
// @access  Private
export const unfollowUser = asyncHandler(async (req, res) => {
  const targetId = req.params.id;

  const targetUser = await User.findById(targetId);
  if (!targetUser) throw new ApiError(404, "User not found");

  const currentUser = await User.findById(req.user._id);

  targetUser.followers = targetUser.followers.filter((id) => !id.equals(currentUser._id));
  currentUser.following = currentUser.following.filter((id) => !id.equals(targetUser._id));

  await targetUser.save();
  await currentUser.save();

  res.status(200).json(
    new ApiResponse(200, {
      followersCount: targetUser.followers.length,
      followingCount: currentUser.following.length,
    }, "Unfollowed successfully")
  );
});
