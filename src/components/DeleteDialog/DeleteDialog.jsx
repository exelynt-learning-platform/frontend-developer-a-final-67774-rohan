import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Box,
  Typography
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export const DeleteDialog = ({ open, employeeName, onConfirm, onCancel }) => {
  return (
    <Dialog
      open={open}
      onClose={onCancel}
    >
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 40,
            height: 40,
            borderRadius: "50%",
            backgroundColor: "error.light",
            color: "error.main"
          }}
        >
          <DeleteIcon />
        </Box>
        <Typography variant="h6" component="span" sx={{ fontWeight: 600 }}>
          Confirm Delete
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ mt: 1 }}>
        <DialogContentText id="alert-dialog-description">
          Are you sure you want to permanently delete employee{" "}
          <Typography component="span" sx={{ fontWeight: 700, color: "text.primary" }}>
            {employeeName}
          </Typography>
          ? This action cannot be undone and will remove all associated records.
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
        <Button
          onClick={onCancel}
          variant="outlined"
          color="inherit"
          sx={{
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 600,
            px: 2.5
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color="error"
          sx={{
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 600,
            px: 2.5,
            "&:hover": {
              boxShadow: "0 4px 12px rgba(239, 68, 68, 0.3)"
            }
          }}
          autoFocus
        >
          Delete Employee
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteDialog;
