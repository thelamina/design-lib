import { createContext, useContext } from "react";

import { Theme } from "../theme";

export const ThemeContext = createContext<Theme>({} as Theme);

export function ThemeProvider({
  children,
  theme,
}: {
  children: React.ReactNode;
  theme: Theme;
}) {
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

ThemeProvider.displayName = "ThemeProvider";
ThemeContext.displayName = "ThemeContext";
useTheme.displayName = "useTheme";
