import React from "react";
import { Alert, AlertTitle, Button, Box } from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";

export const ErrorMessage = ({ message, onRetry, sx = {} }) => {
  if (!message) return null;

  return (
    <Box sx={{ my: 2, width: "100%", ...sx }}>
      <Alert
        severity="error"
        variant="filled"
        sx={{
          borderRadius: 2,
          boxShadow: "0 4px 20px 0 rgba(239, 68, 68, 0.15)",
          alignItems: "center"
        }}
        action={
          onRetry ? (
            <Button
              color="inherit"
              size="small"
              onClick={onRetry}
              startIcon={<RefreshIcon />}
              sx={{
                fontWeight: 600,
                textTransform: "none",
                borderColor: "rgba(255,255,255,0.5)",
                border: "1px solid",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.1)"
                }
              }}
            >
              Retry
            </Button>
          ) : null
        }
      >
        <AlertTitle sx={{ fontWeight: 700, mb: 0.5 }}>Error Encountered</AlertTitle>
        {message}
      </Alert>
    </Box>
  );
};

export default ErrorMessage;
