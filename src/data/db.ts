import { employees } from "./employees";
import { availability } from "./availability";
import { barInfo } from "./barInfo";
import type {
  BarInfo,
  Employee,
  EmployeeWithAvailability,
} from "./types";

// The "database" of the bar — plain in-memory data with a few read helpers.
//
// There is no persistence: everything lives in these arrays and resets when the
// server restarts. This is your starting point. Reading is wired up for you;
// adding shifts, assignments and validation is up to your team.

export function getBarInfo(): BarInfo {
  return barInfo;
}

export function getEmployees(): Employee[] {
  return employees;
}

export function getEmployeeById(id: string): Employee | undefined {
  return employees.find((e) => e.id === id);
}

export function getAvailabilityForEmployee(id: string) {
  return availability[id] ?? [];
}

export function getEmployeesWithAvailability(): EmployeeWithAvailability[] {
  return employees.map((e) => ({
    ...e,
    availability: availability[e.id] ?? [],
  }));
}
