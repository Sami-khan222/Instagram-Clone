import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Camera, Eye, EyeOff, Sparkles, User, Mail, Lock, CheckCircle, ArrowRight } from "lucide-react";
import useAuth from "../hooks/useAuth.js";

const Register = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password", "");
  const confirmPassword = watch("confirmPassword", "");

  // Password strength checker
  const checkPasswordStrength = (pass) => {
    let strength = 0;
    if (pass.length >= 6) strength++;
    if (pass.length >= 10) strength++;
    if (/[a-z]/.test(pass) && /[A-Z]/.test(pass)) strength++;
    if (/\d/.test(pass)) strength++;
    if (/[^a-zA-Z0-9]/.test(pass)) strength++;
    setPasswordStrength(strength);
  };

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setSubmitting(true);
    try {
      await registerUser({
        name: data.name,
        username: data.username,
        email: data.email,
        password: data.password,
      });
      toast.success("Account created successfully! 🎉");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(error.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  const getStrengthColor = () => {
    if (passwordStrength <= 1) return 'bg-red-400';
    if (passwordStrength <= 2) return 'bg-orange-400';
    if (passwordStrength <= 3) return 'bg-yellow-400';
    if (passwordStrength <= 4) return 'bg-emerald-400';
    return 'bg-emerald-500';
  };

  const getStrengthText = () => {
    if (passwordStrength <= 1) return 'Weak';
    if (passwordStrength <= 2) return 'Fair';
    if (passwordStrength <= 3) return 'Good';
    if (passwordStrength <= 4) return 'Strong';
    return 'Very Strong';
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-gradient-to-br from-emerald-50/50 via-white to-teal-50/50 animate-fadeIn">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-100/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative">
        {/* Main Card with Glassmorphism */}
        <div className="bg-white/80 backdrop-blur-xl border border-emerald-100/50 rounded-3xl shadow-2xl shadow-emerald-500/10 px-8 py-10 sm:px-10 sm:py-12 transition-all duration-300 hover:shadow-emerald-500/20">
          {/* Logo Section */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full blur-xl opacity-20 animate-pulse"></div>
              <div className="relative p-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full shadow-lg shadow-emerald-500/30">
                <Camera className="text-white" size={32} strokeWidth={2.5} />
              </div>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              PixGram
            </h1>
            <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
              <Sparkles size={14} className="text-emerald-400" />
              Create your account
              <Sparkles size={14} className="text-emerald-400" />
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Name Field */}
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1.5 block flex items-center gap-2">
                <User size={14} className="text-emerald-500" />
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className={`w-full px-4 py-3 bg-white/50 backdrop-blur-sm border-2 rounded-xl text-sm transition-all duration-300 placeholder:text-gray-400 focus:outline-none ${
                    errors.name 
                      ? 'border-red-300 focus:ring-red-400/50 focus:border-red-400' 
                      : 'border-emerald-100/50 focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400'
                  }`}
                  {...register("name", { 
                    required: "Name is required",
                    maxLength: {
                      value: 50,
                      message: "Name must be less than 50 characters"
                    }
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
                <span className="text-emerald-500 font-bold">@</span>
                Username
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Choose a unique username"
                  className={`w-full px-4 py-3 bg-white/50 backdrop-blur-sm border-2 rounded-xl text-sm transition-all duration-300 placeholder:text-gray-400 focus:outline-none ${
                    errors.username 
                      ? 'border-red-300 focus:ring-red-400/50 focus:border-red-400' 
                      : 'border-emerald-100/50 focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400'
                  }`}
                  {...register("username", {
                    required: "Username is required",
                    minLength: {
                      value: 3,
                      message: "Username must be at least 3 characters"
                    },
                    maxLength: {
                      value: 30,
                      message: "Username must be less than 30 characters"
                    },
                    pattern: {
                      value: /^[a-zA-Z0-9_.]+$/,
                      message: "Letters, numbers, underscores and dots only"
                    }
                  })}
                />
              </div>
              {errors.username && (
                <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                  <span className="text-red-400">⚠</span> {errors.username.message}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1.5 block flex items-center gap-2">
                <Mail size={14} className="text-emerald-500" />
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={`w-full px-4 py-3 bg-white/50 backdrop-blur-sm border-2 rounded-xl text-sm transition-all duration-300 placeholder:text-gray-400 focus:outline-none ${
                    errors.email 
                      ? 'border-red-300 focus:ring-red-400/50 focus:border-red-400' 
                      : 'border-emerald-100/50 focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400'
                  }`}
                  {...register("email", { 
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address"
                    }
                  })}
                />
              </div>
              {errors.email && (
                <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                  <span className="text-red-400">⚠</span> {errors.email.message}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1.5 block flex items-center gap-2">
                <Lock size={14} className="text-emerald-500" />
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  className={`w-full px-4 py-3 bg-white/50 backdrop-blur-sm border-2 rounded-xl text-sm transition-all duration-300 placeholder:text-gray-400 focus:outline-none pr-12 ${
                    errors.password 
                      ? 'border-red-300 focus:ring-red-400/50 focus:border-red-400' 
                      : 'border-emerald-100/50 focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400'
                  }`}
                  {...register("password", { 
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters"
                    }
                  })}
                  onChange={(e) => checkPasswordStrength(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-600 transition-colors duration-300 p-1 rounded-lg hover:bg-emerald-50"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                  <span className="text-red-400">⚠</span> {errors.password.message}
                </p>
              )}
              
              {/* Password Strength Indicator */}
              {password.length > 0 && (
                <div className="mt-2 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${getStrengthColor()} transition-all duration-500 rounded-full`}
                        style={{ width: `${(passwordStrength / 5) * 100}%` }}
                      />
                    </div>
                    <span className={`text-xs font-medium ${getStrengthColor().replace('bg-', 'text-')}`}>
                      {getStrengthText()}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {['6+ chars', '10+ chars', 'Uppercase & lowercase', 'Number', 'Special char'].map((req, i) => (
                      <span 
                        key={i}
                        className={`text-[8px] px-1.5 py-0.5 rounded ${
                          i < passwordStrength 
                            ? 'bg-emerald-100 text-emerald-600' 
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {req}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1.5 block flex items-center gap-2">
                <CheckCircle size={14} className="text-emerald-500" />
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  className={`w-full px-4 py-3 bg-white/50 backdrop-blur-sm border-2 rounded-xl text-sm transition-all duration-300 placeholder:text-gray-400 focus:outline-none pr-12 ${
                    errors.confirmPassword || (confirmPassword && password !== confirmPassword)
                      ? 'border-red-300 focus:ring-red-400/50 focus:border-red-400' 
                      : confirmPassword && password === confirmPassword
                      ? 'border-emerald-400 focus:ring-emerald-400/50'
                      : 'border-emerald-100/50 focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400'
                  }`}
                  {...register("confirmPassword", { 
                    required: "Please confirm your password"
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-600 transition-colors duration-300 p-1 rounded-lg hover:bg-emerald-50"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                  <span className="text-red-400">⚠</span> {errors.confirmPassword.message}
                </p>
              )}
              {confirmPassword && password !== confirmPassword && (
                <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                  <span className="text-red-400">⚠</span> Passwords do not match
                </p>
              )}
              {confirmPassword && password === confirmPassword && password.length > 0 && (
                <p className="text-xs text-emerald-500 mt-1.5 flex items-center gap-1">
                  <CheckCircle size={12} /> Passwords match
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className={`relative w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 overflow-hidden ${
                submitting
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:shadow-xl hover:shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating account...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Create Account
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              )}
            </button>
          </form>

          {/* Terms */}
          <p className="text-center text-xs text-gray-400 mt-4">
            By creating an account, you agree to our{" "}
            <button type="button" className="text-emerald-600 hover:underline font-medium">
              Terms of Service
            </button>{" "}
            and{" "}
            <button type="button" className="text-emerald-600 hover:underline font-medium">
              Privacy Policy
            </button>
          </p>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-emerald-100/50"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-white/80 backdrop-blur-sm text-gray-400">or continue with</span>
            </div>
          </div>

          {/* Social Signup Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/50 backdrop-blur-sm border border-emerald-100/50 rounded-xl text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300 hover:scale-[1.02]"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/50 backdrop-blur-sm border border-emerald-100/50 rounded-xl text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300 hover:scale-[1.02]"
            >
              <svg className="h-5 w-5" fill="#1877F2" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </button>
          </div>
        </div>

        {/* Login Link Card */}
        <div className="mt-4 bg-white/60 backdrop-blur-sm border border-emerald-100/50 rounded-2xl shadow-lg px-8 py-4 text-center transition-all duration-300 hover:shadow-emerald-500/10">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <Link 
              to="/login" 
              className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors duration-300 hover:underline underline-offset-2"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;