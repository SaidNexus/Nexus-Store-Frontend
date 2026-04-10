import { SnackbarProvider } from "notistack";
import { SnackbarProviderApp } from "./Snackbar/Snackbar";

import { AuthProvider } from "./Context/AuthContext";
import { ProductProvider } from "./Context/ProductContext";
import { CartProvider } from "./Context/CartContext";
import { OrderProvider } from "./Context/OrderContext";
import { UIProvider } from "./Context/UIContext";

export default function AppProviders({ children }) {
  return (
    <SnackbarProvider>
      <SnackbarProviderApp>
        <AuthProvider>
          <ProductProvider>
            <CartProvider>
              <OrderProvider>
                <UIProvider>
                  {children}
                </UIProvider>
              </OrderProvider>
            </CartProvider>
          </ProductProvider>
        </AuthProvider>
      </SnackbarProviderApp>
    </SnackbarProvider>
  );
}