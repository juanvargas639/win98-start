// src/contexts/UIContext.jsx
import React, { createContext, useContext, useState } from "react";

const UIContext = createContext();

export const UIProvider = ({ children }) => {
  const [isStartMenuOpen, setStartMenuOpen] = useState(false);

  return (
    <UIContext.Provider value={{ isStartMenuOpen, setStartMenuOpen }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => useContext(UIContext);
