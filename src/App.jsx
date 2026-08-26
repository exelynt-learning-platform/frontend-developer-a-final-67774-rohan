import React, { useState, useMemo } from "react";
import { Provider } from "react-redux";
import { store } from "./store/store";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Container,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Tooltip
} from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import BadgeIcon from "@mui/icons-material/Badge";
import EmployeeManagement from "./pages/EmployeeManagement/EmployeeManagement";

export const App = () => {
  const [mode, setMode] = useState("dark");

  const toggleThemeMode = () => {
    setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: "#3f51b5",
          },
          secondary: {
            main: "#f50057",
          },
          background: {
            default: mode === "dark" ? "#121212" : "#f5f5f5",
            paper: mode === "dark" ? "#1e1e1e" : "#ffffff",
          },
        },
        typography: {
          fontFamily: "'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif",
          button: {
            textTransform: "none",
            fontWeight: 600
          }
        },
        shape: {
          borderRadius: 8
        }
      }),
    [mode]
  );

  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        
        <AppBar position="static" color="default" elevation={1}>
          <Container maxWidth="xl">
            <Toolbar disableGutters sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <BadgeIcon color="primary" />
                <Typography
                  variant="h6"
                  noWrap
                  component="div"
                  sx={{
                    fontWeight: 700,
                    color: "text.primary"
                  }}
                >
                  Employee Registry Portal
                </Typography>
              </Box>

              <Tooltip title={mode === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}>
                <IconButton onClick={toggleThemeMode} color="inherit">
                  {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
                </IconButton>
              </Tooltip>
            </Toolbar>
          </Container>
        </AppBar>

        <Container maxWidth="xl" sx={{ mt: 4, pb: 6 }}>
          <EmployeeManagement />
        </Container>
      </ThemeProvider>
    </Provider>
  );
};

export default App;
