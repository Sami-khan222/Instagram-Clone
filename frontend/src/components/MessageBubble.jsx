import { formatRelativeTime } from "../utils/formatTime.js";
import { Check, CheckCheck, Clock } from "lucide-react";

const MessageBubble = ({ message, isOwn }) => {
  // Determine message status icon
  const getStatusIcon = () => {
    if (!isOwn) return null;
    
    if (message.isRead) {
      return <CheckCheck size={14} className="text-emerald-300" />;
    }
    if (message.isDelivered) {
      return <Check size={14} className="text-emerald-300/70" />;
    }
    return <Clock size={14} className="text-emerald-300/50" />;
  };

  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"} mb-3 animate-fadeIn`}>
      <div className={`max-w-[80%] ${isOwn ? "items-end" : "items-start"} flex flex-col gap-0.5`}>
        {/* Message Bubble */}
        <div
          className={`relative px-4 py-2.5 rounded-2xl text-sm break-words shadow-sm transition-all duration-300 ${
            isOwn
              ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-br-sm hover:shadow-md hover:shadow-emerald-500/20"
              : "bg-white/80 backdrop-blur-sm text-gray-800 rounded-bl-sm border border-emerald-100/50 hover:shadow-md hover:shadow-emerald-500/5"
          }`}
        >
          {message.text}
          
          {/* Status Indicator - Only for own messages */}
          {isOwn && (
            <div className="absolute -bottom-4 -right-1 flex items-center gap-0.5">
              {getStatusIcon()}
            </div>
          )}
        </div>

        {/* Timestamp */}
        <div className={`flex items-center gap-1.5 mt-1 px-1 ${isOwn ? "justify-end" : "justify-start"}`}>
          <span className="text-[10px] text-gray-400 font-medium">
            {formatRelativeTime(message.createdAt)}
          </span>
          {!isOwn && message.isRead && (
            <span className="text-[8px] text-emerald-400 font-medium">● Read</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;