
"use client";

import PageHeader from "@/components/common/header/page-header";
import { useAuthStore } from "@/store/auth-store";

import AttendanceTrends from "@/components/common/admin/attendance-trends";
import AttendanceDistribution from "@/components/common/admin/attendance-distribution";
import { RecentEmployees } from "@/components/common/admin/recent-employee";
import AdminStats from "@/components/common/admin/admin-stats";
import PendingLeaves from "@/components/common/admin/pending-leaves";

import { useFetch } from "@/hooks/use-fetch";
import { AdminDashboardResponse } from "@/types/dashboard";

const AdminDashboardPage = () => {
  const { user } = useAuthStore();

  const { data, isPending, error } = useFetch<AdminDashboardResponse>(
    ["admin-dashboard"],
    "/dashboard/admin-stats/"
  );

  return (
    <div className="space-y-4 p-2">
      <PageHeader
        title="Dashboard Page"
        subTitle={`Welcome back, ${user?.first_name} 👋`}
        showSearch={false}
      />

      {/* Statistics */}
      <AdminStats
        data={
          data?.stats ?? {
            absent_today: 0,
            total_departments: 0,
            total_employees: 0,
            leave_today: 0,
          }
        }
      />

      {/* Attendance Analytics */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AttendanceTrends />
        </div>

        <div className="lg:col-span-1">
          <AttendanceDistribution
            data={data?.attendance_distribution ?? []}
          />
        </div>
      </div>

      {/* Recent Employees & Pending Leaves */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentEmployees data={data?.recent_employees ?? []} />
        </div>

        <div className="lg:col-span-1">
          <PendingLeaves />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
