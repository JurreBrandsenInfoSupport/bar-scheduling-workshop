import { NextResponse } from "next/server";

import { getEmployeesWithAvailability } from "@/data/db";

// GET /api/availability — every employee with the windows they can work.
export function GET() {
  return NextResponse.json(getEmployeesWithAvailability());
}
