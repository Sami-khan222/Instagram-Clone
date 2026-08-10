import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Home, Search, PlusSquare, User, LogOut, Camera, Menu, X, MessageCircle } from "lucide-react";
import useAuth from "../hooks/useAuth.js";
import useUnreadCount from "../hooks/useUnreadCount.js";

const UnreadBadge = ({ count }) => {
  if (!count) return null;
  return (
    <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg shadow-emerald-500/30 animate-pulse">
      {count > 9 ? "9+" : count}
    </span>
  );
};

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { unreadCount } = useUnreadCount();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
          <Link 
            to="/" 
            className="flex items-center gap-2 text-xl sm:text-2xl font-extrabold text-gray-800 hover:scale-105 transition-transform duration-300"
          >
            <Camera className="text-emerald-500" size={28} strokeWidth={2.5} />
            <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
              PixGram
            </span>
          </Link>

          {isAuthenticated ? (
            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              {[
                { to: "/", icon: Home, label: "Home" },
                { to: "/search", icon: Search, label: "Search" },
                { to: "/messages", icon: MessageCircle, label: "Messages", badge: true },
                { to: "/create", icon: PlusSquare, label: "Create" },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="relative p-2.5 rounded-xl text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300 group"
                  title={item.label}
                >
                  <item.icon size={22} className="group-hover:scale-110 transition-transform duration-300" />
                  {item.badge && <UnreadBadge count={unreadCount} />}
                </Link>
              ))}
              
              <Link
                to={`/profile/${user?.username}`}
                className="p-1 rounded-xl hover:bg-emerald-50 transition-all duration-300 group"
                title="Profile"
              >
                {user?.avatar?.url ? (
                  <img
                    src={user.avatar.url}
                    alt={user.username}
                    className="h-8 w-8 rounded-full object-cover border-2 border-emerald-200 group-hover:border-emerald-400 transition-all duration-300 group-hover:scale-110"
                  />
                ) : (
                  <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-200 transition-all duration-300 group-hover:scale-110">
                    <User size={18} className="text-emerald-600" />
                  </div>
                )}
              </Link>
              
              <button
                onClick={handleLogout}
                className="p-2.5 rounded-xl text-gray-500 hover:text-red-500 hover:bg-red-50 transition-all duration-300 group ml-1"
                title="Logout"
              >
                <LogOut size={20} className="group-hover:scale-110 transition-transform duration-300" />
              </button>
            </nav>
          ) : (
            <nav className="hidden md:flex items-center gap-3">
              <Link 
                to="/login" 
                className="text-sm font-semibold text-gray-700 hover:text-emerald-600 px-4 py-2 rounded-lg hover:bg-emerald-50 transition-all duration-300"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="text-sm font-semibold bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-5 py-2 rounded-xl hover:shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transition-all duration-300"
              >
                Sign up
              </Link>
            </nav>
          )}

          <button 
            className="md:hidden p-2 rounded-xl text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-all duration-300"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`md:hidden border-t border-emerald-100 bg-white overflow-hidden transition-all duration-500 ease-in-out ${
            menuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-4 py-4 space-y-2">
            {isAuthenticated ? (
              <>
                {[
                  { to: "/", icon: Home, label: "Home" },
                  { to: "/search", icon: Search, label: "Search" },
                  { to: "/messages", icon: MessageCircle, label: "Messages", badge: true },
                  { to: "/create", icon: PlusSquare, label: "Create" },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300 group"
                    onClick={() => setMenuOpen(false)}
                  >
                    <item.icon size={20} className="group-hover:scale-110 transition-transform duration-300" />
                    <span className="font-medium">{item.label}</span>
                    {item.badge && unreadCount > 0 && (
                      <span className="ml-auto bg-emerald-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                        {unreadCount > 9 ? "9+" : unreadCount}
                      </span>
                    )}
                  </Link>
                ))}
                <Link
                  to={`/profile/${user?.username}`}
                  className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300 group"
                  onClick={() => setMenuOpen(false)}
                >
                  <User size={20} className="group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-medium">Profile</span>
                </Link>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    handleLogout();
                  }}
                  className="flex items-center gap-4 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all duration-300 group w-full"
                >
                  <LogOut size={20} className="group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-medium">Logout</span>
                </button>
              </>
            ) : (
              <div className="space-y-2">
                <Link
                  to="/login"
                  className="block px-4 py-3 rounded-xl text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300"
                  onClick={() => setMenuOpen(false)}
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-3 rounded-xl text-emerald-600 font-semibold hover:bg-emerald-50 transition-all duration-300"
                  onClick={() => setMenuOpen(false)}
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      {isAuthenticated && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-emerald-100 flex justify-around items-center py-1 px-2 shadow-lg shadow-emerald-500/5">
          {[
            { to: "/", icon: Home, label: "Home" },
            { to: "/search", icon: Search, label: "Search" },
            { to: "/create", icon: PlusSquare, label: "Create" },
            { to: "/messages", icon: MessageCircle, label: "Messages", badge: true },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="relative flex flex-col items-center p-2 rounded-xl text-gray-500 hover:text-emerald-600 transition-all duration-300 group min-w-[48px]"
            >
              <item.icon size={22} className="group-hover:scale-110 transition-transform duration-300" />
              <span className="text-[10px] mt-0.5 font-medium group-hover:text-emerald-600 transition-colors duration-300">
                {item.label}
              </span>
              {item.badge && <UnreadBadge count={unreadCount} />}
            </Link>
          ))}
          <Link
            to={`/profile/${user?.username}`}
            className="relative flex flex-col items-center p-2 rounded-xl text-gray-500 hover:text-emerald-600 transition-all duration-300 group min-w-[48px]"
          >
            {user?.avatar?.url ? (
              <img
                src={user.avatar.url}
                alt={user.username}
                className="h-6 w-6 rounded-full object-cover border-2 border-emerald-200 group-hover:border-emerald-400 transition-all duration-300 group-hover:scale-110"
              />
            ) : (
              <User size={22} className="group-hover:scale-110 transition-transform duration-300" />
            )}
            <span className="text-[10px] mt-0.5 font-medium group-hover:text-emerald-600 transition-colors duration-300">
              Profile
            </span>
          </Link>
        </nav>
      )}
    </>
  );
};

export default Navbar;