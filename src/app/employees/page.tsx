import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getEmployees } from "@/data/db";

export default function EmployeesPage() {
  const employees = getEmployees();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Employees ({employees.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-3">
          Everyone on the payroll, with their roles and contracted hours per
          week. Click a name to see what they say they can work.
        </p>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Roles</TableHead>
              <TableHead>Contract hours / week</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {employees.map((e) => (
              <TableRow key={e.id}>
                <TableCell>
                  <Link href={`/availability#${e.id}`}>{e.name}</Link>
                </TableCell>
                <TableCell>
                  <span className="flex flex-wrap gap-1">
                    {e.roles.map((r) => (
                      <Badge key={r}>{r}</Badge>
                    ))}
                  </span>
                </TableCell>
                <TableCell>{e.contractHours}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
