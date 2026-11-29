import { StatCard } from "@/components/common/admin/stat-card";
import {
  Wallet,
  Clock,
  CheckCircle2,
  Users,
} from "lucide-react";

const payrollStats = [
  {
    title: "Total Payroll",
    value: 128,
    description: "Generated payroll records",
    icon: Wallet,
    iconColor: "text-indigo-600",
  },
  {
    title: "Pending",
    value: 12,
    description: "Awaiting payment",
    icon: Clock,
    iconColor: "text-amber-600",
  },
  {
    title: "Paid",
    value: 96,
    description: "Successfully paid",
    icon: CheckCircle2,
    iconColor: "text-emerald-600",
  },
  {
    title: "Employees",
    value: 20,
    description: "Included in payroll",
    icon: Users,
    iconColor: "text-blue-600",
  },
];

export function PayrollStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {payrollStats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
}