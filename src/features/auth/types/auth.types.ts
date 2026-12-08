export interface LoginCredentials {
  identifier: string;
  password: string;
}

export interface AuthRole {
  id: string;
  code: string;
  name: string;
}

export interface StaffRole {
  code: string;
  name: string;
}

export interface AuthUser {
  id: string;
  staffId: string | null;
  officialEmail: string;
  status: string;
  employeeId: string | null;
  staffRole: StaffRole | null;
  roles: AuthRole[];
  permissions: string[];
}

export interface LoginResponse {
  message: string;
  tokenType: string;
  accessToken: string;
  user: AuthUser;
}