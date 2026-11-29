
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import {
  Loader2,
  Plus,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { generatePayroll } from "@/services/payroll-service";

import {
  GeneratePayrollFormInput,
  GeneratePayrollFormValues,
  generatePayrollSchema,
} from "@/schema/payroll-schema";

import { GeneratePayrollResult } from "@/types/payroll";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const GeneratePayrollDialog = () => {
  const [open, setOpen] = useState(false);

  const [generationResult, setGenerationResult] =
    useState<GeneratePayrollResult | null>(null);

  const queryClient = useQueryClient();

  const today = new Date();

  const previousMonth =
    today.getMonth() === 0 ? 12 : today.getMonth();

  const previousYear =
    today.getMonth() === 0
      ? today.getFullYear() - 1
      : today.getFullYear();

  const form = useForm<
    GeneratePayrollFormInput,
    undefined,
    GeneratePayrollFormValues
  >({
    resolver: zodResolver(generatePayrollSchema),
    defaultValues: {
      month: previousMonth,
      year: previousYear,
    },
  });

  const mutation = useMutation({
    mutationFn: generatePayroll,

    onSuccess: async (result) => {
      setGenerationResult(result);

      await queryClient.invalidateQueries({
        queryKey: ["payroll"],
      });

      toast.success("Payroll generation completed.");
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.detail ||
          "Failed to generate payroll."
      );
    },
  });

  const onSubmit = (values: GeneratePayrollFormValues) => {
    setGenerationResult(null);

    mutation.mutate({
      month: values.month,
      year: values.year,
    });
  };

  const handleOpenChange = (value: boolean) => {
    setOpen(value);

    if (!value) {
      form.reset();
      setGenerationResult(null);
      mutation.reset();
    }
  };

  const failedEmployees =
    generationResult?.failed_employees ?? [];

  const skippedEmployees =
    generationResult?.skipped_employees ?? [];

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button>
            <Plus className="mr-2 size-4" />
            Generate Payroll
          </Button>
        }
      />

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            Generate Monthly Payroll
          </DialogTitle>

          <DialogDescription>
            Generate payroll for all active employees for the selected month.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Month
            </label>

            <select
              {...form.register("month", {
                valueAsNumber: true,
              })}
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              disabled={mutation.isPending}
            >
              {months.map((month, index) => (
                <option key={month} value={index + 1}>
                  {month}
                </option>
              ))}
            </select>

            {form.formState.errors.month && (
              <p className="text-sm text-destructive">
                {form.formState.errors.month.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Year
            </label>

            <input
              type="number"
              {...form.register("year", {
                valueAsNumber: true,
              })}
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              min={2000}
              max={9999}
              disabled={mutation.isPending}
            />

            {form.formState.errors.year && (
              <p className="text-sm text-destructive">
                {form.formState.errors.year.message}
              </p>
            )}
          </div>

          <div className="rounded-lg border bg-muted/40 p-3">
            <p className="text-sm font-medium">
              Before generating
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Existing payroll records will be skipped. Only active
              employees without an existing payroll record will be processed.
            </p>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Generating Payroll...
              </>
            ) : (
              "Generate Payroll"
            )}
          </Button>
        </form>

        {generationResult && (
          <div className="space-y-3 border-t pt-4">
            <h3 className="text-sm font-semibold">
              Generation Summary
            </h3>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border p-3 text-center">
                <p className="text-xl font-semibold text-green-600">
                  {generationResult.generated}
                </p>
                <p className="text-xs text-muted-foreground">
                  Generated
                </p>
              </div>

              <div className="rounded-lg border p-3 text-center">
                <p className="text-xl font-semibold">
                  {generationResult.skipped}
                </p>
                <p className="text-xs text-muted-foreground">
                  Skipped
                </p>
              </div>

              <div className="rounded-lg border p-3 text-center">
                <p className="text-xl font-semibold text-destructive">
                  {generationResult.failed}
                </p>
                <p className="text-xs text-muted-foreground">
                  Failed
                </p>
              </div>
            </div>

            {failedEmployees.length > 0 && (
              <div className="space-y-2">
                <p className="flex items-center gap-2 text-sm font-medium text-destructive">
                  <AlertCircle className="size-4" />
                  Employees with errors
                </p>

                {failedEmployees.map((item, index) => (
                  <div
                    key={`${item.employee}-${index}`}
                    className="rounded-md border p-2 text-xs"
                  >
                    <p className="font-medium">
                      Employee ID: {item.employee}
                    </p>

                    <p className="mt-1 text-muted-foreground">
                      {item.reason}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {skippedEmployees.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium">
                  Skipped employees
                </p>

                {skippedEmployees.map((item, index) => (
                  <div
                    key={`${item.employee}-${index}`}
                    className="rounded-md border p-2 text-xs"
                  >
                    <p className="font-medium">
                      Employee ID: {item.employee}
                    </p>

                    <p className="mt-1 text-muted-foreground">
                      {item.reason}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {generationResult.generated > 0 && (
              <p className="flex items-center gap-2 text-xs text-green-600">
                <CheckCircle2 className="size-4" />
                Generated payroll records are now available in the table.
              </p>
            )}

            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => handleOpenChange(false)}
            >
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default GeneratePayrollDialog;
