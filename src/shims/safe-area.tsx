import React, { createContext, useContext } from 'react';

export interface EdgeInsets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

const DEFAULT_INSETS: EdgeInsets = { top: 0, right: 0, bottom: 0, left: 0 };

const SafeAreaContext = createContext<EdgeInsets>(DEFAULT_INSETS);

export const SafeAreaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <SafeAreaContext.Provider value={DEFAULT_INSETS}>{children}</SafeAreaContext.Provider>;
};

export function useSafeAreaInsets(): EdgeInsets {
  return useContext(SafeAreaContext);
}
