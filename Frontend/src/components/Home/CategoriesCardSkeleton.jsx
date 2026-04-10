import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function CategoriesCardSkeleton() {
  return (
    <div
      className="
        w-[180px] flex-shrink-0
        flex flex-col items-center justify-center
        bg-white rounded-2xl border border-slate-100
        p-6 shadow-sm
      "
    >
      {/* Image */}
      <Skeleton width={80} height={80} borderRadius={12} />

      {/* Name */}
      <Skeleton width={90} height={16} className="mt-4" />

      {/* Count */}
      <Skeleton width={60} height={12} className="mt-2" />
    </div>
  );
}
