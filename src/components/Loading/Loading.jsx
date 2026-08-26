import React from "react";
import {
  Backdrop,
  CircularProgress,
  Typography,
  Box,
  Skeleton,
  TableBody,
  TableRow,
  TableCell
} from "@mui/material";

export const Loading = ({ variant = "backdrop", rows = 5, cols = 6 }) => {
  if (variant === "backdrop") {
    return (
      <Backdrop
        sx={{
          color: "primary.main",
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: "rgba(15, 23, 42, 0.6)",
          backdropFilter: "blur(4px)"
        }}
        open={true}
      >
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <CircularProgress color="primary" size={60} thickness={4} />
          <Typography variant="h6" color="text.primary" sx={{ fontWeight: 500 }}>
            Syncing data, please wait...
          </Typography>
        </Box>
      </Backdrop>
    );
  }

  if (variant === "table") {
    return (
      <TableBody>
        {Array.from({ length: rows }).map((_, index) => (
          <TableRow key={index}>
            {Array.from({ length: cols }).map((_, colIndex) => (
              <TableCell key={colIndex}>
                <Skeleton animation="wave" height={30} width={colIndex === 0 ? 60 : "90%"} />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    );
  }

  if (variant === "form") {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3, p: 2 }}>
        <Skeleton animation="wave" variant="text" height={40} width="60%" />
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
          <Skeleton animation="wave" variant="rounded" height={56} />
          <Skeleton animation="wave" variant="rounded" height={56} />
          <Skeleton animation="wave" variant="rounded" height={56} />
          <Skeleton animation="wave" variant="rounded" height={56} />
          <Skeleton animation="wave" variant="rounded" height={56} />
          <Skeleton animation="wave" variant="rounded" height={56} />
        </Box>
        <Skeleton animation="wave" variant="rounded" height={42} width={120} sx={{ alignSelf: "flex-end" }} />
      </Box>
    );
  }

  return null;
};

export default Loading;
