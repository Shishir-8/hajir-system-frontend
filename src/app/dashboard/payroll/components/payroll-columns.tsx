
import { Column } from "@/components/common/table/generic-table";
import { PayrollRecord } from "@/types/payroll";
import PayrollDetail from "./payroll-detail";

const statusStyles: Record<PayrollRecord["status"], string> = {
  PENDING: "bg-amber-100 text-amber-700",
  PAID: "bg-green-100 text-green-700",
};

const statusLabels: Record<PayrollRecord["status"], string> = {
  PENDING: "Pending",
  PAID: "Paid",
};

export const payrollColumns: Column<PayrollRecord>[] = [
  {
    title: "Employee",
    headerClassName: "text-left",
    render: (row) => (
      <div className="flex items-center gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
          {row.employee_name
            .split(" ")
            .map((name) => name[0])
            .join("")}
        </div>

        <p className="font-medium text-foreground">
          {row.employee_name}
        </p>
      </div>
    ),
  },
  {
    title: "Payroll Month",
    render: (row) => (
      <span className="text-sm font-medium">
        {new Date(row.year, row.month - 1).toLocaleString("en", {
          month: "long",
        })}{" "}
        {row.year}
      </span>
    ),
  },
  {
    title: "Basic Salary",
    render: (row) => (
      <span>Rs. {Number(row.basic_salary).toLocaleString("en-IN")}</span>
    ),
  },
  {
    title: "Allowance",
    render: (row) => (
      <span>Rs. {Number(row.allowance).toLocaleString("en-IN")}</span>
    ),
  },
  {
    title: "Deduction",
    render: (row) => (
      <span className="text-red-600">
        Rs. {Number(row.deduction).toLocaleString("en-IN")}
      </span>
    ),
  },
  {
    title: "Net Salary",
    render: (row) => (
      <span className="font-semibold text-foreground">
        Rs. {Number(row.net_salary).toLocaleString("en-IN")}
      </span>
    ),
  },
  {
    title: "Status",
    render: (row) => (
      <span
        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[row.status]}`}
      >
        {statusLabels[row.status]}
      </span>
    ),
  },
  {
    title: "Actions",
    headerClassName: "text-center",
    render: (row) => (
      <div className="flex justify-end">
        <PayrollDetail payroll={row} />
      </div>
    ),
  },
];
