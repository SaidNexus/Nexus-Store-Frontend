import { useContext, useEffect, useState } from "react";
import { CartContext } from "../Context/CartContext";
import { useNavigate } from "react-router";
import AtCartBtnCard from "./AtCartBtnCard";
import { UIContext } from "../Context/UIContext";

export default function ProductCard({ item, fullWidth = false }) {
  const navigate = useNavigate();
  const [atCart, setAtCart] = useState(false);
  const { LoadingDots } = useContext(UIContext);
  const [sameProduct, setSameProduct] = useState(null);
  const { handleAddCart, isLoadingCart, cart } = useContext(CartContext);
  const hasDiscount = item.discount_price;
  const discountPercent = hasDiscount
    ? Math.round(100 - (item.discount_price / item.price) * 100)
    : null;

  const isNew = item?.status?.includes?.("new");
  const isBestDeal = item?.status?.includes?.("best_deal");
  useEffect(() => {
    if (item && cart) {
      setAtCart(
        cart?.items?.some(
          (c) => c?.product_id === item?.id || c?.id === item?.id,
        ),
      );
      const cartItem = cart?.items?.find(
        (el) => el?.product_id === item?.id || el?.id === item?.id,
      );
      setSameProduct(cartItem);
    }
  }, [item, cart]);
  return (
    <div
      onClick={() => {
        if (isLoadingCart != item?.name) {
          navigate(`/product/${item.id}`);
        }
      }}
      className={`
        group relative
        ${fullWidth ? "w-48" : "xl:min-w-51 md:min-w-45 min-w-43 max-w-50"}
        bg-white rounded-2xl
        border border-slate-300
        transition-all duration-300
        overflow-hidden cursor-pointer 
        mt-5
      `}
    >
      {/* ── Image Section ── */}
      <div className="relative bg-slate-50 flex justify-center items-center w-full h-52 overflow-hidden">
        {/* Badge — NEW (green) */}
        {isNew && !isBestDeal && (
          <span className="absolute top-3 left-3 z-20 rounded-full px-3 py-1 text-xs font-semibold text-white bg-emerald-500 shadow-sm">
            NEW
          </span>
        )}

        {/* Badge — SALE (red) */}
        {isBestDeal && discountPercent && (
          <span className="absolute top-3 left-3 z-20 rounded-full px-3 py-1 text-xs font-semibold text-white bg-red-500 shadow-sm">
            {discountPercent}% OFF
          </span>
        )}

        {/* Product Image */}
        <img
          className={` 
            ${fullWidth ? "w-35" : "xl:h-40 h-35 "}
            object-contain transition-transform duration-500 `}
          src={item.image_url}
          alt={item.name}
        />
      </div>

      {/* ── Product Info ── */}
      <div className="p-4 flex flex-col">
        {/* Name */}
        <p className="text-base font-semibold text-slate-800 truncate">
          {item.name}
        </p>
        <p className="line-clamp-3 min-h-[72px] text-sm text-gray-600">
          {item?.description}
        </p>
        {/* Price */}
        <div className="mt-2 flex items-center gap-2">
          <p className="text-blue-600 font-bold text-lg">
            ${hasDiscount ? item.discount_price : item.price}
          </p>
          {hasDiscount && (
            <p className="text-sm text-slate-400 line-through">
              ${item.price.toFixed(2)}
            </p>
          )}
        </div>

        {/* Add to Cart */}
        {isLoadingCart === item?.name ? (
          <div className="mt-4">
            <LoadingDots />
          </div>
        ) : atCart || sameProduct?.id === item?.id ? (
          <div>
            <AtCartBtnCard
              handleAddCart={handleAddCart}
              isLoadingCart={isLoadingCart}
              item={sameProduct}
            />
          </div>
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAddCart(item);
            }}
            disabled={item.stock_quantity === 0 || isLoadingCart}
            className={`
            mt-4 w-full py-2.5 rounded
            ${item?.stock_quantity === 0 ? "bg-gray-500" : "bg-blue-500 hover:bg-blue-600"}
            text-white font-semibold transition-all duration-300
                `}
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
