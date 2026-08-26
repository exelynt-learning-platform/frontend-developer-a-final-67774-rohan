import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Grid, Box, Typography, FormControlLabel, Switch, Paper } from "@mui/material";
import BugReportIcon from "@mui/icons-material/BugReport";

import { fetchEmployees, clearError } from "../../store/employeeSlice";
import { fetchCountries } from "../../store/countrySlice";
import { api } from "../../services/api";

import EmployeeTable from "../../components/EmployeeTable/EmployeeTable";
import EmployeeForm from "../../components/EmployeeForm/EmployeeForm";
import SearchEmployee from "../../components/SearchEmployee/SearchEmployee";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";

export const EmployeeManagement = () => {
  const dispatch = useDispatch();
  const { error: employeeError } = useSelector((state) => state.employees);
  const { error: countryError } = useSelector((state) => state.countries);

  const [simulateError, setSimulateError] = useState(api.isErrorSimulationActive());

  const loadData = () => {
    dispatch(clearError());
    dispatch(fetchEmployees());
    dispatch(fetchCountries());
  };

  useEffect(() => {
    loadData();
  }, [dispatch]);

  const handleToggleError = (e) => {
    const isChecked = e.target.checked;
    api.toggleErrorSimulation(isChecked);
    setSimulateError(isChecked);
    loadData();
  };

  const activeError = employeeError || countryError;

  return (
    <Box sx={{ py: 4 }}>
      <Box 
        sx={{ 
          mb: 4, 
          display: "flex", 
          flexDirection: { xs: "column", sm: "row" }, 
          justifyContent: "space-between", 
          alignItems: { xs: "flex-start", sm: "center" }, 
          gap: 2 
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: "text.primary" }}>
            Employee Registry
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
            Create, update, search, and manage employee records.
          </Typography>
        </Box>

        <Paper
          variant="outlined"
          sx={{
            px: 2,
            py: 0.75,
            borderRadius: 2,
            display: "flex",
            alignItems: "center"
          }}
        >
          <FormControlLabel
            control={
              <Switch
                checked={simulateError}
                onChange={handleToggleError}
                color="error"
                size="small"
              />
            }
            label={
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <BugReportIcon color={simulateError ? "error" : "action"} size="small" />
                <Typography variant="body2" sx={{ fontWeight: 600, color: simulateError ? "error.main" : "text.secondary" }}>
                  Simulate API Error
                </Typography>
              </Box>
            }
          />
        </Paper>
      </Box>

      <ErrorMessage message={activeError} onRetry={loadData} />

      <Grid container spacing={4}>
        <Grid item xs={12} lg={4}>
          <EmployeeForm />
        </Grid>
        <Grid item xs={12} lg={8} sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <SearchEmployee />
          <EmployeeTable />
        </Grid>
      </Grid>
    </Box>
  );
};

export default EmployeeManagement;
