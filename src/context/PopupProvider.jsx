"use client";

import React, { useState } from "react";
import { PopupContext } from "@/context/PopupContext";

export default function PopupProvider({ children }) {
  const [popupList, setPopupList] = useState([]);

  return (
    <PopupContext.Provider
      value={{
        popupList,
        setPopupList,
      }}
    >
      {children}
    </PopupContext.Provider>
  );
}
