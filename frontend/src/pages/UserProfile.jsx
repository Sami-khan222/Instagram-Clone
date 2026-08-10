import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Settings, Grid, Camera, MessageCircle } from "lucide-react";
import { getUserProfile, followUser, unfollowUser } from "../services/userService.js";
import { getPostsByUser } from "../services/postService.js";
import { getOrCreateConversation } from "../services/chatService.js";
import { ProfileHeaderSkeleton, GridSkeleton } from "../components/Skeletons.jsx";
import EmptyState from "../components/EmptyState.jsx";
import useAuth from "../hooks/useAuth.js";

// Route: /profile/:username -> view any user's profile (own or someone else's)
const UserProfile = () => {
  const { username } = useParams();
  const { user: currentUser, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followBusy, setFollowBusy] = useState(false);
  const [messageBusy, setMessageBusy] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { user, isFollowing: followingStatus } = await getUserProfile(username);
        setProfile(user);
        setIsFollowing(followingStatus);
        const userPosts = await getPostsByUser(user._id);
        setPosts(userPosts);
      } catch (error) {
        toast.error(error.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [username]);

  const handleFollowToggle = async () => {
    if (!isAuthenticated) {
      toast.error("Log in to follow users");
      return;
    }
    setFollowBusy(true);
    try {
      if (isFollowing) {
        const { followersCount } = await unfollowUser(profile._id);
        setIsFollowing(false);
        setProfile((prev) => ({ ...prev, followersCount }));
      } else {
        const { followersCount } = await followUser(profile._id);
        setIsFollowing(true);
        setProfile((prev) => ({ ...prev, followersCount }));
      }
    } catch (error) {
      toast.error(error.message || "Action failed");
    } finally {
      setFollowBusy(false);
    }
  };

  const handleMessageClick = async () => {
    if (!isAuthenticated) {
      toast.error("Log in to send messages");
      return;
    }
    setMessageBusy(true);
    try {
      const conversation = await getOrCreateConversation(profile._id);
      navigate(`/messages/${conversation._id}`);
    } catch (error) {
      toast.error(error.message || "Failed to start conversation");
    } finally {
      setMessageBusy(false);
    }
  };

  if (loading) {
    return (
      <div>
        <ProfileHeaderSkeleton />
        <div className="mt-6">
          <GridSkeleton count={9} />
        </div>
      </div>
    );
  }

  if (!profile) return null;

  const isOwnProfile = currentUser?.username === profile.username;

  return (
    <div>
      <div className="flex items-center gap-6 md:gap-10 p-4 md:p-6">
        <img
          src={profile.avatar?.url}
          alt={profile.username}
          className="h-20 w-20 md:h-32 md:w-32 rounded-full object-cover border border-gray-200"
        />
        <div className="flex-1">
          <div className="flex items-center gap-4 flex-wrap mb-3">
            <h1 className="text-lg font-semibold text-gray-900">{profile.username}</h1>
            {isOwnProfile ? (
              <Link
                to="/edit-profile"
                className="flex items-center gap-1.5 text-sm font-semibold border border-gray-300 px-3 py-1.5 rounded-lg hover:bg-gray-50"
              >
                <Settings size={14} /> Edit Profile
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleFollowToggle}
                  disabled={followBusy}
                  className={`text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors disabled:opacity-60 ${
                    isFollowing
                      ? "border border-gray-300 text-gray-800 hover:bg-gray-50"
                      : "bg-brand-500 text-white hover:bg-brand-600"
                  }`}
                >
                  {isFollowing ? "Following" : "Follow"}
                </button>
                <button
                  onClick={handleMessageClick}
                  disabled={messageBusy}
                  className="flex items-center gap-1.5 text-sm font-semibold border border-gray-300 px-3 py-1.5 rounded-lg hover:bg-gray-50 disabled:opacity-60"
                >
                  <MessageCircle size={14} /> Message
                </button>
              </div>
            )}
          </div>

          <div className="flex gap-6 mb-3 text-sm">
            <p>
              <span className="font-semibold">{profile.postsCount}</span>{" "}
              <span className="text-gray-500">posts</span>
            </p>
            <p>
              <span className="font-semibold">{profile.followersCount}</span>{" "}
              <span className="text-gray-500">followers</span>
            </p>
            <p>
              <span className="font-semibold">{profile.followingCount}</span>{" "}
              <span className="text-gray-500">following</span>
            </p>
          </div>

          <p className="text-sm font-semibold text-gray-800">{profile.name}</p>
          {profile.bio && <p className="text-sm text-gray-600 mt-0.5">{profile.bio}</p>}
        </div>
      </div>

      <div className="border-t border-gray-200 mt-4">
        <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-gray-700 py-3 uppercase tracking-wide">
          <Grid size={14} /> Posts
        </div>

        {posts.length === 0 ? (
          <EmptyState
            icon={<Camera size={36} className="text-gray-300" />}
            title="No posts yet"
            description={
              isOwnProfile ? "Share your first photo to get started." : "This user hasn't posted anything yet."
            }
          />
        ) : (
          <div className="grid grid-cols-3 gap-1 md:gap-4">
            {posts.map((post) => (
              <Link key={post._id} to={`/post/${post._id}`} className="aspect-square overflow-hidden group">
                <img
                  src={post.image?.url}
                  alt="Post"
                  className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
                />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
