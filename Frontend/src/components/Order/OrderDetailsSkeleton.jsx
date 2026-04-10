import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function OrderDetailsSkeleton() {
  return (
    <div className="min-h-screen py-25 max-w-7xl mx-auto px-6 lg:px-16">
      <div className="shadow rounded-2xl sm:top-10 relative bg-white">
        {/* Breadcrumb */}
        <div className="px-4 sm:px-8 pt-6 sm:pt-8 flex flex-wrap gap-2">
          <Skeleton width={40} height={14} />
          <Skeleton width={8} height={14} />
          <Skeleton width={48} height={14} />
          <Skeleton width={8} height={14} />
          <Skeleton width={48} height={14} />
        </div>

        {/* Header */}
        <div className="border-b border-slate-300">
          <div className="p-4 sm:p-8 space-y-3">
            <Skeleton width={220} height={38} borderRadius={6} />
            <div className="flex space-x-3.5 items-center">
              <Skeleton width={80} height={22} borderRadius={999} />
              <Skeleton width={180} height={16} />
            </div>
          </div>
        </div>

        {/* Shipping & Payment */}
        <div className="flex flex-col sm:flex-row border-b border-slate-300">
          {/* Shipping */}
          <div className="p-8 flex-1 space-y-5 border-r border-slate-200">
            <div className="flex items-center gap-2">
              <Skeleton width={22} height={22} />
              <Skeleton width={180} height={20} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Skeleton width={70} height={11} className="mb-2" />
                <Skeleton width={120} height={20} />
              </div>
              <div>
                <Skeleton width={50} height={11} className="mb-2" />
                <Skeleton width={130} height={20} />
              </div>
            </div>
            <div>
              <Skeleton width={65} height={11} className="mb-2" />
              <Skeleton width="100%" height={20} className="mb-1.5" />
              <Skeleton width="60%" height={20} />
            </div>
          </div>

          {/* Payment */}
          <div className="p-8 flex-1 space-y-5 sm:border-r border-slate-200">
            <div className="flex items-center gap-2">
              <Skeleton width={22} height={22} />
              <Skeleton width={200} height={20} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Skeleton width={60} height={11} className="mb-2" />
                <Skeleton width={110} height={20} />
              </div>
              <div>
                <Skeleton width={55} height={11} className="mb-2" />
                <Skeleton width={80} height={20} />
              </div>
            </div>
            <div>
              <Skeleton width={100} height={11} className="mb-2" />
              <Skeleton width={180} height={20} />
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="p-8">
          <Skeleton width={140} height={24} className="mb-4" borderRadius={5} />

          {/* Table Header */}
          <div className="grid grid-cols-4 gap-3 px-4 mb-1">
            <Skeleton width={70} height={13} />
            <Skeleton width={60} height={13} />
            <Skeleton width={70} height={13} />
            <Skeleton width={65} height={13} />
          </div>

          {/* Table Rows */}
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="grid grid-cols-4 gap-3 items-center py-4 border-b border-slate-200"
            >
              <div className="flex items-center gap-3">
                <Skeleton width={56} height={56} borderRadius={6} />
                <Skeleton width={160} height={18} />
              </div>
              <Skeleton width={30} height={18} />
              <Skeleton width={55} height={18} />
              <Skeleton width={60} height={18} />
            </div>
          ))}

          {/* Totals & Buttons */}
          <div className="w-full sm:w-[400px] sm:ml-auto mt-10">
            <div className="flex justify-between border-b pb-3 border-slate-300">
              <Skeleton width={70} height={18} />
              <Skeleton width={80} height={20} />
            </div>
            <div className="mt-3.5 flex justify-between">
              <Skeleton width={130} height={30} borderRadius={6} />
              <Skeleton width={100} height={30} borderRadius={6} />
            </div>
            <div className="flex flex-col sm:flex-row mt-6 gap-3">
              <Skeleton height={42} borderRadius={12} className="flex-1" />
              <Skeleton height={42} borderRadius={12} className="flex-1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
