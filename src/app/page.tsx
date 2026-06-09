import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getBarInfo, getEmployees } from "@/data/db";

export default function HomePage() {
  const bar = getBarInfo();
  const employeeCount = getEmployees().length;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Welcome to Bar Manager 2000</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>
            This is the internal staff tool for <strong>{bar.name}</strong>, a
            mid-sized bar/restaurant. It currently knows about{" "}
            <strong>{employeeCount} employees</strong>, their roles, their
            contract hours and the times they say they can work.
          </p>
          <p>
            Right now it can only <em>show</em> this information. Turning it into
            something that actually helps build a weekly schedule is your job.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>The assignment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>
            The bar is open Tuesday to Sunday. Scheduling is done by hand today
            with spreadsheets, messages and memory, and that causes mistakes
            around availability, role coverage, contract hours and last-minute
            changes.
          </p>
          <p>Build a first useful version of a scheduling system that helps with:</p>
          <ul className="list-disc pl-6">
            <li>Creating weekly shifts</li>
            <li>Assigning employees to shifts</li>
            <li>Registering employees and their roles</li>
            <li>Registering availability</li>
            <li>Checking whether a schedule is valid</li>
            <li>Handling last-minute changes, such as illness</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What everyone knows (the public facts)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <div className="font-bold">Roles</div>
            <p>{bar.roles.join(", ")}</p>
          </div>
          <div>
            <div className="font-bold">Shift types</div>
            <ul className="list-disc pl-6">
              {bar.shiftTypes.map((s) => (
                <li key={s.type}>
                  <strong>{s.type}</strong> — {s.description}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-bold">Opening hours</div>
            <table className="retro-table mt-1 w-auto">
              <thead>
                <tr>
                  <th>Day</th>
                  <th>Hours</th>
                </tr>
              </thead>
              <tbody>
                {bar.openingHours.map((h) => (
                  <tr key={h.day}>
                    <td>{h.day}</td>
                    <td>
                      {h.open && h.close ? `${h.open} – ${h.close}` : "Closed"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>!! Read this before you start coding !!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>
            The facts above are everything that is written down. They do{" "}
            <strong>not</strong> tell you what makes a schedule valid or fair.
          </p>
          <p>
            Those rules live with the people who run the bar.{" "}
            <strong>
              Interview the stakeholders (your facilitators) to discover the real
              requirements and constraints.
            </strong>{" "}
            Different stakeholders know different things, and not everything they
            want is a hard rule.
          </p>
          <p>
            Tools to help you do that are in the <code>.claude</code> folder — see
            the <Link href="/schedule">Schedule</Link> page and the README.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
