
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
} from "@/components/ui/chart";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import { ChartConfig } from "@/components/ui/chart";

const attendanceData = [
  { day: "Sun", present: 44, absent: 12 },
  { day: "Mon", present: 42, absent: 5 },
  { day: "Tue", present: 45, absent: 3 },
  { day: "Wed", present: 43, absent: 24 },
  { day: "Thu", present: 46, absent: 2 },
  { day: "Fri", present: 40, absent: 6 },
  { day: "Sat", present: 0, absent: 0, holiday: true },

];

const chartConfig = {
  present: {
    label: "Present",
    color: "var(--primary)",
  },
  absent: {
    label: "Absent",
    color: "#F43F5E",
  },
} satisfies ChartConfig;

const AttendanceTrends = () => {
  return (
    <Card className="h-full border-border/60 shadow-none">
      <CardHeader className="flex flex-row items-start justify-between gap-3 pb-2">
        <div className="space-y-1">
          <CardTitle className="text-sm font-semibold tracking-tight">
            Attendance Trends
          </CardTitle>
          <CardDescription className="text-xs">
            Attendance activity over the last 7 days
          </CardDescription>
        </div>

        <div className="flex shrink-0 items-center gap-3 pt-1">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-sm bg-primary" />
            <span className="text-[11px] text-muted-foreground">
              Present
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-sm bg-rose-500" />
            <span className="text-[11px] text-muted-foreground">
              Absent
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-4">
        <ChartContainer
          config={chartConfig}
          className="h-[250px] w-full"
        >
          <BarChart
            data={attendanceData}
            margin={{
              left: -15,
              right: 8,
              top: 12,
              bottom: 0,
            }}
            barGap={5}
            barCategoryGap="20%"
          >
            <CartesianGrid
              vertical={false}
              stroke="var(--border)"
              strokeDasharray="3 5"
              opacity={0.6}
            />

            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={35}
              tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            />

            <ChartTooltip
              cursor={{ fill: "var(--muted)", opacity: 0.3 }}
              content={({ active, payload, label }) => {
                if (!active || !payload?.length) return null;

                const dayData = attendanceData.find(
                  (item) => item.day === label
                );

                if (dayData?.holiday) {
                  return (
                    <div className="rounded-lg border bg-background p-3 shadow-md">
                      <p className="text-sm font-medium">{label}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Weekly Holiday
                      </p>
                    </div>
                  );
                }

                return (
                  <ChartTooltipContent
                    active={active}
                    payload={payload}
                    label={label}
                    indicator="dot"
                  />
                );
              }}
            />

            <Bar
              dataKey="present"
              fill="var(--color-present)"
              radius={[4, 4, 0, 0]}
              barSize={38}
            />

            <Bar
              dataKey="absent"
              fill="var(--color-absent)"
              radius={[4, 4, 0, 0]}
              barSize={38}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default AttendanceTrends;
