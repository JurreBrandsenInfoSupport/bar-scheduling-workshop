import type { Employee } from "./types";

// The 15 people on the bar's payroll.
//
// Roles, names and contract hours only. Their availability lives in
// `availability.ts` (keyed by the same id), and the bar's opening hours live in
// `barInfo.ts`. Nothing here decides whether a roster is allowed.

export const employees: Employee[] = [
  { id: "e01", name: "Anna de Vries", roles: ["Bartender", "ShiftManager"], contractHours: 38 },
  { id: "e02", name: "Bram Jansen", roles: ["Bartender"], contractHours: 24 },
  { id: "e03", name: "Carlijn Bakker", roles: ["Cook"], contractHours: 32 },
  { id: "e04", name: "Dirk Smit", roles: ["Cook", "Bartender"], contractHours: 16 },
  { id: "e05", name: "Eva Visser", roles: ["Bartender"], contractHours: 12 },
  { id: "e06", name: "Femke Mulder", roles: ["ShiftManager", "Bartender"], contractHours: 38 },
  { id: "e07", name: "Gijs de Boer", roles: ["Bartender"], contractHours: 20 },
  { id: "e08", name: "Hannah Meijer", roles: ["Cook"], contractHours: 24 },
  { id: "e09", name: "Imran Yilmaz", roles: ["Bartender", "Cook"], contractHours: 36 },
  { id: "e10", name: "Julia Peters", roles: ["Bartender"], contractHours: 10 },
  { id: "e11", name: "Koen Hendriks", roles: ["ShiftManager"], contractHours: 38 },
  { id: "e12", name: "Lotte van Dijk", roles: ["Bartender"], contractHours: 16 },
  { id: "e13", name: "Mees Kok", roles: ["Cook"], contractHours: 28 },
  { id: "e14", name: "Noa Willems", roles: ["Bartender"], contractHours: 8 },
  { id: "e15", name: "Omar El Amrani", roles: ["Bartender", "ShiftManager"], contractHours: 30 },
];
