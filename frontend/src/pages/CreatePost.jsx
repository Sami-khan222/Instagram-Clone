import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { ImagePlus, X, Upload, Sparkles } from "lucide-react";
import { createPost } from "../services/postService.js";
import usePosts from "../hooks/usePosts.js";

const CreatePost = () => {
  const navigate = useNavigate();
  const { prependPost } = usePosts();
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const { register, handleSubmit, watch } = useForm();
  const caption = watch("caption", "");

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

  const clearImage = () => {
    setFile(null);
    setPreview(null);
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type.startsWith("image/")) {
      setFile(droppedFile);
      setPreview(URL.createObjectURL(droppedFile));
    } else {
      toast.error("Please drop an image file");
    }
  };

  const onSubmit = async (data) => {
    if (!file) {
      toast.error("Please select an image to upload");
      return;
    }
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("caption", data.caption || "");
      const newPost = await createPost(formData);
      prependPost(newPost);
      toast.success("Post shared successfully! 🎉");
      navigate("/");
    } catch (error) {
      toast.error(error.message || "Failed to create post");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-0 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl shadow-lg shadow-emerald-500/20">
          <Sparkles size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Create New Post
          </h1>
          <p className="text-sm text-gray-500">Share your moments with the world</p>
        </div>
      </div>

      <form 
        onSubmit={handleSubmit(onSubmit)} 
        className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-emerald-500/5 border border-emerald-100/50 p-6 sm:p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10"
      >
        {/* Image Upload Area */}
        {!preview ? (
          <div
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className={`relative flex flex-col items-center justify-center gap-4 border-2 border-dashed rounded-2xl h-72 sm:h-80 cursor-pointer transition-all duration-300 ${
              isDragging
                ? "border-emerald-400 bg-emerald-50/50 scale-[1.02]"
                : "border-emerald-200/50 hover:border-emerald-400 hover:bg-emerald-50/30 hover:scale-[1.01]"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/20 to-teal-50/20 rounded-2xl pointer-events-none" />
            
            <div className={`relative z-10 flex flex-col items-center gap-3 transition-all duration-300 ${
              isDragging ? "scale-110" : ""
            }`}>
              <div className="p-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl shadow-lg shadow-emerald-500/20">
                <ImagePlus size={40} className="text-white" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-gray-700">
                  {isDragging ? "Drop your image here" : "Click to upload or drag & drop"}
                </p>
                <p className="text-xs text-gray-400 mt-1">PNG, JPG, WEBP up to 10MB</p>
              </div>
            </div>
            
            <input 
              type="file" 
              accept="image/*" 
              className="absolute inset-0 opacity-0 cursor-pointer" 
              onChange={handleFileChange} 
            />
          </div>
        ) : (
          <div className="relative group">
            <div className="relative overflow-hidden rounded-2xl bg-gray-100">
              <img 
                src={preview} 
                alt="Preview" 
                className="w-full max-h-96 object-contain transition-all duration-500 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            
            <button
              type="button"
              onClick={clearImage}
              className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm text-white rounded-full p-2 hover:bg-red-500 transition-all duration-300 hover:scale-110 shadow-lg"
            >
              <X size={18} />
            </button>
            
            <button
              type="button"
              onClick={() => document.getElementById('fileInput').click()}
              className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-emerald-600 rounded-full px-4 py-2 text-xs font-semibold hover:bg-emerald-500 hover:text-white transition-all duration-300 shadow-lg hover:shadow-emerald-500/30 flex items-center gap-2"
            >
              <Upload size={14} />
              Change
            </button>
            <input 
              id="fileInput"
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleFileChange} 
            />
          </div>
        )}

        {/* Caption Input */}
        <div className="mt-6">
          <div className="relative">
            <textarea
              placeholder="Write a caption..."
              rows={3}
              maxLength={2200}
              className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border-2 border-emerald-100/50 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400 transition-all duration-300 placeholder:text-gray-400"
              {...register("caption")}
            />
            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              <span className={`text-[10px] font-medium ${
                caption?.length > 2000 ? 'text-red-500' : 'text-gray-400'
              }`}>
                {caption?.length || 0}/2200
              </span>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting || !file}
          className={`relative w-full mt-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 overflow-hidden ${
            submitting || !file
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:shadow-xl hover:shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98]'
          }`}
        >
          {submitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sharing...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Sparkles size={18} />
              Share Post
            </span>
          )}
        </button>

        {/* Footer Note */}
        <p className="text-center text-xs text-gray-400 mt-4">
          By sharing, you agree to our Terms of Service
        </p>
      </form>
    </div>
  );
};

export default CreatePost;