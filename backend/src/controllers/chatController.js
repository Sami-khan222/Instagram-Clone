import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

const POPULATE_USER = "name username avatar";

// @desc    Get all conversations for the logged-in user, sorted by most recent activity
// @route   GET /api/chat/conversations
// @access  Private
export const getConversations = asyncHandler(async (req, res) => {
  const conversations = await Conversation.find({ participants: req.user._id })
    .sort({ updatedAt: -1 })
    .populate("participants", POPULATE_USER);

  const userId = req.user._id.toString();

  // For each conversation, attach the "other" participant and unread count
  const enriched = await Promise.all(
    conversations.map(async (conv) => {
      const otherUser = conv.participants.find((p) => p._id.toString() !== userId);
      const unreadCount = await Message.countDocuments({
        conversation: conv._id,
        sender: { $ne: req.user._id },
        readBy: { $ne: req.user._id },
      });

      return {
        _id: conv._id,
        otherUser,
        lastMessage: conv.lastMessage,
        unreadCount,
        updatedAt: conv.updatedAt,
      };
    })
  );

  res.status(200).json(new ApiResponse(200, { conversations: enriched }));
});

// @desc    Get (or create) a 1:1 conversation with another user
// @route   POST /api/chat/conversations/:userId
// @access  Private
export const getOrCreateConversation = asyncHandler(async (req, res) => {
  const otherUserId = req.params.userId;

  if (otherUserId === req.user._id.toString()) {
    throw new ApiError(400, "You cannot start a conversation with yourself");
  }

  let conversation = await Conversation.findOne({
    participants: { $all: [req.user._id, otherUserId], $size: 2 },
  }).populate("participants", POPULATE_USER);

  if (!conversation) {
    conversation = await Conversation.create({
      participants: [req.user._id, otherUserId],
    });
    conversation = await conversation.populate("participants", POPULATE_USER);
  }

  const otherUser = conversation.participants.find(
    (p) => p._id.toString() !== req.user._id.toString()
  );

  res.status(200).json(
    new ApiResponse(200, {
      conversation: {
        _id: conversation._id,
        otherUser,
        lastMessage: conversation.lastMessage,
        updatedAt: conversation.updatedAt,
      },
    })
  );
});

// @desc    Get paginated messages for a conversation (oldest to newest within each page)
// @route   GET /api/chat/conversations/:id/messages?page=1&limit=30
// @access  Private
export const getMessages = asyncHandler(async (req, res) => {
  const conversation = await Conversation.findById(req.params.id);
  if (!conversation) throw new ApiError(404, "Conversation not found");

  if (!conversation.participants.some((p) => p.equals(req.user._id))) {
    throw new ApiError(403, "You are not part of this conversation");
  }

  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit) || 30, 50);
  const skip = (page - 1) * limit;

  const [messages, total] = await Promise.all([
    Message.find({ conversation: conversation._id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("sender", POPULATE_USER),
    Message.countDocuments({ conversation: conversation._id }),
  ]);

  // Mark all messages sent to this user as read
  await Message.updateMany(
    { conversation: conversation._id, sender: { $ne: req.user._id }, readBy: { $ne: req.user._id } },
    { $push: { readBy: req.user._id } }
  );

  res.status(200).json(
    new ApiResponse(200, {
      messages: messages.reverse(), // oldest first for rendering
      pagination: { page, limit, total, hasMore: skip + messages.length < total },
    })
  );
});

// @desc    Send a message in a conversation (persists to DB; real-time delivery handled by socket layer)
// @route   POST /api/chat/conversations/:id/messages
// @access  Private
export const sendMessage = asyncHandler(async (req, res) => {
  const { text } = req.body;

  if (!text || !text.trim()) {
    throw new ApiError(400, "Message text is required");
  }

  const conversation = await Conversation.findById(req.params.id);
  if (!conversation) throw new ApiError(404, "Conversation not found");

  if (!conversation.participants.some((p) => p.equals(req.user._id))) {
    throw new ApiError(403, "You are not part of this conversation");
  }

  const message = await Message.create({
    conversation: conversation._id,
    sender: req.user._id,
    text: text.trim(),
    readBy: [req.user._id],
  });

  conversation.lastMessage = {
    text: message.text,
    sender: req.user._id,
    createdAt: message.createdAt,
  };
  await conversation.save();

  const populated = await message.populate("sender", POPULATE_USER);

  // Emit to the conversation room so both participants receive it in real time
  const io = req.app.get("io");
  if (io) {
    io.to(`conversation:${conversation._id}`).emit("newMessage", populated);
  }

  res.status(201).json(new ApiResponse(201, { message: populated }, "Message sent"));
});
