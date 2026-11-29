import { createContext, useContext } from "react";

export const PopupContext = createContext({
  popupList: [],
  setPopupList: () => {},
});

export function usePopupContext() {
  const context = useContext(PopupContext);
  if (!context) {
    throw new Error(
      "usePopupContext must be used within an PopupContextProvider",
    );
  }
  return context;
}
