import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function ProductSkeleton() {
  return (
    <div className="flex flex-col xl:flex-row justify-center gap-10">
      {/* Images */}
      <div className="flex gap-6 sm:flex-row flex-col-reverse">
        {/* Thumbnails */}
        <div className="flex sm:flex-col gap-3 justify-center">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="w-16 h-16 sm:w-24 sm:h-24 lg:w-28 lg:h-28"
            >
              <Skeleton width="100%" height="100%" borderRadius={16} />
            </div>
          ))}
        </div>

        {/* Main Image */}
        <div className="flex justify-center flex-1 sm:min-h-[550px] sm:min-w-[570px] ">
          <div className="w-full max-w-[570px]">
            <Skeleton width="100%"  height={450} borderRadius={15} />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="space-y-4 w-[90%] mx-auto md:w-auto md:mx-0">
        <div className="w-32 h-4">
          <Skeleton height="100%" />
        </div>

        <div className="w-3/4 sm:w-96 h-8">
          <Skeleton height="100%" />
        </div>

        <div className="flex justify-between mt-2.5">
          <div className="flex gap-4 items-center">
            <div className="w-24 h-8">
              <Skeleton height="100%" />
            </div>
            <div className="w-16 h-6">
              <Skeleton height="100%" />
            </div>
          </div>
          <div className="w-24 h-6">
            <Skeleton height="100%" borderRadius={20} />
          </div>
        </div>

        <div className="space-y-2">
          <Skeleton height={15} />
          <Skeleton height={15} />
          <Skeleton height={15} />
          <Skeleton height={15} />
          <Skeleton height={15} />
          <Skeleton height={15} />
          <Skeleton height={15} />
          <Skeleton height={15} width="80%" />
        </div>

        <div className="w-24 h-8 mt-4">
          <Skeleton height="100%" />
        </div>

        <div className="mt-4 space-y-3">
          <div className="w-full sm:w-[400px] h-10">
            <Skeleton height="100%" />
          </div>
          <div className="w-full sm:w-[400px] h-10">
            <Skeleton height="100%" />
          </div>
        </div>
      </div>
    </div>
  );
}
