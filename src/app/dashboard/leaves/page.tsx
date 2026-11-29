"use client";

import PageHeader from "@/components/common/header/page-header";
import { LeaveStats } from "./components/leave-stats";
import { useFetch } from "@/hooks/use-fetch";
import { GenericTable } from "@/components/common/table/generic-table";
import { ApiListResponse, LeaveRecord } from "@/types/common";
import { leaveColumns } from "./components/leave-columns";
import { LeaveStatsResponse } from "@/types/leave";

const LeavePage = () => {
  const { data, isPending, error } = useFetch<ApiListResponse<LeaveRecord>>(
    ["leaves"],
    "/leaves/",
  );
  
  const {data:leaveStats } = useFetch<LeaveStatsResponse>(
    ['leave-stats'], '/leaves/stats/'
  )

  return (
    <main className="space-y-4 p-2">
      <PageHeader
        title="Leave Management"
        subTitle="Manage employee leave requests, approvals, and leave records."
        showFilter={true}
      />

      <LeaveStats data={
        leaveStats ?? {
          total: 0,
          pending: 0,
          rejected: 0,
          approved: 0
        }
      }  />

      <GenericTable
        columns={leaveColumns}
        data={data?.results ?? []}
        loading={isPending}
        getRowKey={(employee) => employee.id}
        emptyMessage="No Leaves found."
        selectable
      />
    </main>
  );
};

export default LeavePage;
