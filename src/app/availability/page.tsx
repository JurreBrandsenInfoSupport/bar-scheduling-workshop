import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getBarInfo, getEmployeesWithAvailability } from "@/data/db";
import type { DayOfWeek } from "@/data/types";

const DAYS: DayOfWeek[] = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

function windowsForDay(
  windows: { day: DayOfWeek; from: string; to: string }[],
  day: DayOfWeek
) {
  return windows
    .filter((w) => w.day === day)
    .map((w) => `${w.from}–${w.to}`)
    .join(", ");
}

export default function AvailabilityPage() {
  const employees = getEmployeesWithAvailability();
  const bar = getBarInfo();
  const openingByDay = new Map(bar.openingHours.map((h) => [h.day, h]));

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Availability vs. opening hours</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>
            The top row is when the bar is <strong>open</strong>. Every row below
            is when an employee says they are <strong>available</strong>.
          </p>
          <p>
            They do not line up neatly. Some people offer time on Monday (closed)
            or before opening; some leave before closing; weekend and late-night
            cover is thin. Spotting these gaps is part of the work.
          </p>
        </CardContent>
      </Card>

      <div className="overflow-x-auto">
        <table className="retro-table">
          <thead>
            <tr>
              <th className="min-w-[140px]">Employee</th>
              {DAYS.map((d) => (
                <th key={d} className="min-w-[110px]">
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-bold">★ BAR OPEN</td>
              {DAYS.map((d) => {
                const h = openingByDay.get(d);
                return (
                  <td key={d} className="font-bold">
                    {h && h.open && h.close ? `${h.open}–${h.close}` : "closed"}
                  </td>
                );
              })}
            </tr>
            {employees.map((e) => (
              <tr key={e.id} id={e.id}>
                <td>
                  {e.name}
                  <div className="text-[11px] text-[#666]">
                    {e.roles.join(", ")} · {e.contractHours}h
                  </div>
                </td>
                {DAYS.map((d) => {
                  const text = windowsForDay(e.availability, d);
                  return (
                    <td key={d} className={text ? "" : "text-[#bbb]"}>
                      {text || "—"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
