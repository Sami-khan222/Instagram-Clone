import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, MessageCircle, MoreHorizontal, Trash2, Share2, Bookmark, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import usePosts from "../hooks/usePosts.js";
import useAuth from "../hooks/useAuth.js";
import { formatRelativeTime } from "../utils/formatTime.js";

const PostCard = ({ post }) => {
  const { toggleLike, removePost } = usePosts();
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showHeartAnimation, setShowHeartAnimation] = useState(false);

  const isOwner = user && post.user?._id === user._id;

  const handleDelete = async () => {
    if (!window.confirm("Delete this post? This cannot be undone.")) return;
    setDeleting(true);
    await removePost(post._id);
    setDeleting(false);
  };

  const handleDoubleClickLike = () => {
    if (!post.isLiked) {
      toggleLike(post._id, post.isLiked);
      setShowHeartAnimation(true);
      setTimeout(() => setShowHeartAnimation(false), 1000);
    }
  };

  const handleLike = () => {
    if (!user) {
      toast.error("Log in to like posts");
      return;
    }
    toggleLike(post._id, post.isLiked);
  };

  const handleSave = () => {
    if (!user) {
      toast.error("Log in to save posts");
      return;
    }
    setIsSaved(!isSaved);
    toast.success(isSaved ? "Post unsaved" : "Post saved! 📌");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Check out this post!',
        text: post.caption || 'Awesome post on PixGram',
        url: window.location.origin + `/post/${post._id}`,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.origin + `/post/${post._id}`);
      toast.success("Link copied to clipboard! 📋");
    }
  };

  return (
    <article className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-emerald-500/5 border border-emerald-100/50 overflow-hidden mb-6 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <Link to={`/profile/${post.user?.username}`} className="flex items-center gap-3 group">
          <div className="relative">
            <img
              src={post.user?.avatar?.url || `https://ui-avatars.com/api/?name=${post.user?.username}&background=10b981&color=fff&size=40`}
              alt={post.user?.username}
              className="h-10 w-10 rounded-full object-cover border-2 border-emerald-200 group-hover:border-emerald-400 transition-all duration-300 group-hover:scale-105"
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800 group-hover:text-emerald-600 transition-colors duration-300">
              {post.user?.username}
            </p>
            <p className="text-xs text-gray-400 flex items-center gap-1">
              <Sparkles size={10} className="text-emerald-400" />
              {formatRelativeTime(post.createdAt)} ago
            </p>
          </div>
        </Link>

        {isOwner && (
          <div className="relative">
            <button 
              onClick={() => setMenuOpen((v) => !v)} 
              className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-all duration-300"
            >
              <MoreHorizontal size={20} />
            </button>
            {menuOpen && (
              <div className="absolute right-0 mt-2 bg-white/90 backdrop-blur-xl border border-emerald-100/50 rounded-xl shadow-xl py-1 w-44 z-10 animate-fadeIn">
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors duration-200 disabled:opacity-50"
                >
                  <Trash2 size={16} /> {deleting ? "Deleting..." : "Delete post"}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Image */}
      <Link to={`/post/${post._id}`} className="relative block overflow-hidden">
        <img
          src={post.image?.url}
          alt="Post"
          className="w-full aspect-square object-cover bg-gradient-to-br from-gray-100 to-gray-200 transition-transform duration-700 hover:scale-105"
          onDoubleClick={handleDoubleClickLike}
        />
        
        {/* Heart Animation Overlay */}
        {showHeartAnimation && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Heart 
              size={80} 
              className="text-red-500 fill-red-500 animate-heart-burst"
            />
          </div>
        )}
      </Link>

      {/* Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <button
              onClick={handleLike}
              className="group p-1.5 rounded-xl hover:bg-emerald-50 transition-all duration-300"
            >
              <Heart
                size={26}
                className={`transition-all duration-300 ${
                  post.isLiked
                    ? "fill-red-500 text-red-500 scale-110"
                    : "text-gray-600 group-hover:text-red-400 group-hover:scale-110"
                }`}
              />
            </button>
            <Link 
              to={`/post/${post._id}`} 
              className="p-1.5 rounded-xl text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300"
            >
              <MessageCircle size={24} />
            </Link>
            <button
              onClick={handleShare}
              className="p-1.5 rounded-xl text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300"
            >
              <Share2 size={22} />
            </button>
          </div>
          <button
            onClick={handleSave}
            className="p-1.5 rounded-xl text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300"
          >
            <Bookmark 
              size={24} 
              className={isSaved ? "fill-emerald-500 text-emerald-500" : ""}
            />
          </button>
        </div>

        {/* Likes */}
        <p className="text-sm font-semibold text-gray-800">
          {post.likesCount} {post.likesCount === 1 ? "like" : "likes"}
        </p>

        {/* Caption */}
        {post.caption && (
          <p className="text-sm text-gray-700 mt-1 leading-relaxed">
            <Link to={`/profile/${post.user?.username}`} className="font-semibold text-emerald-600 hover:text-emerald-700 mr-1.5">
              {post.user?.username}
            </Link>
            {post.caption}
          </p>
        )}

        {/* Comments Link */}
        {post.commentsCount > 0 && (
          <Link 
            to={`/post/${post._id}`} 
            className="block text-sm text-gray-400 hover:text-emerald-500 transition-colors duration-300 mt-1.5 font-medium"
          >
            View all {post.commentsCount} {post.commentsCount === 1 ? "comment" : "comments"}
          </Link>
        )}

        {/* Timestamp */}
        <p className="text-[10px] text-gray-400 mt-2">
          {formatRelativeTime(post.createdAt)} ago
        </p>
      </div>
    </article>
  );
};

export default PostCard;