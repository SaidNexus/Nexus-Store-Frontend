import api from "../Api/api";
import { useEffect, useState, useContext, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import ProductCard from "../Home/ProductCard";
import { CartContext } from "../Context/CartContext";
import Rating from "@mui/material/Rating";
import RatingDialog from "./RatingDialog";
import { ChevronLeft, ChevronRight, Edit } from "lucide-react";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import DeleteDialog from "./DeleteDialog";
import CircleIcon from "@mui/icons-material/Circle";
import { blue } from "@mui/material/colors";
import ProductSkeleton from "./ProductSkeleton";
import { useReviews } from "./useReviews";
import ReviewSkeleton from "./ReviewSkeleton";
import CardSkeleton from "../Home/CardSkeleton";
import ReviewSkeletonCard from "./ReviewSkeletonCard";
import EmptyReviews from "./EmptyReviews";
import { UIContext } from "../Context/UIContext";
import NormalBtn from "./NormalBtn";
import AtCartBtn from "./AtCartBtn";
import { AuthContext } from "../Context/AuthContext";

export default function ProductView() {
  const [productView, setProductView] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState(null);
  const [loadingProduct, setLoadingProduct] = useState(true);
  const [images, setImages] = useState([]);
  const scrollRef = useRef(null);
  const { id } = useParams();
  const [openDelete, setOpenDelete] = useState(false);
  const navigate = useNavigate();
  const { handleAddCart, isLoadingCart, cart } = useContext(CartContext);
  const { token } = useContext(AuthContext);
  const { LoadingDots } = useContext(UIContext);
  const [review, setReview] = useState({});
  const [related, setRelated] = useState([]);
  const [tragger, setTragger] = useState(false);
  const [atCart, setAtCart] = useState(false);
  const {
    reviews,
    loadingReview,
    page,
    setPage,
    actionType,
    setActionType,
    setReviews,
  } = useReviews(id, tragger);
  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 550;

    if (!container) return;

    if (direction === "left") {
      container.scrollLeft -= scrollAmount;
    } else {
      container.scrollLeft += scrollAmount;
    }
  };

  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);

    const intervals = [
      { label: "year", seconds: 31536000 },
      { label: "month", seconds: 2592000 },
      { label: "day", seconds: 86400 },
      { label: "hour", seconds: 3600 },
      { label: "minute", seconds: 60 },
    ];

    for (let i of intervals) {
      const count = Math.floor(seconds / i.seconds);
      if (count > 0) {
        return `${count} ${i.label}${count > 1 ? "s" : ""} ago`;
      }
    }
    return "just now";
  };

  useEffect(() => {
    const GetProduct = async () => {
      try {
        setLoadingProduct(true);
        const related = await api.get(`/products/${id}/related`);
        const res = await api.get(`/products/${id}`);
        setRelated(related.data.data);
        setProductView(res.data.data);
        setImages(res.data.data.images);
        setMainImage(res.data.data.image_url);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingProduct(false);
      }
    };
    GetProduct();
  }, [id]);

  useEffect(() => {
    if (productView && cart) {
      setAtCart(
        cart?.items?.some(
          (item) =>
            item?.product_id === productView?.id ||
            item?.id === productView?.id,
        ),
      );
    }
  }, [productView, cart]);

  const handeleSwap = (clickedImg) => {
    const main = mainImage;
    setMainImage(clickedImg);

    const newImages = images?.map((item) => {
      if (item === clickedImg) {
        return main;
      } else {
        return item;
      }
    });

    setImages(newImages);
  };

  return (
    <div className="px-4 sm:px-10 pt-24 pb-35">
      {loadingProduct ? (
        <ProductSkeleton />
      ) : (
        <div className="flex-col xl:flex-row space-y-15  flex justify-center">
          <div className="flex gap-6 sm:flex-row flex-col-reverse items-center justify-center ">
            <div
              className="thumbs-container 
            flex sm:table sm:gap-4.5 gap-3 justify-center"
            >
              {images?.map((img, index) => (
                <img
                  onClick={() => handeleSwap(img)}
                  key={index}
                  src={img}
                  className="sm:w-30 hover:scale-105 transition sm:h-30 w-20 h-20 my-2.5 object-contain rounded-2xl shadow hover:cursor-pointer"
                />
              ))}
            </div>
            <div className="flex justify-center">
              <img
                key={mainImage}
                src={mainImage}
                className="sm:w-140 sm:h-140 w-100 h-100 rounded-2xl object-contain 
              transition-opacity duration-400 opacity-0 animate-fadeIn"
              />
            </div>
          </div>

          <div className=" md:ml-7 space-y-4 w-[90%] mx-auto md:w-auto md:mx-0">
            {reviews?.total_reviews > 0 && (
              <div className="flex gap-2.5 items-center">
                <>
                  <Rating
                    name="size-small"
                    readOnly
                    value={reviews?.average_rating || 0}
                    size="small"
                    sx={{
                      color: blue[900],
                    }}
                    precision={0.5}
                  />
                  <p className="text-gray-600">
                    ({reviews.total_reviews} Reviews)
                  </p>
                </>
              </div>
            )}
            <h1 className="lg:text-5xl sm:text-4xl w-120 text-2xl font-semibold text-neutral-700">
              {productView?.name}
            </h1>
            <div className="flex sm:flex-row flex-col sm:gap-0 gap-3.5 justify-between">
              <div className="flex gap-4 items-center">
                <h2 className="text-3xl font-medium text-blue-800">
                  $
                  {productView?.discount_price
                    ? productView?.discount_price?.toFixed(2)
                    : productView?.price?.toFixed(2)}
                </h2>
                <span className="text-neutral-500 line-through relative top-1.5 font-semibold">
                  $
                  {productView?.discount_price
                    ? productView?.price?.toFixed(2)
                    : ""}
                </span>
              </div>
              <div>
                <p
                  className={`
                  
                  rounded-full px-2 font-medium flex
                  gap-2 items-center text-nowrap
                  ${
                    productView?.stock_quantity > 0
                      ? "text-blue-600 bg-blue-200/80"
                      : "text-red-600 bg-red-200/80"
                  }`}
                >
                  <CircleIcon sx={{ width: "10px" }} />
                  {productView?.stock_quantity > 0
                    ? "IN STOCK"
                    : "OUT OF STOCK"}
                </p>
              </div>
            </div>
            <p className="sm:w-120 w-80 border-b border-slate-300 pb-6 mb-5">
              {productView?.description}
            </p>

            <div className="mt-6.5">
              {isLoadingCart === productView?.name ? (
                <>
                  <LoadingDots />
                </>
              ) : atCart ? (
                <AtCartBtn
                  productView={productView}
                  handleAddCart={handleAddCart}
                  cart={cart}
                />
              ) : (
                <NormalBtn
                  productView={productView}
                  handleAddCart={handleAddCart}
                />
              )}

              <button
                disabled={productView?.stock_quantity === 0}
                className={`py-3 font-semibold text-slate-900 
                px-6 rounded-lg transition-all w-full mt-4
                ${
                  productView?.stock_quantity === 0
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-slate-200 hover:bg-slate-300 hover:cursor-pointer"
                }
                  `}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Review Section */}
      <div className="max-w-7xl m-auto mt-12">
        {loadingReview && page === 1 && actionType != "less" ? (
          <ReviewSkeleton />
        ) : (
          <>
            {reviews?.reviews?.length > 0 ? (
              <>
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="font-semibold text-2xl">Verified Reviews</h1>
                    <p>
                      {reviews?.average_rating} Average rating based on{" "}
                      {reviews?.total_reviews} global reviews
                    </p>
                  </div>
                  <div>
                    <button
                      onClick={() => {
                        if (token) {
                          setMode("Write");
                          setOpen(true);
                        } else {
                          navigate("/login");
                        }
                      }}
                      className="flex gap-2.5 mt-4.5 bg-gradient-to-br text-nowrap
                 from-blue-800 to-blue-500 text-white px-6 py-3 rounded-2xl hover:scale-105
                  shadow-md hover:shadow-lg transition-all duration-300 hover:cursor-pointer"
                    >
                      Write a Review
                    </button>
                  </div>
                </div>
                <div className="mt-7 space-y-8">
                  {reviews?.reviews?.map((item) => (
                    <div
                      key={item.id}
                      className="p-5 bg-white rounded-xl shadow-sm"
                    >
                      <div className="flex justify-between">
                        <div className="flex gap-3">
                          <div>
                            {item.user_avatar ? (
                              <img
                                src={item.user_avatar}
                                className="w-11 h-11 rounded-full object-cover"
                              />
                            ) : (
                              <p className="bg-slate-400 w-10 h-10 flex items-center justify-center rounded-full">
                                SA
                              </p>
                            )}
                          </div>
                          <div>
                            <p className="font-semibold">{item.user_name}</p>
                            <Rating
                              name="size-small"
                              readOnly
                              value={item.rating}
                              size="small"
                              sx={{
                                color: blue[900],
                              }}
                              precision={0.5}
                            />
                          </div>
                        </div>
                        <p className="text-slate-600">
                          {timeAgo(item.created_at)}
                        </p>
                      </div>

                      <div className="mt-1.5">
                        <p className="font-semibold">{item.comment}</p>
                      </div>
                      <div className="flex justify-end">
                        {item.can_delete ? (
                          <IconButton
                            onClick={() => {
                              (setOpenDelete(true), setReview(item));
                            }}
                            aria-label="delete"
                          >
                            <DeleteIcon />
                          </IconButton>
                        ) : (
                          ""
                        )}
                        {item.can_edit ? (
                          <IconButton
                            onClick={() => {
                              setReview(item);
                              setMode("Edit");
                              setOpen(true);
                            }}
                            aria-label="delete"
                          >
                            <Edit />
                          </IconButton>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  ))}

                  {loadingReview && actionType === "more" && (
                    <>
                      <ReviewSkeletonCard />
                    </>
                  )}
                </div>

                <div className="flex justify-center w-full mt-10 gap-4.5">
                  <button
                    disabled={loadingReview}
                    onClick={() => {
                      if (reviews.prev) {
                        setActionType("less");
                        setPage((prev) => prev - 1);
                      }
                    }}
                    className={` rounded-xl text-white py-2 px-4.5 font-semibold
                       ${
                         reviews.prev
                           ? "hover:cursor-pointer hover:bg-blue-600 bg-blue-500"
                           : "bg-gray-400"
                       } `}
                  >
                    Show Less
                  </button>
                  <button
                    disabled={loadingReview}
                    onClick={() => {
                      if (reviews.next) {
                        setActionType("more");
                        setPage((prev) => prev + 1);
                      }
                    }}
                    className={` rounded-xl py-2 px-4.5 font-semibold text-white transition-all ${reviews.next ? "hover:cursor-pointer hover:bg-blue-600 bg-blue-500" : "bg-gray-400"} `}
                  >
                    Show More
                  </button>
                </div>
              </>
            ) : (
              <EmptyReviews
                setMode={setMode}
                setOpen={setOpen}
                token={token}
                navigate={navigate}
              />
            )}
          </>
        )}
        {/*=== Review Section ===*/}

        {/* Related Section */}
        <div className="mt-10 relative">
          {/* Products */}

          {loadingProduct ? (
            <>
              <Skeleton height={35} width={250} />
              <div className="flex gap-4.5 mt-4.5 scrollbar-hide overflow-auto">
                {Array(6)
                  .fill(0)
                  .map((_, i) => (
                    <CardSkeleton key={i} />
                  ))}
              </div>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-semibold mb-6">
                Recommended for you.
              </h1>

              {/* Left Arrow */}
              <button
                onClick={() => scroll("left")}
                className={`
              ${related?.products?.length >= 6 ? "block" : "hidden"}  
              absolute left-0 top-1/2 -translate-y-1/2 z-10 
              bg-white shadow-md p-2 rounded-full hover:bg-gray-100 transition`}
              >
                <ChevronLeft />
              </button>
              <div
                ref={scrollRef}
                className="flex gap-4.5 scroll-smooth overflow-auto scrollbar-hide"
              >
                {related?.products?.map((item) => (
                  <ProductCard
                    key={item.id}
                    item={item}
                    onClick={() => scroll("back")}
                  />
                ))}
                {/* <ProductCard /> */}
              </div>
              <button
                onClick={() => scroll("right")}
                className={`
                ${related?.products?.length >= 6 ? "block" : "hidden"}
                absolute right-0 top-1/2 -translate-y-1/2 z-10 
                bg-white shadow-md p-2 rounded-full hover:bg-gray-100 transition`}
              >
                <ChevronRight />
              </button>
            </>
          )}
        </div>

        {/* Right Arrow */}
        {/*=== Related Section ===*/}
      </div>

      <RatingDialog
        setOpen={setOpen}
        open={open}
        Rating={Rating}
        id={id}
        api={api}
        mode={mode}
        setMode={setMode}
        review={review}
        setReviews={setReviews}
      />
      <DeleteDialog
        setOpenDelete={setOpenDelete}
        openDelete={openDelete}
        review={review}
        setReviews={setReviews}
        api={api}
        setTragger={setTragger}
      />
    </div>
  );
}
