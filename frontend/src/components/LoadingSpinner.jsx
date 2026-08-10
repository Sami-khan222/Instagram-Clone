const LoadingSpinner = ({ size = "md", variant = "default", label = "Loading..." }) => {
  const sizes = {
    sm: "h-5 w-5 border-2",
    md: "h-8 w-8 border-3",
    lg: "h-12 w-12 border-4",
    xl: "h-16 w-16 border-4",
  };

  const variantStyles = {
    default: "border-emerald-500 border-t-transparent",
    light: "border-emerald-300 border-t-transparent",
    dark: "border-emerald-400 border-t-transparent",
    minimal: "border-emerald-500 border-t-transparent",
  };

  const containerStyles = {
    default: "bg-white/80 backdrop-blur-xl border-emerald-100/50 shadow-xl shadow-emerald-500/5 p-3 rounded-2xl",
    light: "bg-white/60 backdrop-blur-sm border-emerald-100/30 p-2 rounded-xl",
    dark: "bg-gray-800/80 backdrop-blur-xl border-gray-700/50 shadow-xl shadow-gray-900/20 p-4 rounded-2xl",
    minimal: "p-1",
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`${containerStyles[variant]} transition-all duration-300 border`}>
        <div
          className={`${sizes[size]} ${variantStyles[variant]} rounded-full animate-spin`}
          role="status"
          aria-label={label}
        >
          <span className="sr-only">{label}</span>
        </div>
      </div>
      
      {label && (
        <div className="flex flex-col items-center gap-1">
          <p className={`text-sm ${variant === 'dark' ? 'text-gray-300' : 'text-gray-500'} font-medium animate-pulse`}>
            {label}
          </p>
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
            <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
            <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoadingSpinner;