import React from "react";
import { StatCard } from "./stat-card";
import {
  Users,
  UserCheck,
  UserX,
  Clock,
  CalendarCheck,
  CalendarDays,
} from "lucide-react";
import { IAdminStats } from "@/types/dashboard";

interface AdminStatsProps {
    data: IAdminStats
}

const AdminStats = ({data}: AdminStatsProps) => {

  const adminStats = [
    {
      title: "Total Employees",
      value: data.total_employees,
      description: "Registered employees",
      icon: Users,
      iconColor: "text-indigo-600",
    },
    {
      title: "Total Departments",
      value: data.total_departments,
      description: "Active departments",
      icon: UserCheck,
      iconColor: "text-blue-600",
    },
    {
      title: "Absent Today",
      value: data.absent_today,
      description: "Employees absent today",
      icon: UserX,
      iconColor: "text-red-600",
    },
    {
      title: "Total Leaves",
      value: data.leave_today,
      description: "Employees total leaves today",
      icon: Clock,
      iconColor: "text-amber-600",
    },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {adminStats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
};

export default AdminStats;
