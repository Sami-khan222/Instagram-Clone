import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";
import LoadingSpinner from "./LoadingSpinner.jsx";
import { Shield } from "lucide-react";

const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50/30 via-white to-teal-50/30">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-2xl shadow-emerald-500/5 border border-emerald-100/50 text-center max-w-sm transition-all duration-300 hover:shadow-emerald-500/10">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full shadow-lg shadow-emerald-500/30">
              <Shield size={32} className="text-white" />
            </div>
          </div>
          
          <LoadingSpinner size="lg" label="Verifying access..." />
          
          <p className="text-sm text-gray-400 mt-4 flex items-center justify-center gap-1">
            <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
            Checking authentication
            <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
          </p>
          
          <div className="mt-6 w-32 mx-auto h-1 bg-emerald-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full animate-progress"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;