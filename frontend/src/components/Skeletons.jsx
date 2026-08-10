export const PostCardSkeleton = () => (
  <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-emerald-500/5 border border-emerald-100/50 overflow-hidden mb-6 animate-pulse-skeleton">
    {/* Header */}
    <div className="flex items-center gap-3 p-4">
      <div className="relative">
        <div className="skeleton h-10 w-10 rounded-full bg-gradient-to-r from-emerald-100/50 to-teal-100/50" />
        <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 bg-emerald-300/50 rounded-full"></div>
      </div>
      <div className="flex-1">
        <div className="skeleton h-3 w-24 rounded bg-gradient-to-r from-emerald-200/50 to-teal-200/50" />
        <div className="skeleton h-2 w-16 rounded mt-2 bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
      </div>
      <div className="skeleton h-6 w-6 rounded-full bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
    </div>
    
    {/* Image */}
    <div className="skeleton w-full aspect-square bg-gradient-to-br from-emerald-100/30 to-teal-100/30" />
    
    {/* Actions */}
    <div className="p-4 space-y-2">
      <div className="flex items-center gap-4">
        <div className="skeleton h-7 w-7 rounded-xl bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
        <div className="skeleton h-7 w-7 rounded-xl bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
        <div className="skeleton h-7 w-7 rounded-xl bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
        <div className="flex-1"></div>
        <div className="skeleton h-7 w-7 rounded-xl bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
      </div>
      <div className="skeleton h-3 w-32 rounded bg-gradient-to-r from-emerald-200/50 to-teal-200/50" />
      <div className="skeleton h-3 w-full rounded bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
      <div className="skeleton h-3 w-2/3 rounded bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
      <div className="skeleton h-2 w-20 rounded mt-1 bg-gradient-to-r from-emerald-200/20 to-teal-200/20" />
    </div>
  </div>
);

export const ProfileHeaderSkeleton = () => (
  <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-emerald-500/5 border border-emerald-100/50 p-6 md:p-8 animate-pulse-skeleton">
    <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10">
      {/* Avatar */}
      <div className="relative">
        <div className="skeleton h-24 w-24 md:h-32 md:w-32 rounded-full bg-gradient-to-r from-emerald-100/50 to-teal-100/50" />
        <div className="absolute bottom-1 right-1 h-3.5 w-3.5 bg-emerald-300/50 rounded-full border-2 border-white"></div>
      </div>
      
      {/* Info */}
      <div className="flex-1 space-y-3 w-full">
        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="skeleton h-6 w-40 rounded bg-gradient-to-r from-emerald-200/50 to-teal-200/50" />
          <div className="skeleton h-8 w-28 rounded-xl bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
          <div className="skeleton h-8 w-28 rounded-xl bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
        </div>
        <div className="flex gap-6 justify-center md:justify-start">
          <div className="text-center">
            <div className="skeleton h-4 w-8 rounded bg-gradient-to-r from-emerald-200/50 to-teal-200/50" />
            <div className="skeleton h-3 w-12 rounded mt-1 bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
          </div>
          <div className="text-center">
            <div className="skeleton h-4 w-8 rounded bg-gradient-to-r from-emerald-200/50 to-teal-200/50" />
            <div className="skeleton h-3 w-12 rounded mt-1 bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
          </div>
          <div className="text-center">
            <div className="skeleton h-4 w-8 rounded bg-gradient-to-r from-emerald-200/50 to-teal-200/50" />
            <div className="skeleton h-3 w-12 rounded mt-1 bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
          </div>
        </div>
        <div className="space-y-1">
          <div className="skeleton h-3 w-32 rounded bg-gradient-to-r from-emerald-200/50 to-teal-200/50" />
          <div className="skeleton h-3 w-48 rounded bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
        </div>
      </div>
    </div>
  </div>
);

export const GridSkeleton = ({ count = 6 }) => (
  <div className="grid grid-cols-3 gap-1 md:gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <div 
        key={i} 
        className="skeleton aspect-square rounded-xl md:rounded-2xl bg-gradient-to-br from-emerald-100/30 to-teal-100/30 animate-pulse-skeleton"
        style={{ animationDelay: `${i * 50}ms` }}
      />
    ))}
  </div>
);

export const UserRowSkeleton = () => (
  <div className="flex items-center gap-3 p-3 rounded-xl transition-all duration-300 animate-pulse-skeleton">
    <div className="relative">
      <div className="skeleton h-12 w-12 rounded-full bg-gradient-to-r from-emerald-100/50 to-teal-100/50" />
      <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-emerald-300/50 rounded-full border-2 border-white"></div>
    </div>
    <div className="flex-1 space-y-2">
      <div className="skeleton h-3 w-28 rounded bg-gradient-to-r from-emerald-200/50 to-teal-200/50" />
      <div className="skeleton h-2 w-36 rounded bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
    </div>
    <div className="skeleton h-8 w-20 rounded-xl bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
  </div>
);

export const CommentSkeleton = () => (
  <div className="flex items-start gap-3 p-2 rounded-xl animate-pulse-skeleton">
    <div className="skeleton h-8 w-8 rounded-full bg-gradient-to-r from-emerald-100/50 to-teal-100/50" />
    <div className="flex-1 space-y-1">
      <div className="skeleton h-3 w-20 rounded bg-gradient-to-r from-emerald-200/50 to-teal-200/50" />
      <div className="skeleton h-3 w-full rounded bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
      <div className="skeleton h-2 w-16 rounded bg-gradient-to-r from-emerald-200/20 to-teal-200/20" />
    </div>
  </div>
);

export const MessageSkeleton = ({ isOwn = false }) => (
  <div className={`flex ${isOwn ? "justify-end" : "justify-start"} mb-3 animate-pulse-skeleton`}>
    <div className={`max-w-[80%] ${isOwn ? "items-end" : "items-start"} flex flex-col gap-0.5`}>
      <div className={`skeleton h-12 w-48 rounded-2xl ${
        isOwn 
          ? "bg-gradient-to-r from-emerald-200/50 to-teal-200/50" 
          : "bg-gradient-to-r from-emerald-100/30 to-teal-100/30"
      }`} />
      <div className="skeleton h-2 w-16 rounded bg-gradient-to-r from-emerald-200/20 to-teal-200/20" />
    </div>
  </div>
);

export const ConversationSkeleton = () => (
  <div className="flex items-center gap-3 p-3 rounded-xl animate-pulse-skeleton">
    <div className="relative">
      <div className="skeleton h-12 w-12 rounded-full bg-gradient-to-r from-emerald-100/50 to-teal-100/50" />
    </div>
    <div className="flex-1 space-y-2">
      <div className="skeleton h-3 w-24 rounded bg-gradient-to-r from-emerald-200/50 to-teal-200/50" />
      <div className="skeleton h-2 w-36 rounded bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
    </div>
    <div className="flex flex-col items-end gap-1">
      <div className="skeleton h-2 w-12 rounded bg-gradient-to-r from-emerald-200/30 to-teal-200/30" />
      <div className="skeleton h-5 w-5 rounded-full bg-gradient-to-r from-emerald-200/50 to-teal-200/50" />
    </div>
  </div>
);