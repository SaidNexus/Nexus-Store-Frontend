import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import api from "../../Api/api";
import { useAppSnackbar } from "../../Snackbar/Snackbar";

export default function DeleteDialog({ open, setOpen, setCategories, item }) {
  const { showSnackbar } = useAppSnackbar();

  const handleClose = () => {
    setOpen(false);
  };

  const handleDeleteCategory = async () => {
    try {
      await api.delete(`/categories/${item.id}`);
      setCategories((prev) => ({
        ...prev,
        categories: prev.categories.filter(
          (category) => category.id != item.id,
        ),
        has_next: prev.categories.length < 12 ? false : true,
        page: prev.categories.length <= 1 ? prev.page - 1 : prev.page,
      }));
      showSnackbar(`${item.name} has been deleted`, {
        variant: "error",
        autoHideDuration: 2000,
      });
    } catch (error) {
      if (error?.response?.data?.detail?.code === "CATEGORY_NOT_EMPTY") {
        showSnackbar(
          `${item.name} can’t be deleted because it still contains products`,
          {
            variant: "error",
            autoHideDuration: 2000,
          },
        );
      } else {
        showSnackbar(`Something went wrong. Please try again`, {
          variant: "error",
          autoHideDuration: 2000,
        });
      }
      handleClose();
      if (import.meta.env.DEV) console.error("Delete category error:", error);
    } finally {
      handleClose();
    }
  };

  return (
    <React.Fragment>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {`Are you sure you want to delete ${item?.name}?`}
        </DialogTitle>
        <DialogActions>
          <Button onClick={handleClose}>cancel</Button>
          <Button
            onClick={handleDeleteCategory}
            sx={{ color: "red" }}
            autoFocus
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
