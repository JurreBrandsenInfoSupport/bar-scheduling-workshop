// Domain types for the bar back-end.
//
// These describe the *data* the bar has on file. They deliberately say nothing
// about what makes a schedule "valid" — discovering those rules is your job.

export type Role = "Bartender" | "Cook" | "ShiftManager";

export type DayOfWeek = "MON" | "TUE" | "WED" | "THU" | "FRI" | "SAT" | "SUN";

export type ShiftType = "Opening" | "Mid" | "Closing";

/** A window of time on one weekday an employee says they can work. */
export interface AvailabilityWindow {
  day: DayOfWeek;
  /** 24h "HH:MM". */
  from: string;
  /** 24h "HH:MM". May be "24:00"+ conceptually for shifts past midnight; kept simple here. */
  to: string;
}

export interface Employee {
  id: string;
  name: string;
  roles: Role[];
  /** Contracted hours per week. */
  contractHours: number;
}

/** Availability is stored separately from the employee record, keyed by id. */
export type AvailabilityTable = Record<string, AvailabilityWindow[]>;

export interface EmployeeWithAvailability extends Employee {
  availability: AvailabilityWindow[];
}

/** The bar's opening hours for one day. `null` = closed. */
export interface OpeningHours {
  day: DayOfWeek;
  open: string | null;
  close: string | null;
}

export interface BarInfo {
  name: string;
  roles: Role[];
  shiftTypes: { type: ShiftType; description: string }[];
  openingHours: OpeningHours[];
}
