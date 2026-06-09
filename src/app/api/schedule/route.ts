import { NextResponse } from "next/server";

// GET/POST /api/schedule — a placeholder for YOUR team to build out.
//
// This is where a weekly schedule would live: creating shifts, assigning
// employees to them, and (eventually) checking whether the result is allowed.
// Right now it returns an empty schedule and accepts nothing.
//
// Suggested next steps:
//   - add an in-memory list of shifts (day + shift type) in src/data
//   - let POST add an assignment { shiftId, employeeId }
//   - add validation that flags problems with a proposed assignment
//
// How the schedule should be validated is not defined here on purpose.
// Interview the stakeholders to find out what "valid" means.

export function GET() {
  return NextResponse.json({ week: null, shifts: [], assignments: [] });
}

export function POST() {
  return NextResponse.json(
    { error: "Not implemented yet — this is your job!" },
    { status: 501 }
  );
}
