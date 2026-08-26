// Geographic Data
const GEOGRAPHY_DATA = [
  {
    id: "IN",
    name: "India",
    states: [
      {
        id: "IN-MH",
        name: "Maharashtra",
        districts: ["Pune", "Mumbai", "Nagpur"]
      },
      {
        id: "IN-KA",
        name: "Karnataka",
        districts: ["Bangalore", "Mysore", "Hubli"]
      }
    ]
  },
  {
    id: "US",
    name: "United States",
    states: [
      {
        id: "US-CA",
        name: "California",
        districts: ["Los Angeles", "San Francisco", "San Diego"]
      },
      {
        id: "US-TX",
        name: "Texas",
        districts: ["Houston", "Austin", "Dallas"]
      }
    ]
  },
  {
    id: "UK",
    name: "United Kingdom",
    states: [
      {
        id: "UK-ENG",
        name: "England",
        districts: ["London", "Manchester", "Birmingham"]
      },
      {
        id: "UK-SCT",
        name: "Scotland",
        districts: ["Edinburgh", "Glasgow", "Aberdeen"]
      }
    ]
  }
];

// Seed initial employees if local storage is empty
const INITIAL_EMPLOYEES = [
  {
    id: "EMP-1001",
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    mobile: "9876543210",
    country: "India",
    state: "Maharashtra",
    district: "Pune"
  },
  {
    id: "EMP-1002",
    name: "Jane Doe",
    email: "jane.doe@example.com",
    mobile: "5551234567",
    country: "United States",
    state: "California",
    district: "San Francisco"
  },
  {
    id: "EMP-1003",
    name: "John Watson",
    email: "john.watson@example.com",
    mobile: "7778889990",
    country: "United Kingdom",
    state: "England",
    district: "London"
  }
];

const LOCAL_STORAGE_KEY = "employees_data";
const ERROR_STORAGE_KEY = "simulate_api_error";

const getStoredEmployees = () => {
  const data = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (!data) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_EMPLOYEES));
    return INITIAL_EMPLOYEES;
  }
  return JSON.parse(data);
};

const setStoredEmployees = (employees) => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(employees));
};

// Simulate network delay
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Helper to check if error simulation is active
const checkSimulateError = () => {
  return localStorage.getItem(ERROR_STORAGE_KEY) === "true";
};

export const api = {
  // Toggle error simulation
  toggleErrorSimulation: (shouldSimulate) => {
    localStorage.setItem(ERROR_STORAGE_KEY, String(shouldSimulate));
    return shouldSimulate;
  },

  isErrorSimulationActive: () => {
    return checkSimulateError();
  },

  // Fetch geographic hierarchy
  fetchCountries: async () => {
    await delay(300);
    if (checkSimulateError()) {
      throw new Error("Failed to fetch geographic data from server.");
    }
    return GEOGRAPHY_DATA;
  },

  // Fetch all employees
  fetchEmployees: async () => {
    await delay(500);
    if (checkSimulateError()) {
      throw new Error("Internal Server Error: Unable to load employee list.");
    }
    return getStoredEmployees();
  },

  // Create an employee
  createEmployee: async (employeeData) => {
    await delay(500);
    if (checkSimulateError()) {
      throw new Error("Failed to create employee record.");
    }

    const employees = getStoredEmployees();
    // Auto-generate employee ID
    const nextIdNum = employees.reduce((max, emp) => {
      const num = parseInt(emp.id.replace("EMP-", ""), 10);
      return num > max ? num : max;
    }, 1000) + 1;
    
    const newEmployee = {
      ...employeeData,
      id: `EMP-${nextIdNum}`
    };

    employees.push(newEmployee);
    setStoredEmployees(employees);
    return newEmployee;
  },

  // Update an employee
  updateEmployee: async (id, updatedData) => {
    await delay(500);
    if (checkSimulateError()) {
      throw new Error("Failed to update employee details.");
    }

    const employees = getStoredEmployees();
    const index = employees.findIndex((emp) => emp.id === id);
    if (index === -1) {
      throw new Error("Employee not found.");
    }

    const updatedEmployee = {
      ...employees[index],
      ...updatedData,
      id // preserve ID
    };

    employees[index] = updatedEmployee;
    setStoredEmployees(employees);
    return updatedEmployee;
  },

  // Delete an employee
  deleteEmployee: async (id) => {
    await delay(500);
    if (checkSimulateError()) {
      throw new Error("Failed to delete employee record.");
    }

    const employees = getStoredEmployees();
    const updatedEmployees = employees.filter((emp) => emp.id !== id);
    if (employees.length === updatedEmployees.length) {
      throw new Error("Employee not found for deletion.");
    }

    setStoredEmployees(updatedEmployees);
    return id;
  }
};
