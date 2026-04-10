import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function ProductMobileSkeleton() {
  return (
    <div className="px-4 py-4 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <Skeleton width={100} height={18} />
        <Skeleton width={90} height={24} borderRadius={999} />
      </div>

      {/* Cards */}
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-[20px] border border-slate-100 overflow-hidden"
          >
            {/* Top */}
            <div className="flex items-center gap-3 px-4 pt-4 pb-3">
              <Skeleton width={52} height={52} borderRadius={14} />

              <div className="flex-1">
                <Skeleton width="70%" height={15} />
                <Skeleton width="40%" height={12} />
              </div>
            </div>

            <div className="h-px bg-slate-100 mx-4" />

            {/* Stats */}
            <div className="grid grid-cols-2 gap-x-2 gap-y-3 px-4 py-3">
              {Array.from({ length: 4 }).map((_, j) => (
                <div key={j}>
                  <Skeleton width={60} height={10} />
                  <Skeleton width={80} height={14} />
                </div>
              ))}
            </div>

            <div className="h-px bg-slate-100 mx-4" />

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-3">
              <div>
                <Skeleton width={50} height={10} />
                <Skeleton width={70} height={20} />
              </div>

              <div className="flex gap-2">
                <Skeleton width={60} height={32} borderRadius={12} />
                <Skeleton width={60} height={32} borderRadius={12} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-5 px-1">
        <Skeleton width={140} height={12} />
        <div className="flex gap-2">
          <Skeleton width={36} height={36} borderRadius={12} />
          <Skeleton width={36} height={36} borderRadius={12} />
        </div>
      </div>
    </div>
  );
}
