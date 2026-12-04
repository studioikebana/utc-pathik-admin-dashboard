
export type { StaffRole } from '../data/staff-roles.data';

export type StaffStatus = 'Active' | 'Pending' | 'Inactive';

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  employeeId: string;
  role: import('../data/staff-roles.data').StaffRole;
  region: string;
  status: StaffStatus;
}
