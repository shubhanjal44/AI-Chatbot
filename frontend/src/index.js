import React, { useMemo } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeModeProvider, useThemeMode } from "./ThemeContext";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { BrowserRouter } from "react-router-dom"; // <--- important!

const Root = () => {
  const { mode } = useThemeMode();

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: "#3f51b5" },
          secondary: { main: "#f50057" },
        },
      }),
    [mode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <ThemeModeProvider>
    <Root />
  </ThemeModeProvider>
);
