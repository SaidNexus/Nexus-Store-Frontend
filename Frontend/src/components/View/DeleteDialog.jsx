import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";

export default function DeleteDialog({
  openDelete,
  setOpenDelete,
  review,
  setTragger,
  api
}) {
  const handleClose = () => {
    setOpenDelete(false);
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/reviews/${review.id}`);
    } catch (err) {
      if (import.meta.env.DEV) console.error("Error deleting review:", err);
    } finally {
      setTragger((prev) => !prev);
      handleClose();
    }
  };

  return (
    <React.Fragment>
      <Dialog
        open={openDelete}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"Are you sure you want to delete your comment?"}
        </DialogTitle>
        <DialogActions>
          <Button onClick={handleClose}>cancel</Button>
          <Button onClick={handleDelete} sx={{ color: "red" }} autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
