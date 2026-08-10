import { createContext, useState, useCallback } from "react";
import toast from "react-hot-toast";
import {
  getFeed as fetchFeed,
  likePost as likePostApi,
  unlikePost as unlikePostApi,
  deletePost as deletePostApi,
} from "../services/postService.js";

export const PostContext = createContext(null);

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [feedLoading, setFeedLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadFeed = useCallback(async (pageNum = 1, append = false) => {
    setFeedLoading(true);
    try {
      const { posts: fetchedPosts, pagination } = await fetchFeed(pageNum, 10);
      setPosts((prev) => (append ? [...prev, ...fetchedPosts] : fetchedPosts));
      setHasMore(pagination.hasMore);
      setPage(pageNum);
    } catch (error) {
      toast.error(error.message || "Failed to load feed");
    } finally {
      setFeedLoading(false);
    }
  }, []);

  const loadMore = useCallback(() => {
    if (!feedLoading && hasMore) {
      loadFeed(page + 1, true);
    }
  }, [feedLoading, hasMore, page, loadFeed]);

  const toggleLike = useCallback(async (postId, isCurrentlyLiked) => {
    // Optimistic update
    setPosts((prev) =>
      prev.map((p) =>
        p._id === postId
          ? {
              ...p,
              isLiked: !isCurrentlyLiked,
              likesCount: isCurrentlyLiked ? p.likesCount - 1 : p.likesCount + 1,
            }
          : p
      )
    );

    try {
      if (isCurrentlyLiked) {
        await unlikePostApi(postId);
      } else {
        await likePostApi(postId);
      }
    } catch (error) {
      // Revert on failure
      setPosts((prev) =>
        prev.map((p) =>
          p._id === postId
            ? {
                ...p,
                isLiked: isCurrentlyLiked,
                likesCount: isCurrentlyLiked ? p.likesCount + 1 : p.likesCount - 1,
              }
            : p
        )
      );
      toast.error(error.message || "Failed to update like");
    }
  }, []);

  const removePost = useCallback(async (postId) => {
    try {
      await deletePostApi(postId);
      setPosts((prev) => prev.filter((p) => p._id !== postId));
      toast.success("Post deleted");
    } catch (error) {
      toast.error(error.message || "Failed to delete post");
    }
  }, []);

  const prependPost = useCallback((post) => {
    setPosts((prev) => [post, ...prev]);
  }, []);

  return (
    <PostContext.Provider
      value={{
        posts,
        feedLoading,
        hasMore,
        loadFeed,
        loadMore,
        toggleLike,
        removePost,
        prependPost,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};
