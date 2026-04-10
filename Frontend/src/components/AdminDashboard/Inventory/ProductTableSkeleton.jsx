import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function ProductTableSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow mt-10">
      <table className="w-full text-left border-collapse">
        
        {/* Head */}
        <thead className="border-b border-slate-200 text-sm">
          <tr>
            {Array.from({ length: 7 }).map((_, i) => (
              <th key={i} className="px-6 py-4">
                <Skeleton width={80} height={16} />
              </th>
            ))}
          </tr>
        </thead>

        {/* Body */}
        <tbody className="divide-y">
          {Array.from({ length: 8 }).map((_, row) => (
            <tr key={row} className="border-slate-200">

              {/* Product */}
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <Skeleton width={48} height={48} />
                  <div>
                    <Skeleton width={120} height={14} />
                    <Skeleton width={80} height={12} />
                  </div>
                </div>
              </td>

              {/* Category */}
              <td className="px-6 py-4">
                <Skeleton width={60} height={14} />
              </td>

              {/* Price */}
              <td className="px-6 py-4">
                <Skeleton width={50} height={14} />
              </td>

              {/* State */}
              <td className="px-6 py-4">
                <Skeleton width={70} height={24} borderRadius={999} />
              </td>

              {/* Stock */}
              <td className="px-6 py-4">
                <Skeleton width={30} height={14} />
              </td>

              {/* Discount */}
              <td className="px-6 py-4">
                <Skeleton width={50} height={14} />
              </td>

              {/* Action */}
              <td className="px-6 py-4">
                <Skeleton circle width={32} height={32} />
              </td>
            </tr>
          ))}

          {/* Footer */}
          <tr>
            <td colSpan={7} className="px-6 py-4 bg-slate-50">
              <div className="flex justify-between items-center">

                <div className="flex gap-2">
                  <Skeleton width={120} height={14} />
                  <Skeleton width={40} height={14} />
                </div>

                <div className="flex gap-3">
                  <Skeleton width={80} height={32} borderRadius={12} />
                  <Skeleton width={80} height={32} borderRadius={12} />
                </div>

              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}