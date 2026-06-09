import { NextResponse } from "next/server";

import { getEmployeeById, getAvailabilityForEmployee } from "@/data/db";

// GET /api/employees/:id — one employee plus their availability.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const employee = getEmployeeById(id);

  if (!employee) {
    return NextResponse.json({ error: "Employee not found" }, { status: 404 });
  }

  return NextResponse.json({
    ...employee,
    availability: getAvailabilityForEmployee(id),
  });
}
