import { createContext, useState, useEffect, useContext } from "react";
import api from "../Api/api";
import { useAppSnackbar } from "../Snackbar/Snackbar";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const { showSnackbar } = useAppSnackbar();
  const [isLoadingCart, setIsLoadingCart] = useState(null);
  const [fetchCart, setFetchCart] = useState(true);
  const [cart, setCart] = useState({ items: [] });
  const { token } = useContext(AuthContext);

  useEffect(() => {
    setFetchCart(true);
    setIsLoadingCart(true);
    if (token) {
      const loadCart = async () => {
        try {
          const res = await api.get("/cart/");
          setCart(res.data);
          setIsLoadingCart(false);
          setFetchCart(false);
        } catch (err) {
          console.error("Failed to fetch cart", err);
        }
      };
      loadCart();
    } else {
      setCart(JSON.parse(localStorage.getItem("cart")));
      setFetchCart(false);
      setIsLoadingCart(false);
    }
  }, [token]);

  const handleAddCart = async (item) => {
    setIsLoadingCart(item?.product_name || item?.name);
    if (token) {
      try {
        const res = await api.post("/cart/items", {
          product_id: item?.product_id || item?.id,
          quantity: 1,
        });
        setCart(res.data.cart);
        showSnackbar(`${item.name} Added to Cart`, { variant: "success" });
      } catch (err) {
        console.error("Failed to add to cart", err);
      } finally {
        setIsLoadingCart(null);
      }
    } else {
      const items = cart?.items || [];

      const existingItem = items.find((p) => p.id === item.id);

      let updatedCart;

      if (existingItem) {
        updatedCart = {
          items: items.map((p) =>
            p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p,
          ),
        };
      } else {
        updatedCart = {
          items: [...items, { ...item, quantity: 1 }],
        };
      }

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      showSnackbar(`${item.name} Added to Cart`, { variant: "success" });
      setCart(updatedCart);
      setIsLoadingCart(null);
    }
  };

  const handleDelete = async (item) => {
    setIsLoadingCart(item?.product_name || item?.name);
    if (token) {
      try {
        await api.delete(`/cart/items/${item?.id || item?.product_id}`);
        setCart((prev) => ({
          ...prev,
          items: prev?.items?.filter((c) => c?.id !== item?.id),
        }));
        showSnackbar(`${item.product_name} removed`, {
          variant: "success",
        });
      } catch (err) {
        showSnackbar(err?.response?.message, { variant: "error" });
      } finally {
        setIsLoadingCart(null);
      }
    } else {
      const updatedCart = {
        ...cart,
        items: cart?.items?.filter((c) => c?.id !== item?.id),
      };

      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));

      showSnackbar(`${item.product_name} removed`, {
        variant: "success",
      });

      setIsLoadingCart(null);
    }
  };

  const upDateQtn = async (item) => {
    setIsLoadingCart(item?.product_name);
    if (token) {
      try {
        await api.put(`/cart/items/${item.id}`, {
          quantity: item.quantity - 1,
        });
        setCart((prev) => ({
          ...prev,
          items: prev?.items?.map((c) => {
            if (c.id === item.id) {
              return { ...c, quantity: c.quantity - 1 };
            } else {
              return c;
            }
          }),
        }));
      } catch (err) {
        showSnackbar("Failed to update quantity", { variant: "error" });
      } finally {
        setIsLoadingCart(null);
      }
    } else {
      const updatedItem = {
        ...cart,
        items: cart?.items?.map((cartItem) => {
          if (cartItem.id === item.id) {
            return { ...cartItem, quantity: item.quantity - 1 };
          } else {
            return cartItem;
          }
        }),
      };
      localStorage.setItem("cart", JSON.stringify(updatedItem));
      setCart(updatedItem);
      setIsLoadingCart(null);
    }
  };

  useEffect(() => {
    const syncCart = async () => {
      try {
        const storedCart = JSON.parse(localStorage.getItem("cart")) || {};
        const localCart = storedCart.items || [];

        if (!token || localCart.length === 0) return;

        const formattedCart = localCart.map((item) => ({
          product_id: item.id,
          quantity: item.quantity,
        }));

        await api.post("/cart/merge", {
          items: formattedCart,
        });

        localStorage.removeItem("cart");

        const res = await api.get("/cart/");
        setCart(res.data);
      } catch (err) {
        console.error("Merge failed ❌", err?.response || err);
      }
    };

    syncCart();
  }, [token]);

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        handleAddCart,
        isLoadingCart,
        setIsLoadingCart,
        handleDelete,
        upDateQtn,
        setFetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
