export interface AdminDashboardResponse {
  stats: {
    total_employees: number;
    total_departments: number;
    absent_today: number;
    leave_today: number;
  };

  attendance_trends: {
    date: string;
    present: number;
    absent: number;
    late: number;
  }[];

  attendance_distribution: {
    status: string;
    count: number;
  }[];

  department_distribution: {
    department: string;
    employees: number;
  }[];

  leave_distribution: {
    status: string;
    count: number;
  }[];

  recent_employees: {
    id: number;
    name: string;
    department: string;
    designation: string;
    joining_date: string;
  }[];
}



export interface IAdminStats {
  total_employees: number;
  total_departments: number;
  absent_today: number;
  leave_today: number;
}

export interface IAttendanceDistributionProps {
  data: {
    status: string;
    count: number;
  }[];
}

export interface IAdminRecentEmployees {
    id: number;
    name: string;
    department: string;
    designation: string;
    joining_date: string;
}