import React from "react";
import { Box, IconButton, Button } from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import LogoutIcon from "@mui/icons-material/Logout";
import { useThemeMode } from "../ThemeContext";
import { useLocation, useNavigate } from "react-router-dom";

const Layout = ({ children }) => {
  const { mode, switchTheme } = useThemeMode();
  const location = useLocation();
  const navigate = useNavigate();

  const showLogout =
    !["/login", "/register"].includes(location.pathname) &&
    !!localStorage.getItem("token");

  return (
    <Box
      minHeight="100vh"
      sx={{
        background:
          mode === "light"
            ? "linear-gradient(120deg, #e0eafc 0%, #cfdef3 100%)"
            : "#121212",
        p: { xs: 1, sm: 2 },
        position: "relative",
      }}
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
    >
      {/* Top-right controls */}
      <Box
        sx={{
          position: "fixed",
          top: 16,
          right: 16,
          display: "flex",
          gap: 1,
          zIndex: 1000,
          alignItems: "center",
        }}
      >
        <IconButton
          onClick={switchTheme}
          color="inherit"
          size="large"
          aria-label="toggle theme"
        >
          {mode === "light" ? <Brightness4Icon /> : <Brightness7Icon />}
        </IconButton>
        {showLogout && (
          <Button
            variant="outlined"
            color="secondary"
            startIcon={<LogoutIcon />}
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
            }}
          >
            Logout
          </Button>
        )}
      </Box>
      {children}
    </Box>
  );
};

export default Layout;
