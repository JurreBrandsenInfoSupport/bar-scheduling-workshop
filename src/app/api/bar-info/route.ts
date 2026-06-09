import { NextResponse } from "next/server";

import { getBarInfo } from "@/data/db";

// GET /api/bar-info — roles, shift types and opening hours.
export function GET() {
  return NextResponse.json(getBarInfo());
}
