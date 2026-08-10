import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import { User, Sparkles } from "lucide-react";

// Route: /profile -> redirects to the logged-in user's own /profile/:username page
const Profile = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center animate-fadeIn">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-2xl shadow-emerald-500/5 border border-emerald-100/50 text-center transition-all duration-300 hover:shadow-emerald-500/10">
          {/* Animated Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative p-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full shadow-lg shadow-emerald-500/30">
                <User size={32} className="text-white" />
              </div>
            </div>
          </div>
          
          {/* Loading Spinner */}
          <div className="flex justify-center mb-4">
            <LoadingSpinner size="lg" />
          </div>
          
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Loading your profile
          </h3>
          <p className="text-sm text-gray-400 flex items-center justify-center gap-1">
            <Sparkles size={14} className="text-emerald-400" />
            Please wait while we fetch your information
            <Sparkles size={14} className="text-emerald-400" />
          </p>
          
          {/* Progress Bar Animation */}
          <div className="mt-6 w-48 mx-auto h-1 bg-emerald-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full animate-progress"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center animate-fadeIn">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-2xl shadow-emerald-500/5 border border-emerald-100/50 text-center max-w-md transition-all duration-300 hover:shadow-emerald-500/10">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full">
              <User size={40} className="text-emerald-400" />
            </div>
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Not authenticated
          </h3>
          <p className="text-sm text-gray-400 mb-6">
            Please log in to view your profile
          </p>
          <div className="flex gap-3 justify-center">
            <Navigate to="/login" replace />
          </div>
        </div>
      </div>
    );
  }

  return <Navigate to={`/profile/${user.username}`} replace />;
};

export default Profile;