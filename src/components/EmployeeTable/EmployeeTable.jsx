import React, { useState } from "react";
import {
  Table,
  TableContainer,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  IconButton,
  Tooltip,
  TablePagination,
  Box,
  Typography,
  Chip,
  Button
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonOffIcon from "@mui/icons-material/PersonOff";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedEmployee, deleteEmployee } from "../../store/employeeSlice";
import DeleteDialog from "../DeleteDialog/DeleteDialog";
import Loading from "../Loading/Loading";

export const EmployeeTable = () => {
  const dispatch = useDispatch();
  const { employees, searchQuery, loading } = useSelector((state) => state.employees);

  // Pagination states
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Delete Confirmation dialog states
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [targetEmployee, setTargetEmployee] = useState(null);

  // Filter employees based on search query (checks both ID and Name)
  const filteredEmployees = employees.filter((emp) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      emp.id.toLowerCase().includes(query) ||
      emp.name.toLowerCase().includes(query)
    );
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleEditClick = (employee) => {
    dispatch(setSelectedEmployee(employee));
    // Scroll smoothly to form
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteClick = (employee) => {
    setTargetEmployee(employee);
    setDeleteOpen(true);
  };

  const handleConfirmDelete = () => {
    if (targetEmployee) {
      dispatch(deleteEmployee(targetEmployee.id));
    }
    setDeleteOpen(false);
    setTargetEmployee(null);
  };

  const handleCancelDelete = () => {
    setDeleteOpen(false);
    setTargetEmployee(null);
  };

  // Slice list for pagination
  const paginatedEmployees = filteredEmployees.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={{ width: "100%" }}>
      <TableContainer
        component={Paper}
        variant="outlined"
        sx={{
          borderRadius: 3,
          overflow: "hidden",
          backgroundColor: "background.paper"
        }}
      >
        <Table sx={{ minWidth: 650 }} aria-label="employee list table">
          <TableHead
            sx={{
              backgroundColor: "action.hover",
              borderBottom: "1px solid",
              borderColor: "divider"
            }}
          >
            <TableRow>
              <TableCell sx={{ fontWeight: 600, color: "primary.main" }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 600, color: "text.primary" }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 600, color: "text.primary" }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 600, color: "text.primary" }}>Mobile</TableCell>
              <TableCell sx={{ fontWeight: 600, color: "text.primary" }}>Location</TableCell>
              <TableCell align="center" sx={{ fontWeight: 600, color: "text.primary" }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          {loading ? (
            <Loading variant="table" rows={rowsPerPage} cols={6} />
          ) : paginatedEmployees.length > 0 ? (
            <TableBody>
              {paginatedEmployees.map((emp) => (
                <TableRow
                  key={emp.id}
                  hover
                  sx={{
                    transition: "background-color 0.2s ease",
                    "&:last-child td, &:last-child th": { border: 0 },
                    borderBottom: "1px solid rgba(255, 255, 255, 0.05)"
                  }}
                >
                  <TableCell component="th" scope="row">
                    <Chip
                      label={emp.id}
                      color="primary"
                      variant="outlined"
                      size="small"
                      sx={{
                        fontWeight: 600,
                        borderRadius: "6px",
                        backgroundColor: "rgba(99, 102, 241, 0.08)"
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ fontWeight: 500, color: "text.primary" }}>
                    {emp.name}
                  </TableCell>
                  <TableCell sx={{ color: "text.secondary" }}>{emp.email}</TableCell>
                  <TableCell sx={{ color: "text.secondary" }}>{emp.mobile}</TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                      <Typography variant="body2" sx={{ color: "text.primary" }}>
                        {emp.district}, {emp.state}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "text.secondary" }}>
                        {emp.country}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: "flex", justifyContent: "center", gap: 1 }}>
                      <Tooltip title="Edit Employee">
                        <IconButton
                          color="secondary"
                          onClick={() => handleEditClick(emp)}
                          size="small"
                          sx={{
                            backgroundColor: "rgba(139, 92, 246, 0.08)",
                            "&:hover": { backgroundColor: "rgba(139, 92, 246, 0.2)" }
                          }}
                        >
                          <EditIcon size="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete Employee">
                        <IconButton
                          color="error"
                          onClick={() => handleDeleteClick(emp)}
                          size="small"
                          sx={{
                            backgroundColor: "rgba(239, 68, 68, 0.08)",
                            "&:hover": { backgroundColor: "rgba(239, 68, 68, 0.2)" }
                          }}
                        >
                          <DeleteIcon size="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          ) : (
            <TableBody>
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      py: 8,
                      gap: 2
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 60,
                        height: 60,
                        borderRadius: "50%",
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        color: "text.secondary"
                      }}
                    >
                      <PersonOffIcon sx={{ fontSize: 36 }} />
                    </Box>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: "text.primary" }}>
                        No Employees Found
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        {searchQuery
                          ? `No records match search term "${searchQuery}"`
                          : "Start registering new employees to populate the database."}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
              </TableRow>
            </TableBody>
          )}
        </Table>

        {filteredEmployees.length > 0 && (
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredEmployees.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            sx={{
              borderTop: "1px solid",
              borderColor: "divider",
              color: "text.secondary"
            }}
          />
        )}
      </TableContainer>

      {/* Delete confirmation dialog */}
      <DeleteDialog
        open={deleteOpen}
        employeeName={targetEmployee ? targetEmployee.name : ""}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </Box>
  );
};

export default EmployeeTable;
