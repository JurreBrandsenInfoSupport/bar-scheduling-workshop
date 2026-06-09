import type { BarInfo } from "./types";

// Facts about the bar that everyone knows.
//
// These are public: the roles, the three shift types, and the opening hours.
// The *rules* about how to combine them into a valid schedule are not here —
// ask the stakeholders.

export const barInfo: BarInfo = {
  name: "De Laatste Ronde",
  roles: ["Bartender", "Cook", "ShiftManager"],
  shiftTypes: [
    { type: "Opening", description: "Preparation before opening." },
    { type: "Mid", description: "Main service period." },
    { type: "Closing", description: "Cleaning, closing, and locking up." },
  ],
  openingHours: [
    { day: "MON", open: null, close: null },
    { day: "TUE", open: "16:00", close: "00:00" },
    { day: "WED", open: "16:00", close: "00:00" },
    { day: "THU", open: "16:00", close: "00:00" },
    { day: "FRI", open: "16:00", close: "02:00" },
    { day: "SAT", open: "14:00", close: "02:00" },
    { day: "SUN", open: "14:00", close: "23:00" },
  ],
};
