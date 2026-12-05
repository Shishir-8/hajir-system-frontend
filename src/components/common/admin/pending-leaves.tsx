"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

const pendingLeaves = [
  {
    id: 1,
    name: "Aarav Sharma",
    leaveType: "Casual Leave",
    date: "Dec 08 - Dec 09",
  },
  {
    id: 2,
    name: "Sita Thapa",
    leaveType: "Sick Leave",
    date: "Dec 10",
  },
  {
    id: 3,
    name: "Rohan Karki",
    leaveType: "Annual Leave",
    date: "Dec 12 - Dec 15",
  },
];

const PendingLeaves = () => {
  return (
    <Card className="h-full shadow-none">
      <CardHeader className="flex flex-row items-center justify-between gap-3 pb-3">
        <div className="min-w-0 space-y-1">
          <CardTitle className="text-base">Pending Leaves</CardTitle>
          <CardDescription className="text-xs">
            Leave requests awaiting approval
          </CardDescription>
        </div>

        <Badge
          variant="outline"
          className="shrink-0 border-primary/20 bg-primary/10 text-primary hover:bg-primary/10"
        >
          {pendingLeaves.length} Pending
        </Badge>
      </CardHeader>

      <CardContent className="space-y-4">
        {pendingLeaves.map((leave) => (
          <div
            key={leave.id}
            className="flex items-center justify-between gap-3"
          >
            <div className="min-w-0 space-y-1">
              <p className="truncate text-sm font-medium">{leave.name}</p>
              <p className="text-xs text-muted-foreground">{leave.leaveType}</p>
            </div>

            <span className="shrink-0 whitespace-nowrap text-xs text-muted-foreground">
              {leave.date}
            </span>
          </div>
        ))}

        <Link
          href="/dashboard/leaves"
          className="flex w-full items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
        >
          View All Requests
          <ArrowRight className="size-4 shrink-0" />
        </Link>
      </CardContent>
    </Card>
  );
};

export default PendingLeaves;
