import { createContext, useState } from "react";

export const UIContext = createContext();

export function UIProvider({ children }) {
  const [productMode, setProductMode] = useState("");
  const [productUpdateDetails, setProductUpdateDetails] = useState([]);

  const LoadingDots = () => {
    return (
      <span
        className="text-white rounded-lg py-5 font-semibold
                  transition w-full bg-blue-500 flex items-center justify-center gap-2.5"
      >
        <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></span>
        <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></span>
        <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce"></span>
      </span>
    );
  };

  return (
    <UIContext.Provider
      value={{
        productMode,
        setProductMode,
        productUpdateDetails,
        setProductUpdateDetails,
        LoadingDots,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}
