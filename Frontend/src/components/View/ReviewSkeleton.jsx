import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import ReviewSkeletonCard from "./ReviewSkeletonCard";

export default function ReviewSkeleton() {
  return (
    <div>
      <div className="flex justify-between items-center">
        <div>
          <Skeleton height={30} width={170} />
          <Skeleton height={20} width={270} />
        </div>
        <div>
          <Skeleton height={40} width={110} borderRadius={15} />
        </div>
      </div>

      <ReviewSkeletonCard />

      <div className="flex justify-center w-full mt-10 gap-4.5">
        <Skeleton height={45} width={120} borderRadius={15} />
        <Skeleton height={45} width={120} borderRadius={15} />
      </div>
    </div>
  );
}
