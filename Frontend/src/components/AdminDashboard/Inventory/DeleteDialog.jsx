import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import api from "../../Api/api";
import { useAppSnackbar } from "../../Snackbar/Snackbar";

export default function DeleteDialog({
  open,
  setOpen,
  setPage,
  products,
  setProducts,
  item,
}) {
  const { showSnackbar } = useAppSnackbar();
  const [deleteProductLoad, setDeleteProductLoad] = React.useState(false);
  const handleClose = () => {
    setOpen(false);
  };

  const handleDeleteProduct = async () => {
    setDeleteProductLoad(true);
    try {
      await api.delete(`/products/${item.id}`);

      const currentProducts = products?.products || [];

      if (currentProducts.length === 1) {
        setPage((prev) => prev - 1);
      } else {
        const newProduct = currentProducts.filter((pro) => pro.id !== item.id);

        setProducts((prev) => ({
          ...prev,
          products: newProduct,
          total: prev.total - 1,
          has_next: prev.total - 1 >= newProduct.length,
        }));

        showSnackbar(`${item.name} deleted successfully`, {
          variant: "success",
        });
      }
    } catch (error) {
      if (import.meta.env.DEV) console.error(error);

      showSnackbar(`Something went wrong`, {
        variant: "error",
      });
    } finally {
      setOpen(false);
      setDeleteProductLoad(false);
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
          {`Are you sure you want to delete ${item.name} ?`}
        </DialogTitle>
        <DialogActions>
          <Button
            className={`${deleteProductLoad ? "text-gray-600" : ""}`}
            disabled={deleteProductLoad}
            onClick={handleClose}
          >
            cancel
          </Button>
          <Button
            className={`${deleteProductLoad ? "text-gray-600" : ""}`}
            disabled={deleteProductLoad}
            onClick={handleDeleteProduct}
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
