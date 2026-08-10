import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Heart, Send, Trash2, ArrowLeft, MoreVertical, Eye, Calendar, Sparkles } from "lucide-react";
import { getPostById, deletePost as deletePostApi } from "../services/postService.js";
import { addComment, deleteComment as deleteCommentApi } from "../services/commentService.js";
import CommentList from "../components/CommentList.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import { formatRelativeTime } from "../utils/formatTime.js";
import useAuth from "../hooks/useAuth.js";
import usePosts from "../hooks/usePosts.js";

const PostDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toggleLike } = usePosts();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState("");
  const [posting, setPosting] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { post: fetchedPost, comments: fetchedComments } = await getPostById(id);
      setPost(fetchedPost);
      setComments(fetchedComments);
    } catch (error) {
      toast.error(error.message || "Post not found");
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleLike = () => {
    if (!user) {
      toast.error("Log in to like posts");
      return;
    }
    setPost((prev) => ({
      ...prev,
      isLiked: !prev.isLiked,
      likesCount: prev.isLiked ? prev.likesCount - 1 : prev.likesCount + 1,
    }));
    toggleLike(post._id, post.isLiked);
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setPosting(true);
    try {
      const comment = await addComment(id, commentText.trim());
      setComments((prev) => [comment, ...prev]);
      setPost((prev) => ({ ...prev, commentsCount: prev.commentsCount + 1 }));
      setCommentText("");
      toast.success("Comment added! 💬");
    } catch (error) {
      toast.error(error.message || "Failed to add comment");
    } finally {
      setPosting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await deleteCommentApi(commentId);
      setComments((prev) => prev.filter((c) => c._id !== commentId));
      setPost((prev) => ({ ...prev, commentsCount: prev.commentsCount - 1 }));
      toast.success("Comment deleted");
    } catch (error) {
      toast.error(error.message || "Failed to delete comment");
    }
  };

  const handleDeletePost = async () => {
    if (!window.confirm("Delete this post? This cannot be undone.")) return;
    try {
      await deletePostApi(id);
      toast.success("Post deleted");
      navigate("/");
    } catch (error) {
      toast.error(error.message || "Failed to delete post");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl shadow-emerald-500/5 border border-emerald-100/50">
          <LoadingSpinner size="lg" />
          <p className="text-sm text-gray-400 mt-3 text-center">Loading post...</p>
        </div>
      </div>
    );
  }

  if (!post) return null;

  const isOwner = user && post.user?._id === user._id;

  return (
    <div className="max-w-5xl mx-auto px-4 py-4 animate-fadeIn">
      {/* Back Button with Glass Effect */}
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-sm text-gray-500 mb-4 hover:text-emerald-600 transition-all duration-300 group px-4 py-2 rounded-xl hover:bg-emerald-50/50 backdrop-blur-sm"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform duration-300" />
        <span className="font-medium">Back</span>
      </button>

      {/* Main Card with Glassmorphism */}
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-emerald-500/5 border border-emerald-100/50 overflow-hidden transition-all duration-300 hover:shadow-emerald-500/10 md:flex">
        
        {/* Image Section */}
        <div className="md:w-1/2 bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center relative">
          <img 
            src={post.image?.url} 
            alt="Post" 
            className="w-full max-h-[500px] md:max-h-[600px] object-contain transition-all duration-500 hover:scale-[1.02]" 
          />
          {/* Image Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
        </div>

        {/* Content Section */}
        <div className="md:w-1/2 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-emerald-100/50 bg-white/30 backdrop-blur-sm">
            <Link 
              to={`/profile/${post.user?.username}`} 
              className="flex items-center gap-3 group"
            >
              <div className="relative">
                <img
                  src={post.user?.avatar?.url || `https://ui-avatars.com/api/?name=${post.user?.username}&background=10b981&color=fff&size=40`}
                  alt={post.user?.username}
                  className="h-10 w-10 rounded-full object-cover border-2 border-emerald-200 group-hover:border-emerald-400 transition-all duration-300"
                />
                <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 bg-emerald-500 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800 group-hover:text-emerald-600 transition-colors duration-300">
                  {post.user?.username}
                </p>
                <p className="text-[10px] text-gray-400 flex items-center gap-1">
                  <Calendar size={10} />
                  {formatRelativeTime(post.createdAt)} ago
                </p>
              </div>
            </Link>
            
            <div className="flex items-center gap-2">
              {isOwner && (
                <button 
                  onClick={handleDeletePost} 
                  className="p-2 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-300"
                  title="Delete post"
                >
                  <Trash2 size={18} />
                </button>
              )}
              <button 
                onClick={() => setShowOptions(!showOptions)}
                className="p-2 rounded-xl text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300"
              >
                <MoreVertical size={18} />
              </button>
            </div>
          </div>

          {/* Comments Section */}
          <div className="flex-1 overflow-y-auto p-4 max-h-80 md:max-h-96 scrollbar-thin scrollbar-thumb-emerald-200 scrollbar-track-transparent">
            {/* Caption */}
            {post.caption && (
              <div className="mb-4 p-3 bg-emerald-50/30 backdrop-blur-sm rounded-xl border border-emerald-100/50">
                <p className="text-sm text-gray-700">
                  <Link 
                    to={`/profile/${post.user?.username}`} 
                    className="font-semibold text-emerald-600 hover:text-emerald-700 mr-1.5"
                  >
                    {post.user?.username}
                  </Link>
                  {post.caption}
                </p>
              </div>
            )}
            
            <CommentList 
              comments={comments} 
              onDelete={handleDeleteComment} 
              currentUser={user}
            />
          </div>

          {/* Actions & Input */}
          <div className="p-4 border-t border-emerald-100/50 bg-white/30 backdrop-blur-sm">
            {/* Like & Stats */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-4">
                <button 
                  onClick={handleLike}
                  className="group relative"
                >
                  <Heart 
                    size={26} 
                    className={`transition-all duration-300 ${
                      post.isLiked 
                        ? "fill-red-500 text-red-500 scale-110" 
                        : "text-gray-600 group-hover:text-red-400 group-hover:scale-110"
                    }`} 
                  />
                  {post.isLiked && (
                    <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full animate-ping"></span>
                  )}
                </button>
                <div className="flex items-center gap-3 text-sm">
                  <span className="font-semibold text-gray-700">
                    {post.likesCount} {post.likesCount === 1 ? "like" : "likes"}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-500">
                    {post.commentsCount} {post.commentsCount === 1 ? "comment" : "comments"}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <Eye size={14} />
                <span>View</span>
              </div>
            </div>

            {/* Comment Input */}
            {user ? (
              <form onSubmit={handleAddComment} className="flex items-center gap-2 relative">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  maxLength={500}
                  className="flex-1 text-sm px-4 py-2.5 bg-white/50 backdrop-blur-sm border-2 border-emerald-100/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400 transition-all duration-300 placeholder:text-gray-400"
                />
                {commentText.length > 0 && (
                  <span className="absolute right-14 text-[10px] text-gray-400 font-medium">
                    {commentText.length}/500
                  </span>
                )}
                <button
                  type="submit"
                  disabled={posting || !commentText.trim()}
                  className={`p-2.5 rounded-xl transition-all duration-300 ${
                    posting || !commentText.trim()
                      ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:shadow-lg hover:shadow-emerald-500/30 hover:scale-105 active:scale-95'
                  }`}
                >
                  <Send size={20} className={posting ? 'animate-pulse' : ''} />
                </button>
              </form>
            ) : (
              <div className="text-center py-2">
                <Link 
                  to="/login" 
                  className="text-sm text-emerald-600 font-semibold hover:text-emerald-700 transition-colors duration-300 hover:underline"
                >
                  Log in to comment
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Posts / Suggestions */}
      <div className="mt-8">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={16} className="text-emerald-400" />
          <h3 className="text-sm font-semibold text-gray-600">You might also like</h3>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3].map((i) => (
            <div 
              key={i} 
              className="aspect-square bg-gradient-to-br from-emerald-100/30 to-teal-100/30 rounded-2xl border border-emerald-100/50 animate-pulse"
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PostDetails;