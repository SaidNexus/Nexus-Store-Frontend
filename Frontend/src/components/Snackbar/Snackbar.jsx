import { createContext, useContext } from "react";
import { useSnackbar } from "notistack";

const SnackbarContext = createContext(null);

export function SnackbarProviderApp({ children }) {
  const { enqueueSnackbar } = useSnackbar();

  const showSnackbar = (message, options = {}) => {
    enqueueSnackbar(message, options);
  };

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
    </SnackbarContext.Provider>
  );
}

export function useAppSnackbar() {
  return useContext(SnackbarContext);
}
