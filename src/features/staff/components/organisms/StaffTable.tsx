
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Search,
  Users,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  FileText,
} from 'lucide-react';

import StaffTicket from './StaffTicket';
import StaffApplicationTicket from './StaffApplicationTicket';

import {
  getStaffList,
  getStaffRoles,
  resendStaffActivation,
  sendStaffPasswordReset,
  getStaffApplications,
  type StaffListItem,
  type StaffRoleOption,
  type StaffApplicationListItem,
  type StaffApplicationStatus,
} from '../../services/staff.service';

export type StaffRole = string;

export type StaffStatus =
  | 'Active'
  | 'Inactive'
  | 'On Leave'
  | 'Probation'
  | 'Suspended';

export interface StaffMember {
  id: string;
  employeeId: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  staffRole: StaffRole;
  designation: string;
  department: string;
  joiningDate: string;
  status: StaffStatus;
  accountStatus: string;
}

interface StaffTableProps {
  staff?: StaffMember[];
  onView?: (staff: StaffMember) => void;
  onEdit?: (staff: StaffMember) => void;
  onDelete?: (staff: StaffMember) => void;
}

type ActiveView = 'staff' | 'partial' | 'pending';

const pageSize = 5;

const statusLabels: Record<string, StaffStatus> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  ON_LEAVE: 'On Leave',
  PROBATION: 'Probation',
  SUSPENDED: 'Suspended',
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

const mapStaff = (member: StaffListItem): StaffMember => ({
  id: member.id,
  employeeId: member.employeeId,
  fullName: [
    member.firstName,
    member.middleName,
    member.lastName,
  ]
    .filter(Boolean)
    .join(' '),
  email: member.user?.officialEmail ?? '',
  mobileNumber: member.contact?.mobileNumber ?? '',
  staffRole: member.staffRole?.name ?? 'Unassigned',
  designation: member.designation,
  department: member.department,
  joiningDate: formatDate(member.joiningDate),
  status: statusLabels[member.employmentStatus] ?? 'Inactive',
  accountStatus: member.user?.status ?? '',
});

export default function StaffTable({
  staff: suppliedStaff,
  onView,
  onEdit,
  onDelete,
}: StaffTableProps) {
  const navigate = useNavigate();

  // Main tab
  const [activeView, setActiveView] = useState<ActiveView>('staff');

  // Staff state
  const [staff, setStaff] = useState<StaffMember[]>(suppliedStaff ?? []);
  const [roles, setRoles] = useState<StaffRoleOption[]>([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [statusFilter, setStatusFilter] = useState('All Status');

  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [isLoading, setIsLoading] = useState(!suppliedStaff);
  const [error, setError] = useState('');
  const [staffRefreshKey, setStaffRefreshKey] = useState(0);

  // Application state
  const [applications, setApplications] = useState<
    StaffApplicationListItem[]
  >([]);

  const [applicationPage, setApplicationPage] = useState(1);
  const [applicationTotal, setApplicationTotal] = useState(0);
  const [applicationTotalPages, setApplicationTotalPages] = useState(1);

  const [isApplicationsLoading, setIsApplicationsLoading] = useState(false);
  const [applicationsError, setApplicationsError] = useState('');
  const [applicationRefreshKey, setApplicationRefreshKey] = useState(0);

  const applicationStatus: StaffApplicationStatus | undefined =
    activeView === 'partial'
      ? 'IN_PROGRESS'
      : activeView === 'pending'
        ? 'PENDING_ACTIVATION'
        : undefined;

  // Fetch available staff roles
  useEffect(() => {
    getStaffRoles()
      .then(setRoles)
      .catch((error) => {
        console.error('Failed to load staff roles:', error);
      });
  }, []);

  // Fetch active staff from backend
  useEffect(() => {
    if (suppliedStaff) {
      setStaff(suppliedStaff);
      setTotal(suppliedStaff.length);
      setTotalPages(1);
      setIsLoading(false);
      return;
    }

    let cancelled = false;

    const fetchStaff = async () => {
      setIsLoading(true);
      setError('');

      try {
        const selectedRole = roles.find(
          (role) => role.name === roleFilter,
        );

        const selectedStatus = Object.entries(statusLabels).find(
          ([, label]) => label === statusFilter,
        )?.[0];

        const response = await getStaffList({
          page: currentPage,
          limit: pageSize,
          search: search.trim() || undefined,
          staffRoleId: selectedRole?.id,
          employmentStatus: selectedStatus,
        });

        if (cancelled) return;

        setStaff(response.data.map(mapStaff));
        setTotal(response.pagination.total);
        setTotalPages(response.pagination.totalPages);
      } catch (err) {
        if (cancelled) return;

        console.error('Failed to fetch staff:', err);
        setError('Unable to load staff records. Please try again.');
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void fetchStaff();

    return () => {
      cancelled = true;
    };
  }, [
    suppliedStaff,
    currentPage,
    search,
    roleFilter,
    statusFilter,
    roles,
    staffRefreshKey,
  ]);

  // Fetch applications for the selected application tab
  useEffect(() => {
    if (!applicationStatus) return;

    let isMounted = true;

    const fetchApplications = async () => {
      try {
        setIsApplicationsLoading(true);
        setApplicationsError('');

        const response = await getStaffApplications({
          page: applicationPage,
          limit: pageSize,
          status: applicationStatus,
        });

        if (!isMounted) return;

        setApplications(response.data);
        setApplicationTotal(response.pagination.total);
        setApplicationTotalPages(response.pagination.totalPages);
      } catch (error) {
        if (!isMounted) return;

        console.error('Failed to fetch applications:', error);

        setApplicationsError(
          error instanceof Error
            ? error.message
            : 'Failed to load onboarding applications.',
        );
      } finally {
        if (isMounted) {
          setIsApplicationsLoading(false);
        }
      }
    };

    void fetchApplications();

    return () => {
      isMounted = false;
    };
  }, [
    applicationStatus,
    applicationPage,
    applicationRefreshKey,
  ]);

  // Tab handler
  const handleTabChange = (view: ActiveView) => {
    setActiveView(view);
    setApplicationPage(1);
    setApplications([]);
    setApplicationTotal(0);
    setApplicationTotalPages(1);
    setApplicationsError('');
  };

  // Staff handlers
  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleRoleChange = (value: string) => {
    setRoleFilter(value);
    setCurrentPage(1);
  };

  const handleStatusChange = (value: string) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    setCurrentPage(Math.min(Math.max(page, 1), Math.max(totalPages, 1)));
  };

  const startItem = total === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, total);

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  );

  const handleResendActivation = async (member: StaffMember) => {
    await resendStaffActivation(member.id);
    window.alert(`Activation email sent to ${member.email}`);
  };

  const handleSendPasswordReset = async (member: StaffMember) => {
    await sendStaffPasswordReset(member.id);
    window.alert(`Password reset email sent to ${member.email}`);
  };

  const isStaffView = activeView === 'staff';
  const isPartialView = activeView === 'partial';

  const applicationHeading = isPartialView
    ? 'Partial Applications'
    : 'Pending Activation';

  const applicationDescription = isPartialView
    ? 'Applicants who have not completed onboarding'
    : 'Staff accounts awaiting password setup';
  const [partialCount, setPartialCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const fetchApplicationCounts = async () => {
      try {
        const [partialResponse, pendingResponse] = await Promise.all([
          getStaffApplications({
            page: 1,
            limit: 1,
            status: 'IN_PROGRESS',
          }),
          getStaffApplications({
            page: 1,
            limit: 1,
            status: 'PENDING_ACTIVATION',
          }),
        ]);

        if (cancelled) return;

        setPartialCount(partialResponse.pagination.total);
        setPendingCount(pendingResponse.pagination.total);
      } catch (error) {
        console.error('Failed to fetch application counts:', error);
      }
    };

    void fetchApplicationCounts();

    return () => {
      cancelled = true;
    };
  }, [applicationRefreshKey]);
  return (
    <div className="w-full space-y-3">
      {/* Main Tabs */}
      <div className="flex w-fit items-stretch overflow-hidden rounded-t-lg border border-dashed border-[#D8CBE6] bg-white">
        <button
          type="button"
          onClick={() => handleTabChange('staff')}
          className={`flex cursor-pointer items-center gap-2 border-r border-[#D8CBE6] px-4 py-2.5 text-xs font-semibold transition ${isStaffView
            ? 'bg-[#6941A5] text-white'
            : 'border-dashed bg-white text-[#81758F] hover:bg-[#F8F5FC] hover:text-[#6941A5]'
            }`}
        >
          Staff Directory
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] ${isStaffView
              ? 'bg-white/20 text-white'
              : 'bg-[#F1EBFA] text-[#6941A5]'
              }`}
          >
            {total}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange('partial')}
          className={`flex cursor-pointer items-center gap-2 border-r border-[#D8CBE6] px-4 py-2.5 text-xs font-semibold transition ${isPartialView
            ? 'bg-[#6941A5] text-white'
            : 'border-dashed bg-white text-[#81758F] hover:bg-[#F8F5FC] hover:text-[#6941A5]'
            }`}
        >
          Partial Applications
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] ${isPartialView
              ? 'bg-white/20 text-white'
              : 'bg-[#F1EBFA] text-[#6941A5]'
              }`}
          >
            {partialCount}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange('pending')}
          className={`flex cursor-pointer items-center gap-2 px-4 py-2.5 text-xs font-semibold transition ${activeView === 'pending'
            ? 'bg-[#6941A5] text-white'
            : 'bg-white text-[#81758F] hover:bg-[#F8F5FC] hover:text-[#6941A5]'
            }`}
        >
          Pending Activation
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] ${activeView === 'pending'
              ? 'bg-white/20 text-white'
              : 'bg-[#F1EBFA] text-[#6941A5]'
              }`}
          >
            {pendingCount}
          </span>
        </button>
      </div>

      {isStaffView ? (
        <>
          {/* Staff Toolbar */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#958AA1]"
              />

              <input
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search by name, ID or contact..."
                className="h-9 w-full rounded border border-[#EAE2F3] bg-white pl-9 pr-3 text-xs text-[#292333] outline-none focus:border-[#6941A5]"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={roleFilter}
                onChange={(e) => handleRoleChange(e.target.value)}
                className="h-9 cursor-pointer rounded border border-[#EAE2F3] bg-white px-3 text-xs text-[#51465E] outline-none focus:border-[#6941A5]"
              >
                <option value="All Roles">All Roles</option>

                {roles.map((role) => (
                  <option key={role.id} value={role.name}>
                    {role.name}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="h-9 cursor-pointer rounded border border-[#EAE2F3] bg-white px-3 text-xs text-[#51465E] outline-none focus:border-[#6941A5]"
              >
                <option value="All Status">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="On Leave">On Leave</option>
                <option value="Probation">Probation</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>
          </div>

          {/* Staff Directory */}
          <div className="overflow-hidden rounded-xl border border-[#EAE2F3] bg-white">
            <div className="flex items-center justify-between border-b border-dashed border-[#DED3E9] bg-[#F8F5FC] px-4 py-2.5">
              <div>
                <h3 className="text-xs font-semibold text-[#292333]">
                  Staff Directory
                </h3>

                <p className="mt-0.5 text-xs text-[#958AA1]">
                  Active employee accounts
                </p>
              </div>

              <span className="rounded-md border border-[#DED3E9] bg-white px-2 py-1 text-xs font-semibold text-[#6941A5]">
                {total} EMPLOYEES
              </span>
            </div>

            <div className="space-y-2.5 bg-[#FBF9FD] p-3">
              {isLoading ? (
                <div className="flex flex-col items-center py-10">
                  <LoaderCircle
                    size={22}
                    className="animate-spin text-[#6941A5]"
                  />

                  <p className="mt-2 text-xs text-[#958AA1]">
                    Loading staff records...
                  </p>
                </div>
              ) : error ? (
                <div className="py-10 text-center">
                  <p className="text-xs font-semibold text-red-600">
                    {error}
                  </p>

                  <button
                    type="button"
                    onClick={() => setStaffRefreshKey((key) => key + 1)}
                    className="mt-2 text-xs font-semibold text-[#6941A5] hover:underline"
                  >
                    Retry
                  </button>
                </div>
              ) : staff.length > 0 ? (
                staff.map((member) => (
                  <StaffTicket
                    key={member.id}
                    member={member}
                    onView={onView}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onResendActivation={handleResendActivation}
                    onSendPasswordReset={handleSendPasswordReset}
                  />
                ))
              ) : (
                <div className="py-10 text-center">
                  <Users
                    size={22}
                    className="mx-auto text-[#B8A9C9]"
                  />

                  <p className="mt-2 text-xs font-semibold text-[#292333]">
                    No staff found
                  </p>

                  <p className="mt-1 text-xs text-[#958AA1]">
                    Try changing your search or filters.
                  </p>
                </div>
              )}
            </div>

            {/* Staff Pagination */}
            <div className="flex flex-col gap-3 border-t border-dashed border-[#DED3E9] px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#958AA1]">
                Showing{' '}
                <span className="font-semibold text-[#51465E]">
                  {startItem}-{endItem}
                </span>{' '}
                of{' '}
                <span className="font-semibold text-[#51465E]">
                  {total}
                </span>{' '}
                employees
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={currentPage <= 1 || totalPages === 0 || isLoading}
                  onClick={() => goToPage(currentPage - 1)}
                  className="flex h-7 items-center gap-1 rounded-md border border-[#EAE2F3] bg-white px-2 text-xs font-medium text-[#6941A5] transition hover:bg-[#F1EBFA] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={13} />
                  Previous
                </button>

                {pageNumbers.map((page) => (
                  <button
                    key={page}
                    type="button"
                    disabled={isLoading}
                    onClick={() => goToPage(page)}
                    className={`h-7 min-w-7 cursor-pointer rounded border px-2 text-xs font-medium transition ${currentPage === page
                      ? 'border-[#6941A5] bg-[#6941A5] text-white'
                      : 'border-[#EAE2F3] bg-white text-[#6941A5] hover:bg-[#F1EBFA]'
                      }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={
                    currentPage >= totalPages ||
                    totalPages === 0 ||
                    isLoading
                  }
                  onClick={() => goToPage(currentPage + 1)}
                  className="flex h-7 items-center gap-1 rounded-md border border-[#EAE2F3] bg-white px-2 text-xs font-medium text-[#6941A5] transition hover:bg-[#F1EBFA] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={13} />
                </button>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Application Heading */}
          <div>
            <h3 className="text-xs font-semibold text-[#292333]">
              {applicationHeading}
            </h3>

            <p className="mt-0.5 text-xs text-[#958AA1]">
              {applicationDescription}
            </p>
          </div>

          {/* Application Tickets */}
          <div className="space-y-2.5 rounded-xl border border-[#EAE2F3] bg-[#FBF9FD] p-3">
            {isApplicationsLoading ? (
              <div className="flex flex-col items-center py-10">
                <LoaderCircle
                  size={22}
                  className="animate-spin text-[#6941A5]"
                />

                <p className="mt-2 text-xs text-[#958AA1]">
                  Loading applications...
                </p>
              </div>
            ) : applicationsError ? (
              <div className="py-10 text-center">
                <p className="text-xs font-semibold text-red-600">
                  {applicationsError}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setApplicationRefreshKey((key) => key + 1)
                  }
                  className="mt-2 text-xs font-semibold text-[#6941A5] hover:underline"
                >
                  Retry
                </button>
              </div>
            ) : applications.length > 0 ? (
              applications.map((application) => (
                <StaffApplicationTicket
                  key={application.id}
                  application={application}
                  onResume={(item) =>
                    navigate(`/staff/add?applicationId=${item.id}`)
                  }
                />
              ))
            ) : (
              <div className="py-10 text-center">
                <FileText
                  size={22}
                  className="mx-auto text-[#B8A9C9]"
                />

                <p className="mt-2 text-xs font-semibold text-[#292333]">
                  {isPartialView
                    ? 'No partial applications'
                    : 'No accounts pending activation'}
                </p>

                <p className="mt-1 text-xs text-[#958AA1]">
                  {isPartialView
                    ? 'Incomplete onboarding applications will appear here.'
                    : 'Staff awaiting account activation will appear here.'}
                </p>
              </div>
            )}
          </div>

          {/* Application Pagination */}
          {applicationTotalPages > 1 && (
            <div className="flex items-center justify-between border-t border-dashed border-[#DED3E9] px-2 py-2">
              <p className="text-xs text-[#958AA1]">
                {applicationTotal} applications
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={
                    applicationPage <= 1 || isApplicationsLoading
                  }
                  onClick={() =>
                    setApplicationPage((page) => page - 1)
                  }
                  className="rounded border border-[#EAE2F3] bg-white px-3 py-1.5 text-xs text-[#6941A5] disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-xs text-[#51465E]">
                  {applicationPage} / {applicationTotalPages}
                </span>

                <button
                  type="button"
                  disabled={
                    applicationPage >= applicationTotalPages ||
                    isApplicationsLoading
                  }
                  onClick={() =>
                    setApplicationPage((page) => page + 1)
                  }
                  className="rounded border border-[#EAE2F3] bg-white px-3 py-1.5 text-xs text-[#6941A5] disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
