import { useEffect, useRef, useCallback } from "react";
import { Camera, Sparkles, RefreshCw } from "lucide-react";
import usePosts from "../hooks/usePosts.js";
import PostCard from "../components/PostCard.jsx";
import { PostCardSkeleton } from "../components/Skeletons.jsx";
import EmptyState from "../components/EmptyState.jsx";

const Home = () => {
  const { posts, feedLoading, hasMore, loadFeed, loadMore } = usePosts();
  const observerRef = useRef(null);
  const sentinelRef = useRef(null);

  useEffect(() => {
    loadFeed(1, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleObserver = useCallback(
    (entries) => {
      const [entry] = entries;
      if (entry.isIntersecting && !feedLoading) {
        loadMore();
      }
    },
    [loadMore, feedLoading]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(handleObserver, { 
      threshold: 0.1,
      rootMargin: "20px"
    });
    if (sentinelRef.current) observer.observe(sentinelRef.current);
    observerRef.current = observer;
    return () => observer.disconnect();
  }, [handleObserver]);

  if (!feedLoading && posts.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 animate-fadeIn">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-emerald-500/5 border border-emerald-100/50 p-8 sm:p-12 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full">
              <Camera size={48} className="text-emerald-500" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No posts yet</h2>
          <p className="text-gray-500 mb-6">
            Follow people or create your first post to see content here.
          </p>
          <button
            onClick={() => loadFeed(1, false)}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transition-all duration-300"
          >
            <RefreshCw size={16} />
            Refresh Feed
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 pb-20 md:pb-0">
      {/* Header with Glassmorphism */}
      <div className="sticky top-0 z-10 bg-white/60 backdrop-blur-xl border-b border-emerald-100/50 -mx-4 px-4 mb-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg shadow-lg shadow-emerald-500/20">
            <Sparkles size={18} className="text-white" />
          </div>
          <h2 className="text-lg font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Feed
          </h2>
        </div>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="p-2 rounded-xl text-emerald-600 hover:bg-emerald-50 transition-all duration-300 hover:scale-110"
          title="Scroll to top"
        >
          <RefreshCw size={18} className="hover:rotate-180 transition-transform duration-500" />
        </button>
      </div>

      {/* Posts Feed */}
      <div className="space-y-6">
        {posts.map((post, index) => (
          <div 
            key={post._id} 
            className="animate-fadeIn"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <PostCard post={post} />
          </div>
        ))}
      </div>

      {/* Loading Skeletons */}
      {feedLoading && (
        <div className="space-y-6 mt-6">
          <PostCardSkeleton />
          <PostCardSkeleton />
          <PostCardSkeleton />
        </div>
      )}

      {/* Intersection Observer Sentinel */}
      <div ref={sentinelRef} className="h-4" />

      {/* End of Feed */}
      {!hasMore && posts.length > 0 && !feedLoading && (
        <div className="flex flex-col items-center justify-center py-8 mt-4">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl px-6 py-4 border border-emerald-100/50 shadow-sm">
            <p className="text-sm text-gray-500 flex items-center gap-2">
              <span className="text-emerald-400">✨</span>
              You're all caught up
              <span className="text-emerald-400">✨</span>
            </p>
          </div>
        </div>
      )}

      {/* Loading More Indicator */}
      {hasMore && feedLoading && posts.length > 0 && (
        <div className="flex justify-center py-4">
          <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-emerald-100/50">
            <svg className="animate-spin h-4 w-4 text-emerald-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-sm text-gray-500">Loading more posts...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;