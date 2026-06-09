import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getBarInfo } from "@/data/db";
import type { DayOfWeek } from "@/data/types";

const DAYS: DayOfWeek[] = ["TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export default function SchedulePage() {
  const bar = getBarInfo();

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Weekly schedule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>
            This is the empty weekly grid: open days down the side, the three
            shift types across the top. Nothing is assigned, because assigning
            employees to shifts — and checking whether that schedule is allowed —
            is what your team is here to build.
          </p>
          <p className="border border-[#caa] bg-accent p-2">
            <strong>Your turn.</strong> There is a starter endpoint at{" "}
            <code>/api/schedule</code> (see{" "}
            <code>src/app/api/schedule/route.ts</code>) and the data you need is
            already wired up in <code>src/data</code>. Before you decide what a
            valid schedule is, interview the stakeholders.
          </p>
        </CardContent>
      </Card>

      <div className="overflow-x-auto">
        <table className="retro-table">
          <thead>
            <tr>
              <th className="min-w-[120px]">Day</th>
              {bar.shiftTypes.map((s) => (
                <th key={s.type} className="min-w-[160px]">
                  {s.type}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DAYS.map((d) => (
              <tr key={d}>
                <td className="font-bold">{d}</td>
                {bar.shiftTypes.map((s) => (
                  <td key={s.type} className="h-12 text-center text-[#bbb]">
                    (unassigned)
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
