
import {
    ShieldCheck,
    ClipboardList,
    BusFront,
    Building2,
    UserRound,
    Ticket,
    Headset,
  } from 'lucide-react';
  
  import type { LucideIcon } from 'lucide-react';
  
  // --------------------------------------------------
  // STAFF ROLE CONFIGURATION
  // --------------------------------------------------
  
  export const STAFF_ROLES = [
    {
      value: 'Super Admin',
      label: 'Super Admin',
      description: 'Complete application administration and control',
      icon: ShieldCheck,
      canCreateFromStaffPage: false,
      documentRole: 'super_admin',
      designation: 'Super Admin',
      department: 'Administration',
      workLocation: 'HEADQUARTERS',
    },
    {
      value: 'Operations Manager',
      label: 'Operations Manager',
      description: 'Manage routes, schedules and daily operations',
      icon: ClipboardList,
      canCreateFromStaffPage: true,
      documentRole: 'operations_manager',
      designation: 'Operations Manager',
      department: 'Operations',
      workLocation: 'HEADQUARTERS',
    },
    {
      value: 'Fleet Manager',
      label: 'Fleet Manager',
      description: 'Manage company buses and vehicle maintenance',
      icon: BusFront,
      canCreateFromStaffPage: true,
      documentRole: 'fleet_manager',
      designation: 'Fleet Manager',
      department: 'Fleet Management',
      workLocation: 'HEADQUARTERS',
    },
    {
      value: 'Depot Manager',
      label: 'Depot Manager',
      description: 'Manage assigned depot operations',
      icon: Building2,
      canCreateFromStaffPage: true,
      documentRole: 'depot_manager',
      designation: 'Depot Manager',
      department: 'Depot Operations',
      workLocation: 'DEPOT',
    },
    {
      value: 'Driver',
      label: 'Driver',
      description: 'Manage assigned buses and journeys',
      icon: UserRound,
      canCreateFromStaffPage: true,
      documentRole: 'driver',
      designation: 'Bus Driver',
      department: 'Operations',
      workLocation: 'DEPOT',
    },
    {
      value: 'Conductor',
      label: 'Conductor',
      description: 'Manage passengers, tickets and fare collection',
      icon: Ticket,
      canCreateFromStaffPage: true,
      documentRole: 'conductor',
      designation: 'Bus Conductor',
      department: 'Operations',
      workLocation: 'DEPOT',
    },
    {
      value: 'Customer Support Executive',
      label: 'Customer Support Executive',
      description: 'Handle passenger enquiries and complaints',
      icon: Headset,
      canCreateFromStaffPage: true,
      documentRole: 'customer_support',
      designation: 'Customer Support Executive',
      department: 'Customer Support',
      workLocation: 'HEADQUARTERS',
    },
  ] as const satisfies readonly {
    value: string;
    label: string;
    description: string;
    icon: LucideIcon;
    canCreateFromStaffPage: boolean;
    documentRole: string;
    designation: string;
    department: string;
    workLocation: 'HEADQUARTERS' | 'DEPOT' | 'OTHER';
  }[];
  
  // --------------------------------------------------
  // DERIVED STAFF ROLE TYPE
  // --------------------------------------------------
  
  export type StaffRole = (typeof STAFF_ROLES)[number]['value'];
  
  // --------------------------------------------------
  // ROLE LISTS
  // --------------------------------------------------
  
  // All seven roles
  export const ALL_STAFF_ROLES = STAFF_ROLES;
  
  // Roles available in the Add Staff modal
  export const ADDABLE_STAFF_ROLES = STAFF_ROLES.filter(
    (role) => role.canCreateFromStaffPage
  );
  
  // --------------------------------------------------
  // ROLE LOOKUP
  // --------------------------------------------------
  
  export const getStaffRole = (role: StaffRole) =>
    STAFF_ROLES.find((item) => item.value === role);
  