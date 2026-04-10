import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function ReviewSkeletonCard() {
  return (
    <div className="mt-7">
      {Array(3)
        ?.fill(0)
        ?.map((_, i) => (
          <Skeleton
            key={i}
            height={120}
            width="100%"
            className="mt-3"
            borderRadius={10}
          />
        ))}
    </div>
  );
}
