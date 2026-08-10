import { useEffect, useRef, useState, useCallback } from "react";
import { useParams, Link, useOutletContext } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeft, Send, MoreVertical } from "lucide-react";
import { getMessages, sendMessage, getOrCreateConversation } from "../services/chatService.js";
import { getUserProfile } from "../services/userService.js";
import MessageBubble from "../components/MessageBubble.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import useAuth from "../hooks/useAuth.js";
import useSocket from "../hooks/useSocket.js";

const ChatWindow = () => {
  const { id: conversationId } = useParams();
  const { user } = useAuth();
  const { socket, onlineUsers } = useSocket();
  const { refreshConversations } = useOutletContext() || {};

  const [messages, setMessages] = useState([]);
  const [otherUser, setOtherUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  const bottomRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const loadMessages = useCallback(async () => {
    setLoading(true);
    try {
      const { messages: fetchedMessages } = await getMessages(conversationId);
      setMessages(fetchedMessages);

      // Derive the other participant from the message history for the header
      const otherMsg = fetchedMessages.find((m) => m.sender._id !== user._id);
      if (otherMsg) setOtherUser(otherMsg.sender);
    } catch (error) {
      toast.error(error.message || "Failed to load conversation");
    } finally {
      setLoading(false);
    }
  }, [conversationId, user._id]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Join the conversation's socket room and listen for real-time events
  useEffect(() => {
    if (!socket) return;

    socket.emit("joinConversation", conversationId);

    const handleNewMessage = (message) => {
      if (message.conversation === conversationId) {
        setMessages((prev) => [...prev, message]);
        if (message.sender._id !== user._id) {
          refreshConversations?.();
        }
      }
    };

    const handleTyping = ({ conversationId: cid, userId }) => {
      if (cid === conversationId && userId !== user._id) setIsTyping(true);
    };

    const handleStopTyping = ({ conversationId: cid, userId }) => {
      if (cid === conversationId && userId !== user._id) setIsTyping(false);
    };

    socket.on("newMessage", handleNewMessage);
    socket.on("typing", handleTyping);
    socket.on("stopTyping", handleStopTyping);

    return () => {
      socket.emit("leaveConversation", conversationId);
      socket.off("newMessage", handleNewMessage);
      socket.off("typing", handleTyping);
      socket.off("stopTyping", handleStopTyping);
    };
  }, [socket, conversationId, user._id, refreshConversations]);

  const handleTextChange = (e) => {
    setText(e.target.value);
    if (!socket) return;

    socket.emit("typing", { conversationId });
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stopTyping", { conversationId });
    }, 1500);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim() || sending) return;

    const messageText = text.trim();
    setText("");
    setSending(true);
    try {
      const message = await sendMessage(conversationId, messageText);
      setMessages((prev) => [...prev, message]);
      refreshConversations?.();
    } catch (error) {
      toast.error(error.message || "Failed to send message");
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-emerald-50/50 to-teal-50/50">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-gradient-to-br from-emerald-50/30 via-white to-teal-50/30 backdrop-blur-sm">
      {/* Header with Glassmorphism */}
      <div className="relative flex items-center gap-3 px-4 py-3 sm:px-6 sm:py-4 border-b border-emerald-100/50 bg-white/60 backdrop-blur-xl shadow-sm">
        <Link to="/messages" className="md:hidden text-emerald-600 hover:text-emerald-700 transition-colors p-1 rounded-lg hover:bg-emerald-50">
          <ArrowLeft size={22} />
        </Link>
        
        {otherUser && (
          <Link 
            to={`/profile/${otherUser.username}`} 
            className="flex items-center gap-3 flex-1 group"
          >
            <div className="relative">
              <div className="relative">
                <img
                  src={otherUser.avatar?.url || `https://ui-avatars.com/api/?name=${otherUser.username}&background=10b981&color=fff&size=40`}
                  alt={otherUser.username}
                  className="h-10 w-10 sm:h-11 sm:w-11 rounded-full object-cover border-2 border-emerald-200 group-hover:border-emerald-400 transition-all duration-300"
                />
                {onlineUsers.has(otherUser._id) && (
                  <span className="absolute bottom-0 right-0 h-3 w-3 bg-emerald-500 border-2 border-white rounded-full animate-pulse" />
                )}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm sm:text-base font-semibold text-gray-800 truncate">
                {otherUser.username}
              </p>
              <p className="text-xs text-emerald-600 font-medium">
                {onlineUsers.has(otherUser._id) ? (
                  <span className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    Active now
                  </span>
                ) : (
                  <span className="text-gray-400">Offline</span>
                )}
              </p>
            </div>
          </Link>
        )}

        <button 
          onClick={() => setShowOptions(!showOptions)}
          className="p-2 rounded-xl text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300"
        >
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Messages Container with Glassmorphism */}
      <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-4 space-y-2 scrollbar-thin scrollbar-thumb-emerald-200 scrollbar-track-transparent">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-8 max-w-sm shadow-lg border border-emerald-100/50">
              <div className="text-5xl mb-4">💬</div>
              <p className="text-sm font-medium text-gray-700">No messages yet</p>
              <p className="text-xs text-gray-400 mt-1">Say hello to start the conversation 👋</p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <MessageBubble 
                key={message._id} 
                message={message} 
                isOwn={message.sender._id === user._id} 
              />
            ))}
            {isTyping && (
              <div className="flex justify-start mb-2 animate-fadeIn">
                <div className="bg-white/80 backdrop-blur-sm text-emerald-600 text-xs px-4 py-2.5 rounded-2xl rounded-bl-sm shadow-sm border border-emerald-100/50 flex items-center gap-1">
                  <span className="flex gap-1">
                    <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                    <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </span>
                </div>
              </div>
            )}
          </>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input with Glassmorphism */}
      <form 
        onSubmit={handleSend} 
        className="flex items-center gap-2 px-3 sm:px-6 py-3 sm:py-4 border-t border-emerald-100/50 bg-white/60 backdrop-blur-xl shadow-lg shadow-emerald-500/5"
      >
        <div className="flex-1 relative">
          <input
            type="text"
            value={text}
            onChange={handleTextChange}
            placeholder="Type a message..."
            maxLength={1000}
            className="w-full text-sm sm:text-base px-4 py-2.5 sm:py-3 bg-white/80 backdrop-blur-sm border-2 border-emerald-100/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400 transition-all duration-300 placeholder:text-gray-400"
          />
          {text.length > 0 && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 font-medium">
              {text.length}/1000
            </span>
          )}
        </div>
        <button
          type="submit"
          disabled={!text.trim() || sending}
          className={`p-3 rounded-2xl transition-all duration-300 ${
            !text.trim() || sending
              ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
              : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:shadow-lg hover:shadow-emerald-500/30 hover:scale-105 active:scale-95'
          }`}
        >
          <Send size={20} className={sending ? 'animate-pulse' : ''} />
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;