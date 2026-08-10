import { Link } from "react-router-dom";
import { Camera, Home, Search, ArrowLeft, Sparkles } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-8 bg-gradient-to-br from-emerald-50/30 via-white to-teal-50/30 animate-fadeIn">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-emerald-200/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-teal-200/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-100/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-md w-full">
        {/* Main Card with Glassmorphism */}
        <div className="bg-white/80 backdrop-blur-xl border border-emerald-100/50 rounded-3xl shadow-2xl shadow-emerald-500/10 px-8 py-12 sm:px-10 sm:py-14 text-center transition-all duration-300 hover:shadow-emerald-500/20">
          {/* Icon with Gradient Background */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative p-5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full shadow-lg shadow-emerald-500/30">
                <Camera size={44} className="text-white" strokeWidth={2} />
              </div>
            </div>
          </div>

          {/* Error Code */}
          <div className="mb-4">
            <span className="inline-block px-4 py-1.5 bg-emerald-100/50 backdrop-blur-sm text-emerald-600 text-xs font-bold rounded-full border border-emerald-200/50">
              404 Error
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-3">
            Page Not Found
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base text-gray-500 mb-8 max-w-sm mx-auto leading-relaxed">
            Oops! The page you're looking for doesn't exist or may have been moved to another location.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl text-sm font-semibold hover:shadow-xl hover:shadow-emerald-500/30 hover:scale-[1.02] transition-all duration-300"
            >
              <Home size={18} />
              Back to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-white/50 backdrop-blur-sm border border-emerald-100/50 text-gray-700 rounded-xl text-sm font-semibold hover:bg-emerald-50 hover:border-emerald-300 hover:scale-[1.02] transition-all duration-300"
            >
              <ArrowLeft size={18} />
              Go Back
            </button>
          </div>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-emerald-100/50"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-white/80 backdrop-blur-sm text-gray-400 flex items-center gap-1">
                <Sparkles size={12} className="text-emerald-400" />
                Need help?
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/search"
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/50 backdrop-blur-sm border border-emerald-100/50 rounded-xl text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300 hover:scale-[1.02]"
            >
              <Search size={16} className="text-emerald-500" />
              Search
            </Link>
            <Link
              to="/explore"
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/50 backdrop-blur-sm border border-emerald-100/50 rounded-xl text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300 hover:scale-[1.02]"
            >
              <Sparkles size={16} className="text-emerald-500" />
              Explore
            </Link>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-400 flex items-center justify-center gap-2">
            <span className="h-1 w-1 bg-emerald-400 rounded-full"></span>
            If you think this is a mistake, please contact support
            <span className="h-1 w-1 bg-emerald-400 rounded-full"></span>
          </p>
        </div>

        {/* Fun Animation - Floating Elements */}
        <div className="absolute -top-12 -right-12 w-16 h-16 bg-emerald-200/20 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute -bottom-12 -left-12 w-16 h-16 bg-teal-200/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>
    </div>
  );
};

export default NotFound;