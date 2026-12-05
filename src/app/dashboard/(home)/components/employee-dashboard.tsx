"use client";

import PageHeader from "@/components/common/header/page-header";
import { useAuthStore } from "@/store/auth-store";
import { StatCard } from "@/components/common/admin/stat-card";
import EmployeeStats from "@/components/common/employee/employee-stats";


const EmployeeDashboardPage = () => {
  const { user } = useAuthStore();

  return (
    <div className="space-y-4 p-2">
      <PageHeader
        title="My Dashboard"
        subTitle={`Welcome back, ${user?.first_name} 👋`}
        showSearch={false}
      />

      <EmployeeStats />
    </div>
  );
};

export default EmployeeDashboardPage;