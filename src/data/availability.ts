import type { AvailabilityTable } from "./types";

// What each employee says they can work, keyed by employee id.
//
// IMPORTANT: this is what the *employees told us*, not what the bar needs.
// On purpose, it does NOT cleanly line up with the opening hours:
//   - some people offer time on Monday, when the bar is closed;
//   - some offer time before the bar opens;
//   - some go home before closing time;
//   - weekend and late-night cover is thin.
// Working out where availability and demand collide is part of the exercise.

export const availability: AvailabilityTable = {
  // Manager + bartender, but no weekends.
  e01: [
    { day: "TUE", from: "16:00", to: "00:00" },
    { day: "WED", from: "16:00", to: "00:00" },
    { day: "THU", from: "16:00", to: "00:00" },
    { day: "FRI", from: "16:00", to: "00:00" },
  ],
  // Late starter — never around for an opening shift.
  e02: [
    { day: "WED", from: "18:00", to: "02:00" },
    { day: "THU", from: "18:00", to: "02:00" },
    { day: "FRI", from: "18:00", to: "02:00" },
    { day: "SAT", from: "18:00", to: "02:00" },
    { day: "SUN", from: "18:00", to: "02:00" },
  ],
  // Cook, weekday-heavy, leaves before late closings.
  e03: [
    { day: "TUE", from: "15:00", to: "23:00" },
    { day: "WED", from: "15:00", to: "23:00" },
    { day: "THU", from: "15:00", to: "23:00" },
    { day: "FRI", from: "15:00", to: "23:00" },
    { day: "SAT", from: "15:00", to: "23:00" },
  ],
  // Weekends only.
  e04: [
    { day: "FRI", from: "16:00", to: "02:00" },
    { day: "SAT", from: "14:00", to: "02:00" },
  ],
  // Student: only free when the bar is closed or not yet open.
  e05: [
    { day: "MON", from: "10:00", to: "18:00" },
    { day: "TUE", from: "09:00", to: "14:00" },
  ],
  // Manager + bartender, broad availability incl. weekends.
  e06: [
    { day: "TUE", from: "14:00", to: "00:00" },
    { day: "WED", from: "14:00", to: "00:00" },
    { day: "THU", from: "14:00", to: "00:00" },
    { day: "FRI", from: "14:00", to: "00:00" },
    { day: "SAT", from: "14:00", to: "00:00" },
    { day: "SUN", from: "14:00", to: "00:00" },
  ],
  // Late-night only, Thu–Sat.
  e07: [
    { day: "THU", from: "20:00", to: "02:00" },
    { day: "FRI", from: "20:00", to: "02:00" },
    { day: "SAT", from: "20:00", to: "02:00" },
  ],
  // Cook who always leaves before closing.
  e08: [
    { day: "TUE", from: "16:00", to: "22:00" },
    { day: "WED", from: "16:00", to: "22:00" },
    { day: "THU", from: "16:00", to: "22:00" },
  ],
  // Bartender + cook, no Saturdays.
  e09: [
    { day: "TUE", from: "16:00", to: "00:00" },
    { day: "WED", from: "16:00", to: "00:00" },
    { day: "THU", from: "16:00", to: "00:00" },
    { day: "FRI", from: "16:00", to: "00:00" },
    { day: "SUN", from: "16:00", to: "00:00" },
  ],
  // Student: weekend evenings only.
  e10: [
    { day: "FRI", from: "19:00", to: "02:00" },
    { day: "SAT", from: "19:00", to: "02:00" },
  ],
  // Manager, no weekends, leaves at 23:00.
  e11: [
    { day: "TUE", from: "15:00", to: "23:00" },
    { day: "WED", from: "15:00", to: "23:00" },
    { day: "THU", from: "15:00", to: "23:00" },
    { day: "FRI", from: "15:00", to: "23:00" },
  ],
  // Sundays, plus Monday daytime (bar closed).
  e12: [
    { day: "SUN", from: "14:00", to: "23:00" },
    { day: "MON", from: "10:00", to: "18:00" },
  ],
  // Cook, Wed–Sun, goes home before close.
  e13: [
    { day: "WED", from: "14:00", to: "22:00" },
    { day: "THU", from: "14:00", to: "22:00" },
    { day: "FRI", from: "14:00", to: "22:00" },
    { day: "SAT", from: "14:00", to: "22:00" },
    { day: "SUN", from: "14:00", to: "22:00" },
  ],
  // Student: a single short Saturday-afternoon window.
  e14: [{ day: "SAT", from: "14:00", to: "20:00" }],
  // Bartender + manager, Tue–Sat into the night.
  e15: [
    { day: "TUE", from: "17:00", to: "01:00" },
    { day: "WED", from: "17:00", to: "01:00" },
    { day: "THU", from: "17:00", to: "01:00" },
    { day: "FRI", from: "17:00", to: "01:00" },
    { day: "SAT", from: "17:00", to: "01:00" },
  ],
};
