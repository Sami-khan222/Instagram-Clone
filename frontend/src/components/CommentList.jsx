import { Link } from "react-router-dom";
import { Trash2, MessageCircle, Heart, Reply, MoreVertical } from "lucide-react";
import { formatRelativeTime } from "../utils/formatTime.js";
import useAuth from "../hooks/useAuth.js";

const CommentList = ({ comments, onDelete }) => {
  const { user } = useAuth();

  if (!comments.length) {
    return (
      <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
        <div className="p-3 bg-gradient-to-r from-emerald-100/50 to-teal-100/50 rounded-full mb-3">
          <MessageCircle size={24} className="text-emerald-400" />
        </div>
        <p className="text-sm text-gray-400 font-medium">No comments yet</p>
        <p className="text-xs text-gray-300 mt-1">Be the first to start the conversation 💬</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment, index) => (
        <div 
          key={comment._id} 
          className="group animate-fadeIn"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="flex items-start justify-between gap-3 p-3 rounded-xl transition-all duration-300 hover:bg-emerald-50/30">
            {/* Avatar & Comment Content */}
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <Link 
                to={`/profile/${comment.user?.username}`} 
                className="flex-shrink-0"
              >
                <img
                  src={comment.user?.avatar?.url || `https://ui-avatars.com/api/?name=${comment.user?.username}&background=10b981&color=fff&size=32`}
                  alt={comment.user?.username}
                  className="h-9 w-9 rounded-full object-cover border-2 border-emerald-200 hover:border-emerald-400 transition-all duration-300 hover:scale-110"
                />
              </Link>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <Link 
                    to={`/profile/${comment.user?.username}`} 
                    className="text-sm font-semibold text-gray-800 hover:text-emerald-600 transition-colors duration-300"
                  >
                    {comment.user?.username}
                  </Link>
                  <span className="text-xs text-gray-400">•</span>
                  <span className="text-xs text-gray-400">
                    {formatRelativeTime(comment.createdAt)} ago
                  </span>
                </div>
                <p className="text-sm text-gray-700 mt-0.5 leading-relaxed break-words">
                  {comment.text}
                </p>
                
                {/* Comment Actions */}
                <div className="flex items-center gap-4 mt-1.5">
                  <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-emerald-500 transition-colors duration-300 group/action">
                    <Heart size={12} className="group-hover/action:scale-110 transition-transform duration-300" />
                    <span>Like</span>
                  </button>
                  <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-emerald-500 transition-colors duration-300 group/action">
                    <Reply size={12} className="group-hover/action:scale-110 transition-transform duration-300" />
                    <span>Reply</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Delete Button - Only for own comments */}
            {user && comment.user?._id === user._id && (
              <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button 
                  onClick={() => onDelete(comment._id)} 
                  className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-300 hover:scale-110"
                  title="Delete comment"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Footer */}
      {comments.length > 0 && (
        <div className="flex items-center justify-center gap-2 pt-2 border-t border-emerald-100/50">
          <span className="text-[10px] text-gray-400">
            {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
          </span>
        </div>
      )}
    </div>
  );
};

export default CommentList;