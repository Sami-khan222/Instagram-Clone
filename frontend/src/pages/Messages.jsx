import { useEffect, useState } from "react";
import { Outlet, useMatch, useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { MessageCircle, Inbox, Sparkles, RefreshCw } from "lucide-react";
import { getConversations } from "../services/chatService.js";
import ConversationItem from "../components/ConversationItem.jsx";
import { UserRowSkeleton } from "../components/Skeletons.jsx";
import EmptyState from "../components/EmptyState.jsx";
import useSocket from "../hooks/useSocket.js";

const Messages = () => {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { onlineUsers, socket } = useSocket();
  const { id: activeId } = useParams();
  const isOnChatRoute = useMatch("/messages/:id");

  const loadConversations = async (showRefresh = false) => {
    if (showRefresh) setRefreshing(true);
    setLoading(true);
    try {
      const data = await getConversations();
      setConversations(data);
    } catch (error) {
      toast.error(error.message || "Failed to load messages");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadConversations();
  }, []);

  // Refresh the conversation list (previews/unread counts) whenever any new message arrives
  useEffect(() => {
    if (!socket) return;
    const handler = () => loadConversations();
    socket.on("newMessage", handler);
    return () => socket.off("newMessage", handler);
  }, [socket]);

  const unreadCount = conversations.reduce((acc, conv) => acc + (conv.unreadCount || 0), 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 animate-fadeIn">
      {/* Main Container with Glassmorphism */}
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-emerald-500/5 border border-emerald-100/50 overflow-hidden h-[calc(100vh-120px)] md:h-[calc(100vh-140px)] flex transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10">
        
        {/* Conversation List */}
        <div
          className={`w-full md:w-80 lg:w-96 border-r border-emerald-100/50 flex-col bg-white/30 backdrop-blur-sm ${
            isOnChatRoute ? "hidden md:flex" : "flex"
          }`}
        >
          {/* Header */}
          <div className="p-4 border-b border-emerald-100/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg shadow-lg shadow-emerald-500/20">
                <Inbox size={18} className="text-white" />
              </div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Messages
              </h1>
              {unreadCount > 0 && (
                <span className="ml-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg shadow-emerald-500/30 animate-pulse">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </div>
            <button
              onClick={() => loadConversations(true)}
              disabled={refreshing}
              className="p-2 rounded-xl text-emerald-600 hover:bg-emerald-50 transition-all duration-300 hover:scale-110 disabled:opacity-50"
              title="Refresh conversations"
            >
              <RefreshCw size={18} className={refreshing ? "animate-spin" : "hover:rotate-180 transition-transform duration-500"} />
            </button>
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin scrollbar-thumb-emerald-200 scrollbar-track-transparent">
            {loading && (
              <>
                <UserRowSkeleton />
                <UserRowSkeleton />
                <UserRowSkeleton />
                <UserRowSkeleton />
              </>
            )}

            {!loading && conversations.length === 0 && (
              <div className="flex items-center justify-center h-full">
                <EmptyState
                  icon={
                    <div className="p-4 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full">
                      <MessageCircle size={40} className="text-emerald-400" />
                    </div>
                  }
                  title="No messages yet"
                  description="Visit a profile and tap Message to start a conversation."
                  action={
                    <Link
                      to="/search"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transition-all duration-300"
                    >
                      <Sparkles size={16} />
                      Find People
                    </Link>
                  }
                />
              </div>
            )}

            {!loading &&
              conversations.map((conv) => (
                <ConversationItem
                  key={conv._id}
                  conversation={conv}
                  isActive={conv._id === activeId}
                  isOnline={onlineUsers.has(conv.otherUser?._id)}
                />
              ))}
          </div>
        </div>

        {/* Chat Detail Pane */}
        <div className={`flex-1 flex-col bg-white/30 backdrop-blur-sm ${
          isOnChatRoute ? "flex" : "hidden md:flex"
        }`}>
          {isOnChatRoute ? (
            <Outlet context={{ refreshConversations: loadConversations }} />
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center max-w-sm">
                <div className="flex justify-center mb-4">
                  <div className="p-6 bg-gradient-to-r from-emerald-100/50 to-teal-100/50 rounded-full border-2 border-emerald-200/50">
                    <MessageCircle size={48} className="text-emerald-400" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Your messages</h3>
                <p className="text-sm text-gray-500 mb-4">
                  Select a conversation from the sidebar to start chatting
                </p>
                <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                  <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse" />
                  <span>All messages are end-to-end encrypted</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;