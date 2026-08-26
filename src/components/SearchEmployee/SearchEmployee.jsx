import React from "react";
import { TextField, InputAdornment, IconButton, Tooltip } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { useDispatch, useSelector } from "react-redux";
import { setSearchQuery } from "../../store/employeeSlice";

export const SearchEmployee = () => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state) => state.employees.searchQuery);

  const handleSearchChange = (e) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const handleClear = () => {
    dispatch(setSearchQuery(""));
  };

  return (
    <TextField
      fullWidth
      variant="outlined"
      placeholder="Search employees by ID (e.g. EMP-1001) or Name..."
      value={searchQuery}
      onChange={handleSearchChange}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: 2,
          backgroundColor: "background.paper"
        }
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon color="action" />
          </InputAdornment>
        ),
        endAdornment: searchQuery ? (
          <InputAdornment position="end">
            <Tooltip title="Clear Search">
              <IconButton onClick={handleClear} size="small" edge="end">
                <ClearIcon />
              </IconButton>
            </Tooltip>
          </InputAdornment>
        ) : null
      }}
    />
  );
};

export default SearchEmployee;
