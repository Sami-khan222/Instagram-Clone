import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext.jsx";
import { PostProvider } from "./context/PostContext.jsx";
import { SocketProvider } from "./context/SocketContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import MainLayout from "./layouts/MainLayout.jsx";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Home from "./pages/Home.jsx";
import CreatePost from "./pages/CreatePost.jsx";
import PostDetails from "./pages/PostDetails.jsx";
import Profile from "./pages/Profile.jsx";
import EditProfile from "./pages/EditProfile.jsx";
import UserProfile from "./pages/UserProfile.jsx";
import Search from "./pages/Search.jsx";
import Messages from "./pages/Messages.jsx";
import ChatWindow from "./pages/ChatWindow.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <PostProvider>
          <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/post/:id" element={<PostDetails />} />
              <Route path="/profile/:username" element={<UserProfile />} />
              <Route path="/search" element={<Search />} />

              <Route element={<ProtectedRoute />}>
                <Route path="/profile" element={<Profile />} />
                <Route path="/create" element={<CreatePost />} />
                <Route path="/edit-profile" element={<EditProfile />} />
                <Route path="/messages" element={<Messages />}>
                  <Route path=":id" element={<ChatWindow />} />
                </Route>
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </PostProvider>
      </SocketProvider>
    </AuthProvider>
  );
}

export default App;
