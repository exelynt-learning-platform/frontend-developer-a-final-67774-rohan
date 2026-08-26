import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Button,
  Typography,
  Grid,
  CircularProgress
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { addEmployee, updateEmployee, clearSelectedEmployee } from "../../store/employeeSlice";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import EditIcon from "@mui/icons-material/Edit";

const initialFormState = {
  name: "",
  email: "",
  mobile: "",
  country: "",
  state: "",
  district: ""
};

export const EmployeeForm = () => {
  const dispatch = useDispatch();
  const selectedEmployee = useSelector((state) => state.employees.selectedEmployee);
  const countries = useSelector((state) => state.countries.countries);
  const loading = useSelector((state) => state.employees.loading);

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (selectedEmployee) {
      setFormData({
        name: selectedEmployee.name || "",
        email: selectedEmployee.email || "",
        mobile: selectedEmployee.mobile || "",
        country: selectedEmployee.country || "",
        state: selectedEmployee.state || "",
        district: selectedEmployee.district || ""
      });
      setErrors({});
    } else {
      setFormData(initialFormState);
      setErrors({});
    }
  }, [selectedEmployee]);

  const selectedCountryObj = countries.find((c) => c.name === formData.country);
  const stateOptions = selectedCountryObj ? selectedCountryObj.states : [];
  
  const selectedStateObj = stateOptions.find((s) => s.name === formData.state);
  const districtOptions = selectedStateObj ? selectedStateObj.districts : [];

  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "name":
        if (!value.trim()) {
          error = "Name is required.";
        } else if (value.trim().length < 3) {
          error = "Name must be at least 3 characters.";
        }
        break;
      case "email":
        if (!value.trim()) {
          error = "Email is required.";
        } else {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            error = "Enter a valid email address.";
          }
        }
        break;
      case "mobile":
        if (!value.trim()) {
          error = "Mobile number is required.";
        } else {
          const mobileRegex = /^[0-9]{10}$/;
          if (!mobileRegex.test(value)) {
            error = "Mobile number must be exactly 10 digits.";
          }
        }
        break;
      case "country":
        if (!value) error = "Country is required.";
        break;
      case "state":
        if (!value) error = "State is required.";
        break;
      case "district":
        if (!value) error = "District is required.";
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === "country") {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
        state: "",
        district: ""
      }));
    } else if (name === "state") {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
        district: ""
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value
      }));
    }

    if (isSubmitted) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value),
        ...(name === "country" ? { state: "", district: "" } : {}),
        ...(name === "state" ? { district: "" } : {})
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const err = validateField(key, formData[key]);
      if (err) newErrors[key] = err;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (selectedEmployee) {
      dispatch(
        updateEmployee({
          id: selectedEmployee.id,
          employeeData: formData
        })
      ).then((res) => {
        if (!res.error) {
          resetForm();
        }
      });
    } else {
      dispatch(addEmployee(formData)).then((res) => {
        if (!res.error) {
          resetForm();
        }
      });
    }
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setErrors({});
    setIsSubmitted(false);
    if (selectedEmployee) {
      dispatch(clearSelectedEmployee());
    }
  };

  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: 3,
        backgroundColor: "background.paper"
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 40,
              height: 40,
              borderRadius: "8px",
              backgroundColor: selectedEmployee ? "secondary.light" : "primary.light",
              color: selectedEmployee ? "secondary.main" : "primary.main"
            }}
          >
            {selectedEmployee ? <EditIcon /> : <PersonAddIcon />}
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary" }}>
            {selectedEmployee ? "Edit Employee Details" : "Register New Employee"}
          </Typography>
        </Box>

        <form onSubmit={handleSubmit} noValidate>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!errors.name}
                helperText={errors.name}
                disabled={loading}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                type="email"
                label="Email Address"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!errors.email}
                helperText={errors.email}
                disabled={loading}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Mobile Number"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!errors.mobile}
                helperText={errors.mobile}
                disabled={loading}
                required
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                fullWidth
                label="Country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!errors.country}
                helperText={errors.country}
                disabled={loading || countries.length === 0}
                required
              >
                {countries.map((c) => (
                  <MenuItem key={c.id} value={c.name}>
                    {c.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                fullWidth
                label="State"
                name="state"
                value={formData.state}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!errors.state}
                helperText={errors.state}
                disabled={loading || !formData.country}
                required
              >
                {stateOptions.map((s) => (
                  <MenuItem key={s.id} value={s.name}>
                    {s.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                fullWidth
                label="District"
                name="district"
                value={formData.district}
                onChange={handleChange}
                onBlur={handleBlur}
                error={!!errors.district}
                helperText={errors.district}
                disabled={loading || !formData.state}
                required
              >
                {districtOptions.map((d) => (
                  <MenuItem key={d} value={d}>
                    {d}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12 }} sx={{ display: "flex", justifyContent: "flex-end", gap: 1.5, mt: 2 }}>
              {(selectedEmployee || formData !== initialFormState) && (
                <Button
                  variant="outlined"
                  color="inherit"
                  onClick={resetForm}
                  disabled={loading}
                  startIcon={<CloseIcon />}
                  sx={{
                    borderRadius: 2,
                    textTransform: "none",
                    fontWeight: 600,
                    px: 3,
                    py: 1
                  }}
                >
                  Clear
                </Button>
              )}
              <Button
                type="submit"
                variant="contained"
                color={selectedEmployee ? "secondary" : "primary"}
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 600,
                  px: 4,
                  py: 1
                }}
              >
                {loading ? "Submitting..." : selectedEmployee ? "Update Employee" : "Save Employee"}
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  );
};

export default EmployeeForm;
