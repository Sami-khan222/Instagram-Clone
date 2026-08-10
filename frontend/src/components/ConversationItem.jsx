import { Link } from "react-router-dom";
import { formatRelativeTime } from "../utils/formatTime.js";
import { MessageCircle, Check, CheckCheck } from "lucide-react";

const ConversationItem = ({ conversation, isActive, isOnline }) => {
  const { otherUser, lastMessage, unreadCount } = conversation;

  // Determine message status icon
  const getMessageStatus = () => {
    if (!lastMessage) return null;
    if (lastMessage.isRead) {
      return <CheckCheck size={12} className="text-emerald-500" />;
    }
    if (lastMessage.isDelivered) {
      return <Check size={12} className="text-gray-400" />;
    }
    return null;
  };

  return (
    <Link
      to={`/messages/${conversation._id}`}
      className={`group flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
        isActive 
          ? "bg-gradient-to-r from-emerald-50/80 to-teal-50/80 border-emerald-200/50 shadow-md shadow-emerald-500/5" 
          : "hover:bg-emerald-50/30 hover:scale-[1.02]"
      } border-2 border-transparent ${isActive ? "border-emerald-200/50" : "hover:border-emerald-100/50"}`}
    >
      {/* Avatar Section */}
      <div className="relative flex-shrink-0">
        <div className="relative">
          <img
            src={otherUser?.avatar?.url || `https://ui-avatars.com/api/?name=${otherUser?.username}&background=10b981&color=fff&size=48`}
            alt={otherUser?.username}
            className="h-12 w-12 rounded-full object-cover border-2 border-emerald-200 group-hover:border-emerald-400 transition-all duration-300 group-hover:scale-105"
          />
          {isOnline && (
            <>
              <span className="absolute bottom-0 right-0 h-3 w-3 bg-emerald-500 border-2 border-white rounded-full animate-pulse" />
              <span className="absolute bottom-0 right-0 h-3 w-3 bg-emerald-500 rounded-full animate-ping opacity-75" />
            </>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-gray-800 truncate group-hover:text-emerald-600 transition-colors duration-300">
            {otherUser?.username}
          </p>
          {lastMessage?.createdAt && (
            <span className="text-[10px] text-gray-400 flex-shrink-0">
              {formatRelativeTime(lastMessage.createdAt)}
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-1.5 mt-0.5">
          {lastMessage?.text ? (
            <>
              <p className={`text-xs truncate flex-1 ${
                unreadCount > 0 
                  ? "text-gray-800 font-medium" 
                  : "text-gray-400"
              }`}>
                {lastMessage.text}
              </p>
              {getMessageStatus()}
            </>
          ) : (
            <p className="text-xs text-gray-400 flex items-center gap-1">
              <MessageCircle size={12} />
              Start a conversation
            </p>
          )}
        </div>
      </div>

      {/* Badge Section */}
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        {unreadCount > 0 && (
          <span className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[10px] font-bold rounded-full min-h-[20px] min-w-[20px] h-5 w-5 flex items-center justify-center shadow-lg shadow-emerald-500/30 animate-pulse">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
        {!unreadCount && lastMessage?.createdAt && (
          <span className="text-[10px] text-gray-300">•</span>
        )}
      </div>
    </Link>
  );
};

export default ConversationItem;