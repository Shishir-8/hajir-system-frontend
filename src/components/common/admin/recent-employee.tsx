import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

const employees = [
  {
    id: 1,
    name: "John Smith",
    department: "Engineering",
    joiningDate: "Nov 08, 2026",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    department: "Human Resources",
    joiningDate: "Nov 07, 2026",
  },
  {
    id: 3,
    name: "Michael Brown",
    department: "Finance",
    joiningDate: "Nov 05, 2026",
  },
  {
    id: 4,
    name: "Emily Davis",
    department: "Marketing",
    joiningDate: "Nov 03, 2026",
  },
];

export function RecentEmployees() {
  return (
    <Card className="h-full shadow-none">
      <CardHeader className="flex flex-row items-center justify-between gap-3 pb-3">
        <div className="min-w-0 space-y-1">
          <CardTitle className="text-base">Recent Employees</CardTitle>
          <CardDescription className="text-xs">
            Recently added to your organization
          </CardDescription>
        </div>

        <Link
          href="/dashboard/employees"
          className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-muted-foreground transition-all hover:bg-primary/10 hover:text-primary"
        >
          View all
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {employees.map((employee) => (
            <div key={employee.id} className="flex items-center gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                {employee.name
                  .split(" ")
                  .map((name) => name[0])
                  .join("")}
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <p className="truncate text-sm font-medium">{employee.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {employee.department}
                </p>
              </div>

              <span className="shrink-0 text-right text-xs text-muted-foreground">
                {employee.joiningDate}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
