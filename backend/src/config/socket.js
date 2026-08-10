import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Conversation from "../models/Conversation.js";

// Tracks which socket IDs belong to which user, so we can push events
// (like "user came online") and support multiple tabs/devices per user.
const onlineUsers = new Map(); // userId -> Set<socketId>

const addOnlineUser = (userId, socketId) => {
  if (!onlineUsers.has(userId)) onlineUsers.set(userId, new Set());
  onlineUsers.get(userId).add(socketId);
};

const removeOnlineUser = (userId, socketId) => {
  const sockets = onlineUsers.get(userId);
  if (!sockets) return;
  sockets.delete(socketId);
  if (sockets.size === 0) onlineUsers.delete(userId);
};

export const initSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL || "http://localhost:5173",
      credentials: true,
    },
  });

  // Authenticate every socket connection using the same JWT used for REST auth
  io.use(async (socket, next) => {
    try {
      const token =
        socket.handshake.auth?.token ||
        socket.handshake.headers?.cookie
          ?.split("; ")
          .find((c) => c.startsWith("token="))
          ?.split("=")[1];

      if (!token) return next(new Error("Authentication required"));

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id);
      if (!user) return next(new Error("User not found"));

      socket.userId = user._id.toString();
      next();
    } catch (error) {
      next(new Error("Invalid or expired token"));
    }
  });

  io.on("connection", async (socket) => {
    const userId = socket.userId;
    addOnlineUser(userId, socket.id);
    socket.join(`user:${userId}`);

    // Let everyone know this user is now online
    io.emit("userOnline", { userId });

    // Join a conversation room to receive its messages in real time
    socket.on("joinConversation", async (conversationId) => {
      try {
        const conversation = await Conversation.findById(conversationId);
        if (conversation && conversation.participants.some((p) => p.toString() === userId)) {
          socket.join(`conversation:${conversationId}`);
        }
      } catch (error) {
        // ignore invalid conversation id
      }
    });

    socket.on("leaveConversation", (conversationId) => {
      socket.leave(`conversation:${conversationId}`);
    });

    // Typing indicators, relayed to the other participant(s) in the room
    socket.on("typing", ({ conversationId }) => {
      socket.to(`conversation:${conversationId}`).emit("typing", { conversationId, userId });
    });

    socket.on("stopTyping", ({ conversationId }) => {
      socket.to(`conversation:${conversationId}`).emit("stopTyping", { conversationId, userId });
    });

    socket.on("disconnect", () => {
      removeOnlineUser(userId, socket.id);
      if (!onlineUsers.has(userId)) {
        io.emit("userOffline", { userId });
      }
    });
  });

  return io;
};

export const isUserOnline = (userId) => onlineUsers.has(userId);
