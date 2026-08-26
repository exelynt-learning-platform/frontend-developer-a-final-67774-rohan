# Exelynt Employee Management System (HRMS)

This is a premium, high-fidelity Employee Management Dashboard application built with **React**, **Redux Toolkit (RTK)**, and **Material UI (MUI)**, with unit testing powered by **Vitest** and **React Testing Library**.

---

## 🚀 Key Features

1. **Full CRUD Operations**:
   - View list of registered employees in a responsive table.
   - Register new employees with an automated unique ID generator (`EMP-1001`, `EMP-1002`, etc.).
   - Edit employee information in-place.
   - Delete employee records with a confirmation dialog to prevent accidental data loss.

2. **Cascading Dropdowns**:
   - Smart location inputs: choosing a **Country** dynamically loads its corresponding **States**, and choosing a **State** loads its corresponding **Districts**. All fields reset automatically upon switching upstream selections.

3. **Smart Searching**:
   - Instantly filter the employee grid by **Employee ID** or **Name** using the top search bar.

4. **Interactive Simulated Server Layer**:
   - Operations communicate with a simulated API layer in `src/services/api.js` which persists data in `localStorage` and models a 500ms network delay.
   - Includes a **Simulate API Error** switch on the dashboard to test error recovery, display warning banners, and use retry actions.

5. **Premium Responsive UX/UI**:
   - Supports light and dark mode toggles.
   - Built on a glassmorphic visual system with cards, rounded chips, skeleton row loaders during fetches, and rows transitions.
   - Fully optimized for desktop, tablet, and mobile layouts.

---

## 🛠️ Tech Stack & Architecture

- **Core**: React 19, JavaScript (ES6+), Vite 8
- **State Management**: Redux Toolkit (RTK)
  - `employeeSlice.js`: Tracks CRUD operations, queries, selections, and fetch states.
  - `countrySlice.js`: Manages relational geography data.
- **Styling & UI**: Material UI (MUI v6) with Emotion
- **Testing**: Vitest & React Testing Library (jsdom environment)

---

## 📁 Project Structure

```
src/
├── components/
│   ├── DeleteDialog/      # Confirmation dialog before deletion
│   ├── ErrorMessage/      # Alert banner with retry triggers
│   ├── EmployeeForm/      # Cascading form for additions/edits
│   ├── EmployeeTable/     # Custom paginated list grid
│   ├── SearchEmployee/    # Filter search box
│   └── Loading/           # Circular progress and skeleton builders
│
├── pages/
│   └── EmployeeManagement/# Main dashboard container and statistics
│
├── store/
│   ├── store.js           # Combined store configurations
│   ├── employeeSlice.js   # Employee CRUD states
│   └── countrySlice.js    # Relational geographic data slice
│
├── services/
│   └── api.js             # Simulated async REST API with LocalStorage
│
├── tests/
│   ├── setup.js           # Jest DOM assertions config
│   ├── api.test.js        # CRUD & localStorage logic tests
│   ├── EmployeeForm.test.jsx  # Validation and cascading tests
│   └── EmployeeTable.test.jsx # Searching and row dispatch tests
│
├── App.jsx                # Layout, MUI themes, and Store wrapping
├── index.css              # Font loads and page reset configurations
└── main.jsx               # App entry mount
```

---

## ⚙️ Setup and Installation

### Prerequisites
Make sure you have Node.js (v18+) and npm installed.

### 1. Install Dependencies
Navigate to the root directory and install all required packages:
```bash
npm install
```

### 2. Run the Development Server
Launch the local development server:
```bash
npm run dev
```
Open your browser and navigate to the address shown in the terminal (usually `http://localhost:5173`).

### 3. Build for Production
To bundle the application for production optimization:
```bash
npm run build
```
To run the production build locally:
```bash
npm run preview
```

---

## 🧪 Running Unit Tests

Unit tests are written with **Vitest** to verify the forms, validations, cascading dropdowns, search operations, and local storage state persistence.

### Run Tests Once
```bash
npm run test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

---

## 🌐 API Details (`src/services/api.js`)

Since there is no dedicated backend codebase, the application utilizes a simulated REST API wrapper:
- **Seed Data**: Populates 3 initial employee records if the database is empty.
- **Geography Data**: Relates Countries (India, United States, United Kingdom) to their respective States and Districts.
- **LocalStorage Database**: Employee modifications (Add/Edit/Delete) write directly to the browser's storage and will persist through page refreshes.
- **Latency Control**: All calls include a simulated `setTimeout` delay of 300ms–500ms to allow developers to view skeleton loaders and active spinners in action.
- **Error Simulation**: Toggling "Simulate API Error" on the UI sets a flag in `localStorage` which triggers `api.js` to reject promises with `500 Server Errors`. This allows testing of UI retry mechanisms.
