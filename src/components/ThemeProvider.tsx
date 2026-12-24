"use client";

import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { muiThemes } from "@/theme/theme";
import { useThemeName } from "@/theme/useThemeName";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const themeName = useThemeName();

  return (
    <MuiThemeProvider theme={muiThemes[themeName]}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}
