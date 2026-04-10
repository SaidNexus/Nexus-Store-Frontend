import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function CategoriesSkeleton() {
  return (
    <div className="space-x-5 flex bg-white shadow rounded-xl justify-center py-4.5">
      <div className="flex gap-4">
            <Skeleton width={80} height={80}/>
            <div className="mt-4.5" >
                <Skeleton width={80} height={12} />
                <Skeleton width={80} height={12} />
            </div>
      </div>
      <div>
        <div className="flex gap-5.5">
          <div>
            <Skeleton width={50} height={50} borderRadius={50} />
            <Skeleton className="mt-1" />
          </div>
          <div>
            <Skeleton width={50} height={50} borderRadius={50} />
            <Skeleton className="mt-1" />
          </div>
        </div>
      </div>
    </div>
  );
}
