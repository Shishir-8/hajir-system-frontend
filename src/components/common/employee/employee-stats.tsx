import { CalendarCheck, CalendarDays, Clock, UserCheck } from "lucide-react";
import { StatCard } from "../admin/stat-card";

const EmployeeStats = () => {
  const employeeStats = [
    {
      title: "Total Attendance",
      value: "22",
      description: "Working days this month",
      icon: CalendarCheck,
      iconColor: "text-indigo-600",
    },
    {
      title: "Present Days",
      value: "20",
      description: "Days attended this month",
      icon: UserCheck,
      iconColor: "text-emerald-600",
    },
    {
      title: "Leave Balance",
      value: "8",
      description: "Available leave days",
      icon: CalendarDays,
      iconColor: "text-blue-600",
    },
    {
      title: "Late Arrivals",
      value: "2",
      description: "Late check-ins this month",
      icon: Clock,
      iconColor: "text-amber-600",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {employeeStats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
};

export default EmployeeStats;
