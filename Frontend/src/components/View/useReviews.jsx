import api from "../Api/api";
import { useState, useEffect } from "react";

export function useReviews(id, tragger) {
  const [reviews, setReviews] = useState([]);
  const [loadingReview, setLoadingReview] = useState(true);
  const [page, setPage] = useState(1);
  const [actionType, setActionType] = useState(null);

  useEffect(() => {
    const getReviews = async () => {
      try {
        setLoadingReview(true);

        const res = await api.get(
          `/products/${id}/reviews`,
          {
            params: { page },
          },
        );

        setReviews((prev) => ({
          ...res.data,
          reviews:
            page === 1
              ? res.data.reviews
              : [...(prev.reviews || []), ...res.data.reviews],
        }));
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingReview(false);
        setActionType(null);
      }
    };

    getReviews();
  }, [page, id, tragger]);

  return {
    reviews,
    loadingReview,
    page,
    setPage,
    actionType,
    setActionType,
    setReviews,
  };
}
