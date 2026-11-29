
import { z } from "zod";

export const generatePayrollSchema = z.object({
  month: z.coerce.number().int().min(1).max(12),
  year: z.coerce.number().int().min(2000).max(9999),
});

// Raw form input type
export type GeneratePayrollFormInput = z.input<
  typeof generatePayrollSchema
>;

// Validated submission type
export type GeneratePayrollFormValues = z.output<
  typeof generatePayrollSchema
>;
