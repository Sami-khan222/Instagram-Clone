import { Link } from "react-router-dom";
import { User, Sparkles } from "lucide-react";

const UserCard = ({ user, variant = "default" }) => {
  const variants = {
    default: "hover:bg-emerald-50/30 border-transparent hover:border-emerald-100/50",
    compact: "p-2 hover:bg-emerald-50/30",
    featured: "bg-white/80 backdrop-blur-sm border-emerald-100/50 hover:shadow-lg hover:shadow-emerald-500/5",
  };

  return (
    <Link
      to={`/profile/${user.username}`}
      className={`group flex items-center gap-3 p-3 rounded-xl transition-all duration-300 border ${
        variants[variant]
      }`}
    >
      {/* Avatar with Status Indicator */}
      <div className="relative flex-shrink-0">
        <img
          src={user.avatar?.url || `https://ui-avatars.com/api/?name=${user.username}&background=10b981&color=fff&size=44`}
          alt={user.username}
          className="h-11 w-11 rounded-full object-cover border-2 border-emerald-200 group-hover:border-emerald-400 transition-all duration-300 group-hover:scale-105"
        />
        {user.isOnline && (
          <>
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-emerald-500 border-2 border-white rounded-full animate-pulse" />
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-emerald-500 rounded-full animate-ping opacity-75" />
          </>
        )}
      </div>

      {/* User Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-gray-800 group-hover:text-emerald-600 transition-colors duration-300 truncate">
            {user.username}
          </p>
          {user.isVerified && (
            <span className="flex-shrink-0">
              <Sparkles size={12} className="text-emerald-500 fill-emerald-500" />
            </span>
          )}
        </div>
        <p className="text-xs text-gray-500 truncate group-hover:text-gray-600 transition-colors duration-300">
          {user.name || user.bio || "PixGram user"}
        </p>
        
        {/* Bio Preview - Optional */}
        {variant === "featured" && user.bio && (
          <p className="text-[10px] text-gray-400 truncate mt-0.5 line-clamp-1">
            {user.bio}
          </p>
        )}
      </div>

      {/* Follow Button / Badge */}
      {variant === "featured" && (
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            // Handle follow action
          }}
          className="flex-shrink-0 px-3 py-1 text-xs font-semibold bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg hover:shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transition-all duration-300"
        >
          Follow
        </button>
      )}

      {variant === "compact" && (
        <div className="flex-shrink-0 text-gray-300 group-hover:text-emerald-400 transition-colors duration-300">
          <User size={14} />
        </div>
      )}
    </Link>
  );
};

export default UserCard;