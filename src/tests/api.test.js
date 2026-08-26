import { describe, it, expect, beforeEach } from "vitest";
import { api } from "../services/api";

describe("api.js Unit Tests", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should fetch initial seeded employees if storage is empty", async () => {
    const employees = await api.fetchEmployees();
    expect(employees.length).toBe(3);
    expect(employees[0].name).toBe("Rahul Sharma");
  });

  it("should create a new employee and auto-generate ID", async () => {
    const newEmpData = {
      name: "Alice Smith",
      email: "alice@example.com",
      mobile: "1234567890",
      country: "United States",
      state: "California",
      district: "Los Angeles"
    };

    const created = await api.createEmployee(newEmpData);
    expect(created.id).toBe("EMP-1004");
    expect(created.name).toBe("Alice Smith");

    const list = await api.fetchEmployees();
    expect(list.length).toBe(4);
    expect(list.find(e => e.id === "EMP-1004")).toBeDefined();
  });

  it("should update employee data successfully", async () => {
    // Seed and trigger
    const initialList = await api.fetchEmployees();
    const target = initialList[0];

    const updated = await api.updateEmployee(target.id, {
      ...target,
      name: "Rahul Updated"
    });

    expect(updated.name).toBe("Rahul Updated");
    expect(updated.id).toBe(target.id);

    const list = await api.fetchEmployees();
    const record = list.find((e) => e.id === target.id);
    expect(record.name).toBe("Rahul Updated");
  });

  it("should delete employee and update storage list", async () => {
    const listBefore = await api.fetchEmployees();
    const deleteTargetId = listBefore[0].id;

    await api.deleteEmployee(deleteTargetId);

    const listAfter = await api.fetchEmployees();
    expect(listAfter.length).toBe(listBefore.length - 1);
    expect(listAfter.find((e) => e.id === deleteTargetId)).toBeUndefined();
  });

  it("should throw errors when simulated error toggle is active", async () => {
    api.toggleErrorSimulation(true);
    expect(api.isErrorSimulationActive()).toBe(true);

    await expect(api.fetchEmployees()).rejects.toThrow();
    await expect(api.fetchCountries()).rejects.toThrow();

    // Reset error simulation
    api.toggleErrorSimulation(false);
    expect(api.isErrorSimulationActive()).toBe(false);
    
    const employees = await api.fetchEmployees();
    expect(employees.length).toBeGreaterThan(0);
  });
});
