
import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarCheck,
  CalendarDays,
  Clock,
  User,
  Settings,
  DollarSign,
  type LucideIcon,
  Wallet,
  ShieldCheck,
  Bell,
} from "lucide-react";

import { UserRole } from "@/types/role-permission";

export interface SidebarItem {
  title: string;
  url: string;
  icon: LucideIcon;
  roles: UserRole[];
}

export interface SidebarGroup {
  title: string;
  items: SidebarItem[];
}

export interface SettingsSidebarItem {
  title: string;
  url: string;
  icon: LucideIcon;
}

export const sidebarData: SidebarGroup[] = [
  {
    title: "Workspace",
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
        roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.EMPLOYEE],
      },
      {
        title: "Employees",
        url: "/dashboard/employees",
        icon: Users,
        roles: [UserRole.ADMIN, UserRole.MANAGER],
      },
      {
        title: "Departments",
        url: "/dashboard/departments",
        icon: Building2,
        roles: [UserRole.ADMIN],
      },
      {
        title: "Attendance",
        url: "/dashboard/attendance",
        icon: CalendarCheck,
        roles: [UserRole.ADMIN, UserRole.MANAGER],
      },
      {
        title: "Leaves",
        url: "/dashboard/leaves",
        icon: CalendarDays,
        roles: [UserRole.ADMIN, UserRole.MANAGER],
      },
      {
        title: "Payroll",
        url: "/dashboard/payroll",
        icon: DollarSign,
        roles: [UserRole.ADMIN, UserRole.MANAGER],
      },
    ],
  },
  {
    title: "Personal",
    items: [
      {
        title: "My Profile",
        url: "/dashboard/my-profile",
        icon: User,
        roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.EMPLOYEE],
      },
      {
        title: "My Attendance",
        url: "/dashboard/my-attendance",
        icon: Clock,
        roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.EMPLOYEE],
      },
      {
        title: "My Leaves",
        url: "/dashboard/my-leaves",
        icon: CalendarDays,
        roles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.EMPLOYEE],
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        title: "Settings",
        url: "/dashboard/settings",
        icon: Settings,
        roles: [UserRole.ADMIN],
      },
    ],
  },
];


export const settingsSidebarData: SettingsSidebarItem[] = [
  {
    title: "Attendance Settings",
    url: "/dashboard/settings/attendance",
    icon: Clock,
  },
  {
    title: "Payroll Settings",
    url: "/dashboard/settings/payroll",
    icon: Wallet,
  },
  {
    title: "Roles & Permissions",
    url: "/dashboard/settings/roles",
    icon: ShieldCheck,
  },
  {
    title: "Notifications",
    url: "/dashboard/settings/notifications",
    icon: Bell,
  },
];
