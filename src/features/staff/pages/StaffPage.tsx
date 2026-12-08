
import { useEffect, useState } from 'react';

import {
  Plus,
  Users,
  X,
  ChevronRight,
  ClipboardList,
  BusFront,
  Building2,
  UserRound,
  Ticket,
  Headset,
  CalendarDays,
  UserCheck,
  UserX,
  CheckCircle2,
  Mail,
  Copy,
  Check,
} from 'lucide-react';

import { useLocation, useNavigate } from 'react-router-dom';

import type { StaffRole } from '../types/staff.types';

import {
  getStaffStats,
  type StaffStats,
} from '../services/staff.service';

import StaffTable from '../components/organisms/StaffTable';
import StatsCards from '../../components/molecules/StatsCards';

interface RegistrationSuccess {
  id: string;
  employeeId: string;
  officialEmail: string;
  activationEmailSent: boolean;
}

const staffRoles: {
  title: StaffRole;
  description: string;
  icon: React.ElementType;
}[] = [
  {
    title: 'Operations Manager',
    description: 'Manage routes, schedules and daily operations',
    icon: ClipboardList,
  },
  {
    title: 'Fleet Manager',
    description: 'Manage company buses and vehicle maintenance',
    icon: BusFront,
  },
  {
    title: 'Depot Manager',
    description: 'Manage assigned depot operations',
    icon: Building2,
  },
  {
    title: 'Driver',
    description: 'Manage assigned buses and journeys',
    icon: UserRound,
  },
  {
    title: 'Conductor',
    description: 'Manage passengers, tickets and fare collection',
    icon: Ticket,
  },
  {
    title: 'Customer Support Executive',
    description: 'Handle passenger enquiries and complaints',
    icon: Headset,
  },
];

function StaffPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [showAddModal, setShowAddModal] = useState(false);

  const [registrationSuccess, setRegistrationSuccess] =
    useState<RegistrationSuccess | null>(
      () => location.state?.registrationSuccess ?? null,
    );

  const [copiedField, setCopiedField] = useState<
    'employeeId' | 'officialEmail' | null
  >(null);

  // Clear navigation state after capturing registration details.
  useEffect(() => {
    if (location.state?.registrationSuccess) {
      navigate(location.pathname, {
        replace: true,
        state: null,
      });
    }
  }, [location, navigate]);

  // Staff statistics
  const [staffStats, setStaffStats] = useState<StaffStats>({
    totalStaff: 0,
    activeStaff: 0,
    onLeaveStaff: 0,
    inactiveStaff: 0,
  });

  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState(false);

  // Fetch staff statistics
  useEffect(() => {
    const fetchStaffStats = async () => {
      try {
        setStatsLoading(true);
        setStatsError(false);

        const data = await getStaffStats();
        setStaffStats(data);
      } catch (error) {
        console.error('Failed to fetch staff statistics:', error);
        setStatsError(true);
      } finally {
        setStatsLoading(false);
      }
    };

    fetchStaffStats();
  }, []);

  // Copy registration details
  const handleCopy = async (
    value: string,
    field: 'employeeId' | 'officialEmail',
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);

      window.setTimeout(() => {
        setCopiedField(null);
      }, 1800);
    } catch (error) {
      console.error('Failed to copy registration detail:', error);
    }
  };

  // Reusable StatsCards data
  const staffStatsCards = [
    {
      title: 'Total Staff',
      value: statsLoading || statsError ? '—' : staffStats.totalStaff,
      description: 'Registered employees',
      icon: Users,
    },
    {
      title: 'Active Staff',
      value: statsLoading || statsError ? '—' : staffStats.activeStaff,
      description: 'Currently active',
      icon: UserCheck,
      iconColor: '#16A34A',
      iconBackground: '#ECFDF3',
    },
    {
      title: 'On Leave',
      value: statsLoading || statsError ? '—' : staffStats.onLeaveStaff,
      description: 'Currently on leave',
      icon: CalendarDays,
      iconColor: '#D97706',
      iconBackground: '#FFFBEB',
    },
    {
      title: 'Inactive Staff',
      value: statsLoading || statsError ? '—' : staffStats.inactiveStaff,
      description: 'Currently inactive',
      icon: UserX,
      iconColor: '#958AA1',
      iconBackground: '#F5F3F7',
    },
  ];

  const handleSelectRole = (role: StaffRole) => {
    setShowAddModal(false);

    navigate('/staff/add', {
      state: { role },
    });
  };

  return (
    <div className="space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#958AA1]">
            <span>Administration</span>
            <span>/</span>
            <span className="text-[#6941A5]">
              Staff Management
            </span>
          </div>

          <h1 className="mt-2 text-xl font-semibold tracking-tight text-[#292333]">
            Staff Management
          </h1>

          <p className="mt-1 text-sm text-[#958AA1]">
            Register and manage company staff members.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="flex cursor-pointer items-center justify-center gap-2 rounded bg-[#6941A5] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#6941A5]/20 transition hover:bg-[#58358F]"
        >
          <Plus size={16} />
          Add Staff
        </button>
      </div>

      {/* REGISTRATION SUCCESS */}
   
{registrationSuccess && (
  <div className="fixed bottom-5 right-5 z-[100] w-[calc(100%-2.5rem)] max-w-[390px] animate-in slide-in-from-bottom-4 fade-in duration-300">
    <section
      role="status"
      className="relative overflow-hidden rounded-lg border border-[#D8CBE6] bg-white shadow-[0_12px_40px_rgba(41,35,51,0.16)]"
    >
      {/* TOP TICKET HEADER */}
      <div className="flex items-start justify-between gap-3 border-b border-dashed border-[#D8CBE6] bg-[#F8F5FC] px-3.5 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 size={17} />
          </div>

          <div>
            <h2 className="text-xs font-bold text-[#292333]">
              Staff registered successfully
            </h2>
            <p className="mt-0.5 text-[10px] text-[#958AA1]">
              Staff account created successfully.
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={() => setRegistrationSuccess(null)}
          className="rounded p-1 text-[#958AA1] transition hover:bg-[#EEE7F4] hover:text-[#6941A5]"
        >
          <X size={15} />
        </button>
      </div>

      {/* TICKET DETAILS */}
      <div className="grid grid-cols-1 divide-y divide-dashed divide-[#D8CBE6]">
        <div className="min-w-0 px-3.5 py-2">
          <p className="text-[9px] font-semibold uppercase tracking-wider text-[#958AA1]">
            Employee ID
          </p>

          <div className=" flex items-center justify-between gap-1">
            <p className="truncate text-xs font-semibold text-[#292333]">
              {registrationSuccess.employeeId}
            </p>

            <button
              type="button"
              aria-label="Copy employee ID"
              onClick={() =>
                handleCopy(registrationSuccess.employeeId, 'employeeId')
              }
              className="shrink-0 rounded p-1 text-[#958AA1] hover:bg-[#F1EBFA] hover:text-[#6941A5]"
            >
              {copiedField === 'employeeId' ? (
                <Check size={13} />
              ) : (
                <Copy size={13} />
              )}
            </button>
          </div>
        </div>

        <div className="min-w-0 px-3.5 py-3">
          <p className="text-[9px] font-semibold uppercase tracking-wider text-[#958AA1]">
            Official Email
          </p>

          <div className=" flex items-center justify-between gap-1">
          <p className="truncate text-xs font-semibold text-[#292333]">
              {registrationSuccess.officialEmail}
            </p>

            <button
              type="button"
              aria-label="Copy official email"
              onClick={() =>
                handleCopy(registrationSuccess.officialEmail, 'officialEmail')
              }
              className="shrink-0 rounded p-1 text-[#958AA1] hover:bg-[#F1EBFA] hover:text-[#6941A5]"
            >
              {copiedField === 'officialEmail' ? (
                <Check size={13} />
              ) : (
                <Copy size={13} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ACTIVATION STATUS */}
      <div className="flex items-start gap-2 border-t border-dashed border-[#D8CBE6] px-3.5 py-3">
        <Mail size={14} className="mt-0.5 shrink-0 text-[#6941A5]" />

        <p className="text-[10px] leading-relaxed text-[#62576F]">
          {registrationSuccess.activationEmailSent ? (
            <>
              <span className="font-semibold text-emerald-700">
                Activation email sent.
              </span>{' '}
              The staff member can now activate their account.
            </>
          ) : (
            <>
              <span className="font-semibold text-amber-700">
                Activation email not sent.
              </span>{' '}
              You can resend it from Staff Management.
            </>
          )}
        </p>
      </div>

      {/* TICKET PERFORATION */}
      <div className="absolute -left-2 bottom-[47px] h-4 w-4 rounded-full border border-[#D8CBE6] bg-[#FBF9FD]" />
      <div className="absolute -right-2 bottom-[47px] h-4 w-4 rounded-full border border-[#D8CBE6] bg-[#FBF9FD]" />
    </section>
  </div>
)}


      {/* STAFF STATISTICS */}
      <StatsCards stats={staffStatsCards} columns={4} />

      {/* STAFF DIRECTORY */}
    {/* STAFF DIRECTORY */}
    <StaffTable
  onView={(staff) => navigate(`/staff/${staff.id}`)}
  onEdit={(staff) => navigate(`/staff/${staff.id}/edit`)}
/>

      {/* ADD STAFF ROLE SELECTION MODAL */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292333]/30 px-4 backdrop-blur-[2px]"
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="w-full max-w-[430px] overflow-hidden rounded-xl border border-[#EAE2F3] bg-white shadow-[0_20px_60px_rgba(41,35,51,0.16)]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* MODAL HEADER */}
            <div className="flex items-center justify-between border-b border-[#EEE7F4] px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded bg-[#F1EBFA] text-[#6941A5]">
                  <Users size={17} />
                </div>

                <div>
                  <h2 className="text-sm font-semibold text-[#292333]">
                    Add New Staff
                  </h2>

                  <p className="mt-0.5 text-[11px] text-[#958AA1]">
                    Select a staff role to continue registration.
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setShowAddModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-md text-[#958AA1] transition hover:bg-[#F8F4FC] hover:text-[#6941A5]"
              >
                <X size={16} />
              </button>
            </div>

            {/* ROLE SELECTION */}
            <div className="px-4 py-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#958AA1]">
                  Available Staff Roles
                </span>

                <span className="text-[10px] font-medium text-[#B5AABD]">
                  {staffRoles.length} Roles
                </span>
              </div>

              <div className="overflow-hidden rounded border border-dashed border-[#D9CBE8]">
                {staffRoles.map((role, index) => {
                  const RoleIcon = role.icon;

                  return (
                    <div key={role.title}>
                      <button
                        type="button"
                        onClick={() => handleSelectRole(role.title)}
                        className="group flex w-full cursor-pointer items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-[#F8F5FC]"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#F1EBFA] text-[#6941A5] transition-colors group-hover:bg-[#6941A5] group-hover:text-white">
                          <RoleIcon size={17} strokeWidth={1.8} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#40364D] transition-colors group-hover:text-[#6941A5]">
                            {role.title}
                          </p>

                          <p className="mt-0.5 text-[10px] leading-relaxed text-[#958AA1]">
                            {role.description}
                          </p>
                        </div>

                        <ChevronRight
                          size={16}
                          className="shrink-0 text-[#B5AABD] transition-all group-hover:translate-x-0.5 group-hover:text-[#6941A5]"
                        />
                      </button>

                      {index !== staffRoles.length - 1 && (
                        <div className="mx-3 border-t border-dashed border-[#EAE2F3]" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* MODAL FOOTER */}
            <div className="flex items-center justify-between border-t border-[#EEE7F4] bg-[#FBF9FD] px-4 py-3">
              <p className="text-[10px] text-[#958AA1]">
                Select a role to begin registration.
              </p>

              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-md px-3 py-1.5 text-[11px] font-semibold text-[#6941A5] transition hover:bg-[#F1EBFA]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StaffPage;
