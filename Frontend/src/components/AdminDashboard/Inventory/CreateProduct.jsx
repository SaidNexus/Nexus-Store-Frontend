import { DollarSign, Trash2 } from "lucide-react";
import useCreateProduct from "./hooks/useCreaterProduct";
import api from "../../Api/api";
import { v4 as uuid } from "uuid";
import { useEffect } from "react";

export default function CreateProduct() {
  const {
    product,
    setProduct,
    createProduct,
    mainImage,
    setMainImage,
    galleryImages,
    dragging,
    setDragging,
    draggingGallery,
    setDraggingGallery,
    id,
    categories,
    fileInputRef,
    setGalleryImages,
    handleImage,
    setLoading,
    loading,
  } = useCreateProduct();

  const buildFormData = () => {
    const formData = new FormData();
    formData.append("name", product.productName);
    formData.append("category_id", product.category_id);
    formData.append("price", product.price);
    formData.append("description", product.description);
    formData.append("brand", product?.brand);
    formData.append("sku", uuid().slice(0, 8));
    const realPrice = Number(product.price) - Number(product.discount_price);
    formData.append("discount_price", realPrice);
    formData.append("stock_quantity", product.stock);

    return formData;
  };

  useEffect(() => {
    const getProduct = async () => {
      const response = await api.get(`/products/${id}`);

      const data = response.data.data;
      setProduct({
        productName: data.name,
        category_id: data.category_id,
        description: data.description,
        price: data.price,
        brand: data.brand,
        discount_price: Number(data.price - data.discount_price),
        stock: data.stock_quantity,
      });
      setMainImage(data.image_url);
      setGalleryImages(
        typeof data.images === "string"
          ? data.images.split(",").map((img) => img.trim())
          : Array.isArray(data.images)
            ? data.images
            : [],
      );
    };

    if (id) getProduct();
  }, [id]);

  const updateProduct = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const formData = buildFormData();
      await api.put(`/products/${id}`, formData);
      if (mainImage !== null || galleryImages.length >= 0) {
        await handleImage(id);
      }
    } catch (err) {
      if (import.meta.env.DEV) console.error("Fetch categories error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full my-24">
      <div className="space-y-2.5 px-12">
        <h1 className="text-3xl font-semibold">
          {id ? "Update" : "Add New"} Product
        </h1>
        <p className="text-slate-700">Enter product details and media</p>
      </div>
      <form
        onSubmit={id ? updateProduct : createProduct}
        className="grid xl:grid-cols-2  grid-cols-1  gap-9.5 mt-12 bg-white shadow p-12 rounded-xl"
      >
        <div className="sm:space-y-12 space-y-8">
          <div className="flex lg:gap-12 space-y-5 flex-col lg:flex-row ">
            <div className="space-y-2.5">
              <label className="block  text-base font-medium">
                Product Name<span className="text-red-600 ml-0.5">*</span>
              </label>
              <input
                required
                value={product.productName}
                onChange={(e) => {
                  setProduct({ ...product, productName: e.target.value });
                }}
                placeholder="(required)"
                className="border rounded py-2 pl-3.5 pr-5 border-slate-500 outline-transparent
              focus:ring-2 focus:ring-blue-500 transition-all focus:border-transparent "
                type="text"
              />
            </div>
            <div className="space-y-2.5">
              <label className="block text-base font-medium">
                Category<span className="text-red-600 ml-0.5">*</span>
              </label>
              <select
                value={product.category_id}
                onChange={(e) => {
                  setProduct({ ...product, category_id: e.target.value });
                }}
                className="border rounded py-2 pl-3.5 pr-15  border-slate-500 outline-transparent
                focus:ring-2 focus:ring-blue-500 transition-all focus:border-transparent"
                name=""
              >
                <option value="">Select a category</option>
                {categories?.categories?.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-base font-medium">Description</label>

            <textarea
              value={product.description}
              onChange={(e) => {
                setProduct({ ...product, description: e.target.value });
              }}
              placeholder="Write a detailed product description..."
              className="
              w-[90%] min-h-[140px] resize-none rounded-xl border border-slate-400 bg-slate-50 px-4 py-3
              text-base text-slate-800 placeholder-slate-400 focus:outline-none
              focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all
              "
            />
          </div>

          <div className="flex gap-5 sm:flex-row flex-col">
            <div className="relative">
              <p className="text-base font-medium">
                Price <span className="text-red-500">*</span>
              </p>

              <input
                value={product.price}
                onChange={(e) => {
                  setProduct({ ...product, price: e.target.value });
                }}
                type="number"
                placeholder="Price"
                className="w-full border rounded py-2 pl-12 pr-5 border-slate-500 outline-transparent focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none"
              />

              <DollarSign className=" w-5 h-5 absolute left-4 top-1/2 translate-y-0.5 text-slate-500 pointer-events-none" />
            </div>

            <div>
              <p className="text-base font-medium">Discount Price</p>
              <input
                value={product.discount_price}
                onChange={(e) => {
                  setProduct({ ...product, discount_price: e.target.value });
                }}
                type="number"
                placeholder="Discount"
                className="w-full border rounded py-2 pl-3.5 pr-5 border-slate-500 outline-transparent focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none"
              />
            </div>
            <div>
              <p className="text-base font-medium">Stock</p>
              <input
                value={product.stock}
                onChange={(e) => {
                  setProduct({ ...product, stock: e.target.value });
                }}
                type="number"
                placeholder="Stock"
                className="sm:w-20 w-full border rounded py-2 pl-3.5 pr-5 border-slate-500 outline-transparent focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none"
              />
            </div>
          </div>
          <div>
            <p className="text-base font-medium">Brand</p>
            <input
              value={product.brand}
              onChange={(e) => {
                setProduct({ ...product, brand: e.target.value });
              }}
              type="text"
              placeholder="Brand"
              className="sm:max-w-xs w-full border rounded py-2 pl-3.5 border-slate-500 outline-transparent focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none"
            />
          </div>
        </div>

        <div>
          <div
            className={`relative flex flex-col items-center justify-center h-48 w-full rounded-xl border-2 border-dashed
            ${dragging ? "border-blue-500 bg-blue-50" : "border-slate-300"} ${mainImage ? "border-transparent" : ""} cursor-pointer transition`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);

              const file = e.dataTransfer.files[0];

              setMainImage(file);
            }}
          >
            <input
              onChange={(e) => setMainImage(e.target.files[0])}
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="absolute inset-0 opacity-0 cursor-pointer"
            />

            {!mainImage ? (
              <>
                <p className="font-medium">Main Image</p>
                <p className="text-sm text-slate-500">
                  Drag & drop or click to upload
                </p>
                <p className="text-xs text-slate-400 mt-1">JPG, PNG, GIF</p>
              </>
            ) : (
              <div className="absolute inset-0 group">
                {/* image */}
                {mainImage && (
                  <img
                    className="w-full h-full object-contain rounded-xl"
                    src={
                      typeof mainImage === "string"
                        ? mainImage
                        : URL.createObjectURL(mainImage)
                    }
                  />
                )}

                {/* overlay */}
                <div
                  onClick={() => {
                    setMainImage(null);
                    fileInputRef.current.value = "";
                  }}
                  className="absolute inset-0 bg-slate-800/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl"
                >
                  <Trash2 className="text-white" />
                </div>
              </div>
            )}
          </div>
          <div className="space-y-3 lg:mt-10 mt-8.5">
            {/* Title */}
            <div>
              <p className="font-medium">Gallery Images</p>
              <p className="text-sm text-slate-500">
                Drag & drop to upload multiple
              </p>
            </div>

            {/* Drop zone */}
            <div
              className={`border-2 border-dashed rounded-xl p-4 transition ${draggingGallery ? "border-blue-500 bg-blue-50" : "border-slate-300"}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDraggingGallery(true);
              }}
              onDragLeave={() => setDraggingGallery(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDraggingGallery(false);

                const files = Array.from(e.dataTransfer.files);

                if (galleryImages.length + files.length > 5) {
                  alert("Max 5 images allowed");
                  return;
                }

                setGalleryImages((prev) => [...prev, ...files]);
              }}
            >
              {/* hidden input */}
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  const files = Array.from(e.target.files);

                  if (galleryImages.length + files.length > 5) {
                    alert("Max 5 images allowed");
                    return;
                  }

                  setGalleryImages((prev) => [...prev, ...files]);
                }}
                className="hidden"
                id="gallery-upload"
              />

              {/* Click area */}
              <label htmlFor="gallery-upload" className="cursor-pointer block">
                {/* Thumbnails */}
                {galleryImages.length > 0 ? (
                  <div className="flex flex-wrap gap-4">
                    {galleryImages.map((img, index) => (
                      <div
                        key={index}
                        className="relative group w-24 h-24 rounded-lg overflow-hidden bg-slate-100"
                      >
                        <img
                          className="w-full h-full object-cover"
                          src={
                            typeof img === "string"
                              ? img
                              : URL.createObjectURL(img)
                          }
                        />
                        {/* overlay */}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              setGalleryImages((prev) =>
                                prev.filter((_, i) => i !== index),
                              );
                            }}
                            className="w-8 h-8 flex items-center justify-center rounded-full bg-white
                             text-red-600 hover:cursor-pointer hover:bg-red-600 hover:text-white transition"
                          >
                            <Trash2 />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center text-slate-400 py-8">
                    Click or drag images here
                  </div>
                )}
              </label>
            </div>
            <div className="flex justify-end">
              <button
                disabled={loading}
                type="submit"
                className={`${loading ? "bg-gray-600" : "bg-gradient-to-r from-blue-400 to-purple-600 hover:cursor-pointer hover:shadow-xl"} mt-4.5 py-2.5 px-9 rounded-xl text-white text-base font-medium  transition-all`}
              >
                {id ? "update" : "save"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
