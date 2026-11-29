
import { StatCard } from "@/components/common/admin/stat-card";
import { LeaveStatsResponse } from "@/types/leave";
import {
  Files,
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";

interface LeaveStatsProps {
  data: LeaveStatsResponse
}

export function LeaveStats({data}: LeaveStatsProps) {
  const leaveStats = [
  {
    title: "Total Requests",
    value: data.total,
    description: "All leave requests",
    icon: Files,
    iconColor: "text-indigo-600",
  },
  {
    title: "Pending",
    value: data.pending,
    description: "Awaiting approval",
    icon: Clock,
    iconColor: "text-amber-600",
  },
  {
    title: "Approved",
    value: data.approved,
    description: "Successfully approved",
    icon: CheckCircle2,
    iconColor: "text-emerald-600",
  },
  {
    title: "Rejected",
    value: data.rejected,
    description: "Rejected requests",
    icon: XCircle,
    iconColor: "text-rose-600",
  },
];
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {leaveStats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
}
