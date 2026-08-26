import React from "react";
import { describe, it, expect, vi } from "vitest";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from "../store/employeeSlice";
import countryReducer from "../store/countrySlice";
import EmployeeForm from "../components/EmployeeForm/EmployeeForm";
import { render } from "@testing-library/react";

// Helper function to render a component with a Redux Store provider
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

const mockGeographies = [
  {
    id: "IN",
    name: "India",
    states: [
      {
        id: "IN-MH",
        name: "Maharashtra",
        districts: ["Pune", "Mumbai"]
      }
    ]
  }
];

describe("EmployeeForm.jsx Component Tests", () => {
  it("should render all inputs and submission button correctly", () => {
    renderWithRedux(<EmployeeForm />, {
      initialState: {
        countries: { countries: mockGeographies, loading: false, error: null }
      }
    });

    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Mobile Number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Country/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/State/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/District/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Save Employee/i })).toBeInTheDocument();
  });

  it("should display validation errors when submitting empty form", async () => {
    renderWithRedux(<EmployeeForm />, {
      initialState: {
        countries: { countries: mockGeographies, loading: false, error: null }
      }
    });

    const submitBtn = screen.getByRole("button", { name: /Save Employee/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText("Name is required.")).toBeInTheDocument();
    expect(screen.getByText("Email is required.")).toBeInTheDocument();
    expect(screen.getByText("Mobile number is required.")).toBeInTheDocument();
    expect(screen.getByText("Country is required.")).toBeInTheDocument();
  });

  it("should validate email format and mobile number lengths", async () => {
    renderWithRedux(<EmployeeForm />, {
      initialState: {
        countries: { countries: mockGeographies, loading: false, error: null }
      }
    });

    const nameInput = screen.getByLabelText(/Full Name/i);
    const emailInput = screen.getByLabelText(/Email Address/i);
    const mobileInput = screen.getByLabelText(/Mobile Number/i);

    fireEvent.change(nameInput, { target: { value: "John Doe" } });
    fireEvent.change(emailInput, { target: { value: "invalid-email" } });
    fireEvent.change(mobileInput, { target: { value: "98765" } }); // Less than 10 digits

    const submitBtn = screen.getByRole("button", { name: /Save Employee/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText("Enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByText("Mobile number must be exactly 10 digits.")).toBeInTheDocument();
  });

  it("should prefill details correctly when in Edit Mode", () => {
    const editTarget = {
      id: "EMP-1002",
      name: "Jane Doe",
      email: "jane@example.com",
      mobile: "1234567890",
      country: "India",
      state: "Maharashtra",
      district: "Pune"
    };

    renderWithRedux(<EmployeeForm />, {
      initialState: {
        countries: { countries: mockGeographies, loading: false, error: null },
        employees: {
          employees: [editTarget],
          selectedEmployee: editTarget,
          loading: false,
          error: null
        }
      }
    });

    expect(screen.getByLabelText(/Full Name/i).value).toBe("Jane Doe");
    expect(screen.getByLabelText(/Email Address/i).value).toBe("jane@example.com");
    expect(screen.getByLabelText(/Mobile Number/i).value).toBe("1234567890");
    
    // Header should reflect Edit state
    expect(screen.getByText("Edit Employee Details")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Update Employee/i })).toBeInTheDocument();
  });
});
