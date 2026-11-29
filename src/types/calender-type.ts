export type HolidayType =
  | "WEEKLY_HOLIDAY"
  | "PUBLIC_HOLIDAY"
  | "COMPANY_HOLIDAY"
  | "WORKING_DAY";

export interface CalendarDay {
  date: string;
  day: string;
  type: HolidayType;
  holiday_name: string | null;
  description: string | null;
}

export interface CalendarStatsProps {
  workingDays: number;
  weeklyHolidays: number;
  publicHolidays: number;
  companyHolidays: number;
}

export interface CalendarResponse {
  year: number;
  month: number;
  stats: CalendarStatsProps;
  days: CalendarDay[];
}