"use client";

import PageHeader from "@/components/common/header/page-header";
import { GenericTable } from "@/components/common/table/generic-table";
import { attendanceColumns } from "./components/attendance-columns";
import { useFetch } from "@/hooks/use-fetch";
import { PaginatedResponse } from "@/types/common";
import { AttendanceRecord, AttendanceStatsResponse } from "@/types/admin-type";
import { AttendanceStats } from "./components/attendance-stats";

export default function AttendancePage() {
  const { data, isPending, error } = useFetch<
    PaginatedResponse<AttendanceRecord>
  >(["attendance"], "/attendance/");

  const { data: attendanceStats } = useFetch<AttendanceStatsResponse>(
    ["attendance-stats"],
    "/attendance/stats/",
  );

  return (
    <main className="space-y-4 p-2">
      <PageHeader
        title="Attendance Management"
        subTitle="Monitor and manage employee attendance records."
        url="/dashboard/attendance/create"
        buttonTitle="Add Attendance"
        showSearch={true}
        showFilter={true}
      />

      <AttendanceStats
        data={
          attendanceStats ?? {
            absent: 0,
            late_arrivals: 0,
            on_leave: 0,
            present: 0,
          }
        }
      />

      {error ? (
        <h1 className="text-center">
          Failed to load attendance records. {error.message}
        </h1>
      ) : (
        <GenericTable
          columns={attendanceColumns}
          data={data?.results ?? []}
          loading={isPending}
          getRowKey={(row: AttendanceRecord) => row.id}
          emptyMessage={`No attendance found`}
        />
      )}
    </main>
  );
}
