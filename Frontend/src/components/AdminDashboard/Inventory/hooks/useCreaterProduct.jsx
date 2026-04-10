import { useState, useContext, useRef } from "react";
import api from "../../../Api/api";
import { v4 as uuid } from "uuid";
import { ProductContext } from "../../../Context/ProductContext";
import { useNavigate, useParams } from "react-router";

export default function useCreateProduct() {
  const fileInputRef = useRef(null);
  const { id } = useParams();
  const { setProducts, categories } = useContext(ProductContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [mainImage, setMainImage] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);
  const [draggingGallery, setDraggingGallery] = useState(false);
  const [product, setProduct] = useState({
    productName: "",
    category_id: "",
    description: "",
    price: "",
    discount_price: "",
    stock: "",
    brand: "",
  });

  const hnadleClose = () => {
    setProduct({
      productName: "",
      category_id: "",
      description: "",
      price: "",
      discount_price: "",
      stock: "",
      brand: "",
    });
    setGalleryImages([]);
    setMainImage(null);
    navigate("/admin/products");
    setLoading(false);
  };

  const handleImage = async (id) => {
    if (typeof mainImage !== "string") {
      try {
        const formData = new FormData();
        formData.append("file", mainImage);

        const response = await api.post(
          `/upload/product/${id}/image`,
          formData,
        );

        setProducts((prev) => ({
          ...prev,
          products: prev.products.map((p) =>
            p.id === id
              ? { ...p, image_url: response?.data?.data?.image_url }
              : p,
          ),
        }));
      } catch (err) {
        if (import.meta.env.DEV) console.error("Main image upload error:", err);
      }
    }

    if (galleryImages.length > 0) {
      try {
        const formData = new FormData();
        const existingImages = galleryImages.filter(
          (img) => typeof img === "string",
        );

        formData.append("existing_images", JSON.stringify(existingImages));
        galleryImages.forEach((file) => {
          if (typeof file !== "string") {
            formData.append("files", file);
          }
        });

        await api.put(`/upload/product/${id}/images`, formData);
      } catch (err) {
        if (import.meta.env.DEV) console.error("Gallery images upload error:", err);
      }
    }
    hnadleClose();
  };
  const createProduct = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("name", product.productName);
      formData.append("category_id", product.category_id);
      formData.append("price", product.price);
      formData.append("description", product?.description);
      formData.append("sku", uuid().slice(0, 8));
      formData.append("brand", product?.description);
      formData.append(
        "discount_price",
        Number(product.price - product.discount_price),
      );
      formData.append("stock_quantity", product?.stock);

      const response = await api.post("/products/", formData);
      const pro = response?.data?.data;
      setProducts((prev) => ({
        ...prev,
        products:
          prev.products.length >= 8
            ? [...prev.products]
            : [...prev.products, pro],
        total: prev.total + 1,
        has_next: prev.products.length >= 8,
      }));
      if (mainImage || galleryImages.length > 0) {
        handleImage(response?.data?.data?.id);
      } else {
        hnadleClose();
      }
    } catch (err) {
      if (import.meta.env.DEV) console.error("Product creation error:", err);
    }
  };

  return {
    product,
    setProduct,
    createProduct,
    galleryImages,
    mainImage,
    setMainImage,
    dragging,
    setDragging,
    draggingGallery,
    setDraggingGallery,
    id,
    categories,
    fileInputRef,
    setGalleryImages,
    handleImage,
    loading,
    setLoading,
  };
}
