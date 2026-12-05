
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

import { IAttendanceDistributionProps } from "@/types/dashboard";
import { PieChart, Pie, Cell } from "recharts";

const chartConfig = {
  count: {
    label: "Employees",
  },
} satisfies ChartConfig;

const AttendanceDistribution = ({
  data,
}: IAttendanceDistributionProps) => {
  const colors: Record<string, string> = {
    present: "#23856D",
    absent: "#D45D5D",
    late: "#D6A044",
    on_leave: "#8171B5",
  };

  const totalEmployees = data.reduce(
    (total, item) => total + item.count,
    0
  );

  const presentCount = data.find(
    (item) => item.status === "present"
  )?.count ?? 0;

  const attendanceRate = totalEmployees
    ? Math.round((presentCount / totalEmployees) * 100)
    : 0;

  return (
    <Card className="h-full rounded-xl border-border/60 shadow-none">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="space-y-1">
          <CardTitle className="text-base font-semibold tracking-tight">
            Attendance overview
          </CardTitle>

          <CardDescription className="text-xs">
            Employee attendance breakdown
          </CardDescription>
        </div>

        <span className="rounded-md border bg-muted/40 px-2.5 py-1 text-xs text-muted-foreground">
          Today
        </span>
      </CardHeader>

      <CardContent className="pt-4">
        <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-[1fr_1fr]">

          {/* Pie Chart */}
          <div className="relative mx-auto w-full max-w-52">
            <ChartContainer
              config={chartConfig}
              className="mx-auto h-[180px] w-full max-w-[180px]"
            >
              <PieChart>
                <ChartTooltip
                  content={<ChartTooltipContent nameKey="status" />}
                />

                <Pie
                  data={data}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={72}
                  paddingAngle={2}
                  stroke="none"
                >
                  {data.map((item) => (
                    <Cell
                      key={item.status}
                      fill={colors[item.status] ?? "#94A3B8"}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-semibold tracking-tight tabular-nums">
                {attendanceRate}%
              </span>

              <span className="mt-1 text-[11px] text-muted-foreground">
                Attendance rate
              </span>
            </div>
          </div>

          {/* Attendance Details */}
          <div className="space-y-5">
            {data.map((item) => {
              const percentage = totalEmployees
                ? Math.round((item.count / totalEmployees) * 100)
                : 0;

              return (
                <div key={item.status} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="size-2 rounded-full"
                        style={{
                          backgroundColor:
                            colors[item.status] ?? "#94A3B8",
                        }}
                      />

                      <span className="text-sm capitalize text-muted-foreground">
                        {item.status.replace("_", " ")}
                      </span>
                    </div>

                    <span className="text-sm font-medium tabular-nums">
                      {item.count}
                    </span>
                  </div>

                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor:
                          colors[item.status] ?? "#94A3B8",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Total Employees */}
        <div className="mt-7 flex items-center justify-between border-t pt-4">
          <span className="text-xs text-muted-foreground">
            Total employees
          </span>

          <span className="text-sm font-semibold tabular-nums">
            {totalEmployees}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default AttendanceDistribution;
