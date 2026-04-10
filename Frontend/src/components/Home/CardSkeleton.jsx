import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function CardSkeleton({ fullWidth = false }) {
  return (
    <div
      className={`
        group relative
        ${fullWidth ? "w-48" : "xl:min-w-51 md:min-w-45 min-w-43 max-w-50"}
        bg-white rounded-2xl
        border border-slate-300
        overflow-hidden
        mt-5
      `}
    >
      {/* ── Image Section ── */}
      <div className="relative bg-slate-50 flex justify-center items-center w-full h-52 overflow-hidden">
        
        {/* Fake badge */}
        <div className="absolute top-3 left-3 z-20">
          <Skeleton height={20} width={50} borderRadius={999} />
        </div>

        {/* Image */}
        <Skeleton
          className={`${fullWidth ? "w-35" : "xl:h-40 h-35"}`}
          width={120}
          height={140}
        />
      </div>

      {/* ── Product Info ── */}
      <div className="p-4 flex flex-col">
        
        {/* Name */}
        <Skeleton height={18} width="80%" />

        {/* Description */}
        <div className="mt-2 space-y-2">
          <Skeleton height={12} />
          <Skeleton height={12} />
          <Skeleton height={12} width="90%" />
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">
          <Skeleton height={20} width={60} />
          <Skeleton height={16} width={40} />
        </div>

        {/* Button */}
        <div className="mt-4">
          <Skeleton height={42} borderRadius={8} />
        </div>
      </div>
    </div>
  );
}