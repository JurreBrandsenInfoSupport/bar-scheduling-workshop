import { NextResponse } from "next/server";

import { getEmployees } from "@/data/db";

// GET /api/employees — list everyone on the payroll.
export function GET() {
  return NextResponse.json(getEmployees());
}
