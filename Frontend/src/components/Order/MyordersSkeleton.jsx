import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function CardSkeleton() {
  return (
    <div className="bg-slate-50 w-full shadow border border-gray-200 flex justify-between rounded-2xl p-3.5 gap-4.5">
      {/* Left side */}
      <div className="flex gap-5 items-center">
        <Skeleton height={110} width={110} borderRadius={12} />

        <div className="space-y-1.5">
          <div className="flex gap-2">
            <Skeleton height={20} width={70} />
            <Skeleton height={20} width={110} />
          </div>
          <Skeleton height={25} width={180} />
        </div>
      </div>
      {/* Rigth Side */}
      <div className="flex flex-col gap-1.5 items-end justify-center" >
        <Skeleton width={60} height={25} />
        <div className="flex gap-2">
          <Skeleton width={85} height={32} />
          <Skeleton width={85} height={32} />
        </div>
      </div>
    </div>
  );
}
