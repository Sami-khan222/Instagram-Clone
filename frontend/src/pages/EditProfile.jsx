import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Camera, User, PenTool, Sparkles, Save, X } from "lucide-react";
import useAuth from "../hooks/useAuth.js";
import { updateProfile } from "../services/userService.js";

const EditProfile = () => {
  const { user, updateUserInContext } = useAuth();
  const navigate = useNavigate();
  const [preview, setPreview] = useState(user?.avatar?.url || null);
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: {
      name: user?.name || "",
      username: user?.username || "",
      bio: user?.bio || "",
    },
  });

  const bioValue = watch("bio", "");

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    if (!selected.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const clearAvatar = () => {
    setFile(null);
    setPreview(null);
  };

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("username", data.username);
      formData.append("bio", data.bio || "");
      if (file) formData.append("avatar", file);

      const { user: updatedUser } = await updateProfile(formData);
      updateUserInContext(updatedUser);
      toast.success("Profile updated successfully! ✨");
      navigate(`/profile/${updatedUser.username}`);
    } catch (error) {
      toast.error(error.message || "Failed to update profile");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-0 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl shadow-lg shadow-emerald-500/20">
          <PenTool size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Edit Profile
          </h1>
          <p className="text-sm text-gray-500">Update your personal information</p>
        </div>
      </div>

      <form 
        onSubmit={handleSubmit(onSubmit)} 
        className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-emerald-500/5 border border-emerald-100/50 p-6 sm:p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10"
      >
        {/* Avatar Section */}
        <div className="flex flex-col items-center mb-8">
          <div 
            className="relative group"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="relative">
              {preview ? (
                <div className="relative">
                  <img 
                    src={preview} 
                    alt="Avatar" 
                    className="h-28 w-28 sm:h-32 sm:w-32 rounded-full object-cover border-4 border-emerald-200 group-hover:border-emerald-400 transition-all duration-300 shadow-lg shadow-emerald-500/10" 
                  />
                  {isHovering && (
                    <div className="absolute inset-0 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center transition-all duration-300">
                      <Camera size={28} className="text-white" />
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 flex items-center justify-center border-4 border-emerald-200 group-hover:border-emerald-400 transition-all duration-300 shadow-lg shadow-emerald-500/10">
                  <User size={40} className="text-emerald-400" />
                </div>
              )}
            </div>
            
            {preview && (
              <button
                type="button"
                onClick={clearAvatar}
                className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 transition-all duration-300 hover:scale-110 shadow-lg"
              >
                <X size={14} />
              </button>
            )}
          </div>
          
          <label className="mt-4 cursor-pointer group">
            <span className="text-sm font-semibold text-emerald-600 group-hover:text-emerald-700 transition-colors duration-300 flex items-center gap-2">
              <Camera size={16} />
              {preview ? "Change profile photo" : "Add profile photo"}
            </span>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleFileChange} 
            />
          </label>
          <p className="text-xs text-gray-400 mt-1">PNG, JPG, WEBP up to 5MB</p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          {/* Name Field */}
          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1.5 block flex items-center gap-2">
              <span className="text-emerald-500">●</span>
              Full Name
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Enter your full name"
                className={`w-full px-4 py-3 bg-white/50 backdrop-blur-sm border-2 rounded-xl text-sm transition-all duration-300 placeholder:text-gray-400 ${
                  errors.name 
                    ? 'border-red-300 focus:ring-red-400/50 focus:border-red-400' 
                    : 'border-emerald-100/50 focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400'
                }`}
                {...register("name", { 
                  required: "Name is required", 
                  maxLength: { value: 50, message: "Maximum 50 characters" } 
                })}
              />
            </div>
            {errors.name && (
              <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                <span className="text-red-400">⚠</span> {errors.name.message}
              </p>
            )}
          </div>

          {/* Username Field */}
          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1.5 block flex items-center gap-2">
              <span className="text-emerald-500">●</span>
              Username
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">@</span>
              <input
                type="text"
                placeholder="Choose a unique username"
                className={`w-full pl-8 pr-4 py-3 bg-white/50 backdrop-blur-sm border-2 rounded-xl text-sm transition-all duration-300 placeholder:text-gray-400 ${
                  errors.username 
                    ? 'border-red-300 focus:ring-red-400/50 focus:border-red-400' 
                    : 'border-emerald-100/50 focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400'
                }`}
                {...register("username", {
                  required: "Username is required",
                  minLength: { value: 3, message: "Minimum 3 characters" },
                  maxLength: { value: 30, message: "Maximum 30 characters" },
                  pattern: {
                    value: /^[a-zA-Z0-9_.]+$/,
                    message: "Letters, numbers, underscores and dots only",
                  },
                })}
              />
            </div>
            {errors.username && (
              <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                <span className="text-red-400">⚠</span> {errors.username.message}
              </p>
            )}
          </div>

          {/* Bio Field */}
          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1.5 block flex items-center gap-2">
              <span className="text-emerald-500">●</span>
              Bio
            </label>
            <div className="relative">
              <textarea
                rows={4}
                placeholder="Tell us about yourself..."
                maxLength={150}
                className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border-2 border-emerald-100/50 rounded-xl text-sm resize-none transition-all duration-300 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400"
                {...register("bio", { 
                  maxLength: { value: 150, message: "Maximum 150 characters" } 
                })}
              />
              <div className="absolute bottom-3 right-3 flex items-center gap-2">
                <span className={`text-[10px] font-medium ${
                  bioValue?.length > 130 ? 'text-red-500' : 'text-gray-400'
                }`}>
                  {bioValue?.length || 0}/150
                </span>
              </div>
            </div>
            {errors.bio && (
              <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                <span className="text-red-400">⚠</span> {errors.bio.message}
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-8">
          <button
            type="button"
            onClick={() => navigate(`/profile/${user?.username}`)}
            className="flex-1 px-4 py-3 bg-gray-100/80 backdrop-blur-sm text-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-200/80 transition-all duration-300 border border-gray-200/50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className={`flex-1 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
              submitting
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:shadow-xl hover:shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98]'
            }`}
          >
            {submitting ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving...
              </>
            ) : (
              <>
                <Save size={18} />
                Save Changes
              </>
            )}
          </button>
        </div>

        {/* Footer Note */}
        <p className="text-center text-xs text-gray-400 mt-4">
          Your profile information is private and secure
        </p>
      </form>
    </div>
  );
};

export default EditProfile;