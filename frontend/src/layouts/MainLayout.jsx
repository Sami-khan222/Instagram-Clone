import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50/30 via-white to-teal-50/30">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-200/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-100/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-emerald-300/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 left-1/4 w-48 h-48 bg-teal-300/5 rounded-full blur-3xl"></div>
      </div>

      {/* Animated Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-emerald-400/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-teal-400/5 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      <Navbar />
      
      <main className="max-w-5xl mx-auto px-4 py-6 pb-24 md:pb-6 animate-fadeIn">
        <Outlet />
      </main>

      {/* Subtle Footer */}
      <footer className="text-center py-4 px-4 border-t border-emerald-100/30 bg-white/30 backdrop-blur-sm mt-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
            © {new Date().getFullYear()} PixGram
          </span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-emerald-600 transition-colors duration-300">About</a>
            <a href="#" className="hover:text-emerald-600 transition-colors duration-300">Privacy</a>
            <a href="#" className="hover:text-emerald-600 transition-colors duration-300">Terms</a>
            <a href="#" className="hover:text-emerald-600 transition-colors duration-300">Support</a>
          </div>
          <span className="flex items-center gap-1">
            Made with <span className="text-emerald-400">❤️</span>
          </span>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;