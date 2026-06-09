import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getBarInfo } from "@/data/db";
import type { DayOfWeek } from "@/data/types";

// Only the days the bar is open get a row. Everything about *shifts* — how many
// per day, what kinds, who is needed — is left blank on purpose: designing that
// is part of the assignment.
const OPEN_DAYS: DayOfWeek[] = ["TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export default function SchedulePage() {
  const bar = getBarInfo();
  const openByDay = new Map(bar.openingHours.map((h) => [h.day, h]));

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Weekly schedule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>
            This is where the weekly schedule will live. The bar&apos;s open days
            are down the side. It is otherwise empty.
          </p>
          <p>
            How you split a day into shifts — how many there are, what each one
            covers, and which roles need to be on it — is part of what your team
            has to design. The scaffold does not decide that for you.
          </p>
          <p className="border border-[#caa] bg-accent p-2">
            <strong>Your turn.</strong> There is a starter endpoint at{" "}
            <code>/api/schedule</code> (see{" "}
            <code>src/app/api/schedule/route.ts</code>) and the bar&apos;s data is
            already wired up in <code>src/data</code>. Before you decide how
            shifts work or what makes a schedule valid, interview the
            stakeholders.
          </p>
        </CardContent>
      </Card>

      <div className="overflow-x-auto">
        <table className="retro-table">
          <thead>
            <tr>
              <th className="min-w-[120px]">Day</th>
              <th>Shifts</th>
            </tr>
          </thead>
          <tbody>
            {OPEN_DAYS.map((d) => {
              const h = openByDay.get(d);
              return (
                <tr key={d}>
                  <td className="font-bold">
                    {d}
                    <div className="text-[11px] font-normal text-[#666]">
                      {h && h.open && h.close ? `${h.open}–${h.close}` : ""}
                    </div>
                  </td>
                  <td className="h-12 text-[#bbb]">
                    (no shifts defined yet — this is yours to build)
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
