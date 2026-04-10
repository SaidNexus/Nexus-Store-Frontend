import { useEffect, useState, useContext } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import api from "../../Api/api";
import { useAppSnackbar } from "../../Snackbar/Snackbar";
import { ProductContext } from "../../Context/ProductContext";

export default function FormDialog({
  mode,
  category,
  openCategoryDialog,
  setOpenCategoryDialog,
}) {
  const [loading, setLoading] = useState(false);
  const { showSnackbar } = useAppSnackbar();
  const { setCategories } = useContext(ProductContext);

  const [categoryForm, setCategoryForm] = useState({
    description: "",
    categoryName: "",
    categoryImage: null,
  });

  // reset form
  const resetForm = () => {
    setCategoryForm({
      categoryName: "",
      description: "",
      categoryImage: null,
    });
  };

  // fill form when edit
  useEffect(() => {
    if (mode === "edit" && category) {
      setCategoryForm({
        categoryName: category.name || "",
        description: category.description || "",
        categoryImage: null,
      });
    } else {
      resetForm();
    }
  }, [mode, category]);

  // close dialog
  const handleClose = () => {
    resetForm();
    setOpenCategoryDialog(false);
  };

  // update category in state
  const updateCategoryState = (updatedCategory) => {
    setCategories((prev) => ({
      ...prev,
      categories: prev.categories.map((item) =>
        item.id === updatedCategory.id ? updatedCategory : item,
      ),
    }));
  };

  // create formData
  const buildFormData = () => {
    const formData = new FormData();
    formData.append("name", categoryForm.categoryName);
    formData.append("description", categoryForm.description);
    return formData;
  };

  // upload image
  const handleImage = async (id) => {
    const formData = new FormData();
    formData.append("file", categoryForm.categoryImage);

    try {
      const response = await api.post(`/upload/category/${id}/image`, formData);
      (setCategories((prev) => ({
        ...prev,
        categories: prev?.categories?.map((item) => {
          if (item.id === id) {
            return { ...item, image_url: response.data.data.image_url };
          } else {
            return item;
          }
        }),
      })),
        updateCategoryState(response.data.data));
      showSnackbar(
        `${categoryForm?.categoryName} category has been ${mode === "edit" ? "edited" : "created"} successfully.`,
        {
          variant: "success",
          autoHideDuration: 2000,
        },
      );
    } catch (err) {
      if (import.meta.env.DEV) console.error("Category update error:", err);
    } finally {
      setLoading(false);
    }
  };

  // submit form
  const handleCategory = async (e) => {
    e.preventDefault();

    if (!categoryForm.categoryName) return;

    const formData = buildFormData();

    try {
      // edit
      setLoading(true);
      if (mode === "edit") {
        const response = await api.put(
          `/categories/${category.id}`,
          formData,
        );

        const updatedCategory = response.data.data;

        updateCategoryState(updatedCategory);

        if (categoryForm.categoryImage) {
          await handleImage(updatedCategory.id);
        } else {
          showSnackbar(`${categoryForm?.categoryName} edited successfully.`, {
            variant: "success",
            autoHideDuration: 2000,
          });
          setLoading(false);
        }
      } else {
        const response = await api.post("/categories/", formData);

        const newCategory = response.data.data;
        setCategories((prev) => ({
          ...prev,
          categories:
            prev.categories.length >= 12
              ? [...prev.categories]
              : [...prev.categories, newCategory],
          has_next: prev.categories.length >= 12,
        }));

        if (categoryForm.categoryImage) {
          await handleImage(newCategory.id);
        } else {
          showSnackbar(
            `${categoryForm?.categoryName} category has been created successfully.`,
            {
              variant: "success",
              autoHideDuration: 2000,
            },
          );
          setLoading(false);
        }
      }

      handleClose();
    } catch (err) {
      if (import.meta.env.DEV) console.error("Image upload error:", err);
    }
  };

  return (
    <Dialog
      open={openCategoryDialog}
      onClose={() => setOpenCategoryDialog(false)}
    >
      <DialogTitle>
        {mode === "add" ? "Add New Category" : "Edit Category"}
      </DialogTitle>

      <DialogContent>
        <form
          id="subscription-form"
          onSubmit={handleCategory}
          className="space-y-4.5 mt-5"
        >
          <input
            type="text"
            value={categoryForm.categoryName}
            onChange={(e) =>
              setCategoryForm({
                ...categoryForm,
                categoryName: e.target.value,
              })
            }
            placeholder="Category Name"
            className="w-full pl-5 pr-4 py-2.5 bg-slate-100 rounded-xl"
          />

          <input
            type="text"
            value={categoryForm.description}
            onChange={(e) =>
              setCategoryForm({
                ...categoryForm,
                description: e.target.value,
              })
            }
            placeholder="Description"
            className="w-full pl-5 pr-4 py-2.5 bg-slate-100 rounded-xl"
          />

          <input
            type="file"
            onChange={(e) =>
              setCategoryForm({
                ...categoryForm,
                categoryImage: e.target.files[0],
              })
            }
            accept="image/*"
            className="w-full pl-5 pr-4 py-2.5 bg-slate-100 rounded-xl cursor-pointer"
          />
        </form>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>

        <Button disabled={loading} type="submit" form="subscription-form">
          {mode}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
