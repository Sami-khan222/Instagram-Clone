import { useEffect, useState, useCallback } from "react";
import { getConversations } from "../services/chatService.js";
import useAuth from "./useAuth.js";
import useSocket from "./useSocket.js";

// Tracks the total number of unread chat messages for the badge on the Messages icon
const useUnreadCount = () => {
  const { isAuthenticated } = useAuth();
  const { socket } = useSocket();
  const [unreadCount, setUnreadCount] = useState(0);

  const refresh = useCallback(async () => {
    if (!isAuthenticated) {
      setUnreadCount(0);
      return;
    }
    try {
      const conversations = await getConversations();
      const total = conversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0);
      setUnreadCount(total);
    } catch (error) {
      // silently ignore — badge just won't update this cycle
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (!socket) return;
    const handler = () => refresh();
    socket.on("newMessage", handler);
    return () => socket.off("newMessage", handler);
  }, [socket, refresh]);

  return { unreadCount, refresh };
};

export default useUnreadCount;
