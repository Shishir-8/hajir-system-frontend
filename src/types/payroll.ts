
export type PayrollStatus = "PENDING" | "PAID";

export interface PayrollRecord {
  id: number;

  // Employee
  employee: number;
  employee_name: string;

  // Payroll period
  month: number;
  year: number;

  // Salary
  basic_salary: string;
  allowance: string;

  // Attendance summary
  working_days: number;
  present_days: number;
  half_days: number;
  paid_leave_days: number;
  unpaid_leave_days: number;
  absent_days: number;

  // Deductions
  attendance_deduction: string;
  other_deduction: string;
  deduction: string;

  // Final salary
  net_salary: string;

  // Payment
  status: PayrollStatus;
  paid_at: string | null;

  // Timestamp
  created_at: string;
}


// Payroll filters
export interface PayrollFilters {
  month?: number;
  year?: number;
  employee?: number;
}


export interface GeneratePayrollPayload {
  month: number;
  year: number;
}

export interface PayrollGenerationEmployee {
  employee: number;
  reason: string;
}

export interface GeneratePayrollResult {
  generated: number;
  skipped: number;
  failed: number;
  results: PayrollRecord[];
  skipped_employees: PayrollGenerationEmployee[];
  failed_employees: PayrollGenerationEmployee[];
}

