import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function CartItemsSkeleton() {
  return (
    <div className="space-y-6 w-full">
      {/* Items */}
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm 
          flex justify-between gap-6"
        >
          {/* Left */}
          <div className="flex gap-5 flex-1">
            {/* Image */}
            <Skeleton height={112} width={112} borderRadius={12} />

            {/* Content */}
            <div className="flex flex-col justify-between flex-1">
              {/* Top */}
              <div className="space-y-2">
                <Skeleton height={20} width="60%" />
                <Skeleton height={14} width="40%" />
                <Skeleton height={18} width="30%" />
              </div>

              {/* Bottom */}
              <div className="space-y-3">
                {/* Quantity */}
                <div className="flex items-center gap-1">
                  <Skeleton height={32} width={32} borderRadius={8} />
                  <Skeleton height={32} width={40} />
                  <Skeleton height={32} width={32} borderRadius={8} />
                </div>

                {/* Subtotal */}
                <Skeleton height={16} width="50%" />
              </div>
            </div>
          </div>

          {/* Delete button */}
          <div className="flex items-center">
            <Skeleton height={32} width={32} borderRadius={8} />
          </div>
        </div>
      ))}
    </div>
  );
}