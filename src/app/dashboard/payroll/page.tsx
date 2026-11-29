"use client";

import PageHeader from "@/components/common/header/page-header";
import { useFetch } from "@/hooks/use-fetch";
import { GenericTable } from "@/components/common/table/generic-table";
import { ApiListResponse } from "@/types/common";
import { PayrollRecord } from "@/types/payroll";
import { PayrollStats } from "./components/payroll-stat";
import { payrollColumns } from "./components/payroll-columns";
import GeneratePayrollDialog from "@/components/common/modal/payroll-modal";

const PayrollPage = () => {
  const { data, isPending, error } = useFetch<ApiListResponse<PayrollRecord>>(
    ["payroll"],
    "/payroll/",
  );

  return (
    <main className="space-y-4 p-2">
      <PageHeader
        title="Payroll Management"
        subTitle="Manage employee salaries, monthly payroll, and deductions."
        showFilter={true}
      >
        <GeneratePayrollDialog />
      </PageHeader>

      <PayrollStats />

      <GenericTable
        columns={payrollColumns}
        data={data?.results ?? []}
        loading={isPending}
        getRowKey={(payroll) => payroll.id}
        emptyMessage="No payroll records found."
        selectable
      />
    </main>
  );
};

export default PayrollPage;
