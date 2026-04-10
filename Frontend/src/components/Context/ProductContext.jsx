import { createContext, useState, useEffect } from "react";
import api from "../Api/api";

export const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoriesWithProducts, setCategoriesWithProducts] = useState([]);
  const [search, setSearch] = useState(null);
  const [page, setPage] = useState(1);
  const [newProducts, setNewProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoryNameLoading, setCategoryNameLoading] = useState(true);
  const [shopByCategoriesLoading, setShopByCategoriesLoading] = useState(true);
  const [productView, setProductView] = useState("");
  const [bestDealsProducts, setbestDealsProducts] = useState([]);

  useEffect(() => {
    const getBestDeals = async () => {
      try {
        const response = await api.get("/products/best-deals");
        setbestDealsProducts(response.data.data.products);
      } catch (err) {
        if (import.meta.env.DEV) console.error("Best deals page error:", err);
      }
    };
    getBestDeals();
  }, []);

  useEffect(() => {
    if (products.length > 0) return;
    setProductsLoading(true);
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products/", {
          params: { page: page, page_size: 8 },
        });
        setProducts(res.data.data);
        setProductsLoading(false);
      } catch (err) {
        console.error("Products error:", err);
      }
    };
    fetchProducts();
  }, [page]);

  useEffect(() => {
    if (categories.length > 0) return;

    const fetchCategories = async () => {
      try {
        const res = await api.get("/categories/", {
          params: { page: 1, page_size: 12 },
        });
        setCategories(res.data.data);
        setCategoriesLoading(false);
      } catch (err) {
        console.error("Categories error:", err);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    if (categories.length === 0 || categoriesWithProducts.length > 0) return;
    setShopByCategoriesLoading(true);
    const fetchCategoriesWithProducts = async () => {
      try {
        const results = await Promise.all(
          categories?.categories?.map(async (category) => {
            const res = await api.get(`/categories/${category.id}/products`, {
              params: {
                page: 1,
                page_size: 30,
              },
            });
            return {
              ...category,
              products: res.data,
            };
          }),
        );
        setShopByCategoriesLoading(false);
        setCategoriesWithProducts(results);
      } catch (err) {
        console.error("Categories with products error:", err);
      }
    };

    fetchCategoriesWithProducts();
  }, [categories]);

  useEffect(() => {
    if (newProducts.length > 0) return;
    const getNewProduct = async () => {
      try {
        const response = await api.get("/products/new-arrivals", {
          params: {
            page: 1,
            page_size: 20,
          },
        });
        setNewProducts(response.data.data.products);
      } catch (err) {
        if (import.meta.env.DEV) console.error("NewArrivals fetch error:", err);
      }
    };
    getNewProduct();
  }, []);

  const isLoading = products.length === 0;

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        setCategories,
        categoriesWithProducts,
        productView,
        setProductView,
        isLoading,
        setSearch,
        setPage,
        search,
        newProducts,
        bestDealsProducts,
        setProductsLoading,
        productsLoading,
        setProducts,
        shopByCategoriesLoading,
        categoriesLoading,
        categoryNameLoading,
        setCategoryNameLoading,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}
