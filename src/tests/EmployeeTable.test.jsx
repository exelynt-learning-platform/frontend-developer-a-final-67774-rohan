import React from "react";
import { describe, it, expect, vi } from "vitest";
import { screen, fireEvent, within } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import employeeReducer, { setSelectedEmployee } from "../store/employeeSlice";
import countryReducer from "../store/countrySlice";
import EmployeeTable from "../components/EmployeeTable/EmployeeTable";
import { render } from "@testing-library/react";

const renderWithRedux = (ui, { initialState } = {}) => {
  const store = configureStore({
    reducer: {
      employees: employeeReducer,
      countries: countryReducer
    },
    preloadedState: initialState
  });
  return {
    ...render(<Provider store={store}>{ui}</Provider>),
    store
  };
};

const mockEmployees = [
  {
    id: "EMP-1001",
    name: "Rahul Sharma",
    email: "rahul@example.com",
    mobile: "9876543210",
    country: "India",
    state: "Maharashtra",
    district: "Pune"
  },
  {
    id: "EMP-1002",
    name: "Jane Doe",
    email: "jane@example.com",
    mobile: "5551234567",
    country: "United States",
    state: "California",
    district: "San Francisco"
  }
];

describe("EmployeeTable.jsx Component Tests", () => {
  it("should render employee details in the grid list", () => {
    renderWithRedux(<EmployeeTable />, {
      initialState: {
        employees: { employees: mockEmployees, searchQuery: "", loading: false, error: null }
      }
    });

    expect(screen.getByText("Rahul Sharma")).toBeInTheDocument();
    expect(screen.getByText("jane@example.com")).toBeInTheDocument();
    expect(screen.getByText("EMP-1001")).toBeInTheDocument();
    expect(screen.getByText("EMP-1002")).toBeInTheDocument();
  });

  it("should filter rows correctly when search query is set", () => {
    renderWithRedux(<EmployeeTable />, {
      initialState: {
        employees: {
          employees: mockEmployees,
          searchQuery: "EMP-1002", // search for EMP-1002 only
          loading: false,
          error: null
        }
      }
    });

    expect(screen.queryByText("Rahul Sharma")).not.toBeInTheDocument();
    expect(screen.getByText("Jane Doe")).toBeInTheDocument();
  });

  it("should render an empty state message if employee list is empty", () => {
    renderWithRedux(<EmployeeTable />, {
      initialState: {
        employees: { employees: [], searchQuery: "", loading: false, error: null }
      }
    });

    expect(screen.getByText("No Employees Found")).toBeInTheDocument();
    expect(screen.getByText(/Start registering new employees/i)).toBeInTheDocument();
  });

  it("should trigger Edit action and set state when edit button is clicked", () => {
    const { store } = renderWithRedux(<EmployeeTable />, {
      initialState: {
        employees: { employees: mockEmployees, searchQuery: "", loading: false, error: null }
      }
    });

    // Get rows
    const firstRow = screen.getByText("Rahul Sharma").closest("tr");
    const editBtn = within(firstRow).getByRole("button", { name: /Edit Employee/i });

    // Mock scrolling to prevent window.scrollTo error in jsdom
    window.scrollTo = vi.fn();

    fireEvent.click(editBtn);

    const state = store.getState();
    expect(state.employees.selectedEmployee.id).toBe("EMP-1001");
    expect(state.employees.selectedEmployee.name).toBe("Rahul Sharma");
  });

  it("should display Delete warning dialog when delete button is clicked", () => {
    renderWithRedux(<EmployeeTable />, {
      initialState: {
        employees: { employees: mockEmployees, searchQuery: "", loading: false, error: null }
      }
    });

    const firstRow = screen.getByText("Rahul Sharma").closest("tr");
    const deleteBtn = within(firstRow).getByRole("button", { name: /Delete Employee/i });

    fireEvent.click(deleteBtn);

    // Confirm dialog must appear
    expect(screen.getByText("Confirm Delete")).toBeInTheDocument();
    expect(screen.getByText(/Are you sure you want to permanently delete/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Cancel/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Delete Employee/i })).toBeInTheDocument();
  });
});
