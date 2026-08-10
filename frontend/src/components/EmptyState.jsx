import { Sparkles } from "lucide-react";

const EmptyState = ({ icon, title, description, action, variant = "default" }) => {
  // Variants for different use cases
  const variants = {
    default: "bg-white/80 backdrop-blur-xl border-emerald-100/50",
    minimal: "bg-transparent",
    card: "bg-white/80 backdrop-blur-xl border-emerald-100/50 shadow-xl shadow-emerald-500/5",
  };

  return (
    <div className={`flex flex-col items-center justify-center py-12 px-6 text-center rounded-3xl transition-all duration-300 ${variants[variant]}`}>
      {/* Icon with Glass Effect */}
      {icon && (
        <div className="relative mb-5">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full blur-2xl opacity-20 animate-pulse"></div>
          <div className="relative">
            {typeof icon === 'string' ? (
              <div className="text-6xl">{icon}</div>
            ) : (
              <div className="p-4 bg-gradient-to-r from-emerald-100/50 to-teal-100/50 rounded-full border-2 border-emerald-200/50 backdrop-blur-sm">
                {icon}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Title with Gradient */}
      <h3 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
        {title}
      </h3>

      {/* Description */}
      {description && (
        <p className="text-sm text-gray-500 max-w-sm mx-auto leading-relaxed">
          {description}
        </p>
      )}

      {/* Decorative Line */}
      <div className="relative my-4 w-16">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-emerald-200/50"></div>
        </div>
        <div className="relative flex justify-center">
          <Sparkles size={12} className="text-emerald-400 bg-white/80 backdrop-blur-sm px-1" />
        </div>
      </div>

      {/* Action Button */}
      {action && (
        <div className="mt-2">
          {typeof action === 'string' ? (
            <button className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl text-sm font-semibold hover:shadow-xl hover:shadow-emerald-500/30 hover:scale-105 transition-all duration-300">
              {action}
            </button>
          ) : (
            action
          )}
        </div>
      )}

      {/* Subtle Footer */}
      <div className="mt-4 flex items-center gap-1">
        <span className="h-1 w-1 bg-emerald-400 rounded-full"></span>
        <span className="text-[10px] text-gray-300">Ready to explore</span>
        <span className="h-1 w-1 bg-emerald-400 rounded-full"></span>
      </div>
    </div>
  );
};

export default EmptyState;