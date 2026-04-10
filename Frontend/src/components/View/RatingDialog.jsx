import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  TextField,
  Rating,
} from "@mui/material";
import { useEffect, useState } from "react";
import { blue } from "@mui/material/colors";

export default function RatingDialog({
  open,
  setOpen,
  id,
  api,
  mode,
  review,
  setMode,
  setReviews,
}) {
  const [reviewDetails, setReviewDetails] = useState({
    comment: "",
    rating: 0,
  });

  useEffect(() => {
    if (mode === "Edit") {
      setReviewDetails({
        comment: review.comment,
        rating: review.rating,
      });
    }
  }, [mode, review]);

  const handleClose = () => {
    setReviewDetails({
      comment: "",
      rating: 0,
    });
    setMode("write");
    setOpen(false);
  };

  const handleSubmit = async () => {
    if (mode === "Write") {
      try {
        let formData = new FormData();
        formData.append("rating", String(reviewDetails.rating));
        formData.append("comment", reviewDetails.comment);
        const response = await api.post(
          `/products/${id}/reviews`,
          formData,
        );
        let newReview = response?.data?.data;
        setReviews((prev) => ({
          ...prev,
          reviews: [newReview, ...prev?.reviews],
          total_reviews: prev?.total_reviews + 1,
        }));
        setReviewDetails({
          comment: "",
          rating: 0,
        });
      } catch (err) {
      if (import.meta.env.DEV) console.log(err);
      } finally {
        setOpen(false);
      }
    } else {
      try {
        let formData = new FormData();
        formData.append("rating", String(reviewDetails.rating));
        formData.append("comment", reviewDetails.comment);
        await api.put(`/reviews/${review.id}`, formData);

        setReviews((prev) => ({
          ...prev,
          reviews: prev.reviews?.map((item) => {
            if (item?.id === review?.id) {
              return {
                ...item,
                comment: reviewDetails.comment,
                rating: reviewDetails.rating,
              };
            } else {
              return item;
            }
          }),
        }));
      } catch (err) {
      if (import.meta.env.DEV) console.log(err?.response?.message);
      } finally {
        handleClose();
      }
    }
  };
  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "16px",
          padding: "8px",
        },
      }}
    >
      {/* Title */}
      <DialogTitle
        sx={{
          fontWeight: 600,
          fontSize: "20px",
          textAlign: "center",
          pb: 1,
        }}
      >
        {mode} a Review
      </DialogTitle>

      {/* Content */}
      <DialogContent sx={{ pt: 1 }}>
        <div className="flex flex-col items-center gap-5 mt-2">
          {/* Stars */}
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-2">Your Rating</p>
            <Rating
              size="large"
              value={reviewDetails.rating}
              sx={{
                color: blue[900],
              }}
              precision={0.5}
              onChange={(event, newValue) => {
                setReviewDetails({ ...reviewDetails, rating: newValue });
              }}
            />
          </div>

          {/* Input */}
          <TextField
            fullWidth
            multiline
            onChange={(e) => {
              setReviewDetails({ ...reviewDetails, comment: e.target.value });
            }}
            rows={4}
            value={reviewDetails.comment}
            placeholder="Share your experience with this product..."
            variant="outlined"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
              },
            }}
          />
        </div>
      </DialogContent>

      {/* Actions */}
      <DialogActions
        sx={{
          px: 3,
          pb: 2,
          gap: 1,
        }}
      >
        <Button
          onClick={handleClose}
          variant="text"
          sx={{
            textTransform: "none",
            color: "#64748b",
          }}
        >
          Cancel
        </Button>

        <Button
          onClick={handleSubmit}
          variant="contained"
          sx={{
            textTransform: "none",
            borderRadius: "10px",
            px: 3,
            backgroundColor: "#2563eb",
            "&:hover": {
              backgroundColor: "#1d4ed8",
            },
          }}
        >
          Submit Review
        </Button>
      </DialogActions>
    </Dialog>
  );
}
