import { CalendarDay } from "@/types/calender-type";

export const mockCalendarDays: CalendarDay[] = [
  {
    date: "2026-11-07",
    day: "Saturday",
    type: "WEEKLY_HOLIDAY",
    holiday_name: "Weekly Holiday",
    description: "Regular weekly office closure.",
  },
  {
    date: "2026-11-14",
    day: "Saturday",
    type: "WEEKLY_HOLIDAY",
    holiday_name: "Weekly Holiday",
    description: "Regular weekly office closure.",
  },
  {
    date: "2026-11-21",
    day: "Saturday",
    type: "WEEKLY_HOLIDAY",
    holiday_name: "Weekly Holiday",
    description: "Regular weekly office closure.",
  },
  {
    date: "2026-11-28",
    day: "Saturday",
    type: "WEEKLY_HOLIDAY",
    holiday_name: "Weekly Holiday",
    description: "Regular weekly office closure.",
  },
  {
    date: "2026-11-10",
    day: "Tuesday",
    type: "PUBLIC_HOLIDAY",
    holiday_name: "Public Holiday",
    description: "Office remains closed in observance of a public holiday.",
  },
  {
    date: "2026-11-18",
    day: "Wednesday",
    type: "COMPANY_HOLIDAY",
    holiday_name: "Company Event",
    description: "Office remains closed for a company-wide event.",
  },
];