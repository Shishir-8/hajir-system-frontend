
"use client";

import { useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { Eye, Wallet, CalendarDays, Receipt, Clock } from "lucide-react";

import { PayrollRecord } from "@/types/payroll";

interface Props {
  payroll: PayrollRecord;
}

const formatCurrency = (value: string | number) =>
  `Rs. ${Number(value).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const DetailRow = ({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) => (
  <div className="flex items-center justify-between gap-4 border-b py-2.5 last:border-0">
    <span className="text-sm text-muted-foreground">{label}</span>
    <span className="text-sm font-medium text-right">{value}</span>
  </div>
);

const PayrollDetail = ({ payroll }: Props) => {
  const [open, setOpen] = useState(false);

  const monthName = new Date(
    payroll.year,
    payroll.month - 1
  ).toLocaleString("en", { month: "long" });

  const statusStyles = {
    PENDING: "bg-amber-100 text-amber-700",
    PAID: "bg-green-100 text-green-700",
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="sm" className="h-8 text-primary">
            View details
          </Button>
        }
      />

      <SheetContent className="overflow-y-auto sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Payroll Details</SheetTitle>
          <SheetDescription>
            Review the employee's monthly payroll information.
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6 px-4 pb-6">
          {/* Employee and Payroll Information */}
          <div className="rounded-xl border bg-card p-4">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                <Wallet className="size-5" />
              </div>

              <div>
                <p className="text-sm font-semibold">
                  {payroll.employee_name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {monthName} {payroll.year}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t pt-3">
              <span className="text-sm text-muted-foreground">
                Payroll Status
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[payroll.status]}`}
              >
                {payroll.status}
              </span>
            </div>
          </div>

          {/* Salary Information */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">
              Salary Information
            </h3>

            <div className="rounded-xl border bg-card px-4">
              <DetailRow
                label="Basic Salary"
                value={formatCurrency(payroll.basic_salary)}
              />

              <DetailRow
                label="Allowance"
                value={formatCurrency(payroll.allowance)}
              />

              <DetailRow
                label="Gross Salary"
                value={formatCurrency(
                  Number(payroll.basic_salary) +
                    Number(payroll.allowance)
                )}
              />
            </div>
          </div>

          {/* Attendance Summary */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">
              Attendance Summary
            </h3>

            <div className="rounded-xl border bg-card px-4">
              <DetailRow
                label="Working Days"
                value={payroll.working_days}
              />
              <DetailRow
                label="Present Days"
                value={payroll.present_days}
              />
              <DetailRow
                label="Half Days"
                value={payroll.half_days}
              />
              <DetailRow
                label="Absent Days"
                value={payroll.absent_days}
              />
              <DetailRow
                label="Paid Leave"
                value={payroll.paid_leave_days}
              />
              <DetailRow
                label="Unpaid Leave"
                value={payroll.unpaid_leave_days}
              />
            </div>
          </div>

          {/* Deduction Summary */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">
              Deduction Summary
            </h3>

            <div className="rounded-xl border bg-card px-4">
              <DetailRow
                label="Attendance Deduction"
                value={formatCurrency(payroll.attendance_deduction)}
              />
              <DetailRow
                label="Other Deduction"
                value={formatCurrency(payroll.other_deduction)}
              />
              <DetailRow
                label="Total Deduction"
                value={formatCurrency(payroll.deduction)}
              />
            </div>
          </div>

          {/* Net Salary */}
          <div className="rounded-xl border border-primary/10 bg-primary/5 p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Receipt className="size-4" />
              <span className="text-sm font-medium">
                Net Salary
              </span>
            </div>

            <p className="mt-2 text-2xl font-bold text-primary">
              {formatCurrency(payroll.net_salary)}
            </p>
          </div>

          {/* Payment Information */}
          {payroll.paid_at && (
            <div className="flex items-center gap-3 rounded-xl border bg-card p-4">
              <div className="flex size-9 items-center justify-center rounded-lg bg-green-50 text-green-600">
                <Clock className="size-5" />
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  Payment Date
                </p>
                <p className="mt-1 text-sm font-medium">
                  {new Date(payroll.paid_at).toLocaleString()}
                </p>
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default PayrollDetail;
