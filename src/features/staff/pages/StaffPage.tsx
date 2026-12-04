
import { useState } from 'react';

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
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';

import type { StaffRole } from '../types/staff.types';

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

  const [showAddModal, setShowAddModal] = useState(false);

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
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-[#6941A5] px-4 text-sm font-semibold text-white shadow-sm shadow-[#6941A5]/20 transition hover:bg-[#58358F]"
        >
          <Plus size={16} />
          Add Staff
        </button>

      </div>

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

                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F1EBFA] text-[#6941A5]">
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

              <div className="overflow-hidden rounded-lg border border-dashed border-[#D9CBE8]">

                {staffRoles.map((role, index) => {
                  const RoleIcon = role.icon;

                  return (
                    <div key={role.title}>

                      <button
                        type="button"
                        onClick={() => handleSelectRole(role.title)}
                        className="group flex w-full cursor-pointer items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-[#F8F5FC]"
                      >

                        {/* ROLE ICON */}
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1EBFA] text-[#6941A5] transition-colors group-hover:bg-[#6941A5] group-hover:text-white">
                          <RoleIcon size={17} strokeWidth={1.8} />
                        </div>

                        {/* ROLE DETAILS */}
                        <div className="min-w-0 flex-1">

                          <p className="text-xs font-semibold text-[#40364D] transition-colors group-hover:text-[#6941A5]">
                            {role.title}
                          </p>

                          <p className="mt-0.5 text-[10px] leading-relaxed text-[#958AA1]">
                            {role.description}
                          </p>

                        </div>

                        {/* ARROW */}
                        <ChevronRight
                          size={16}
                          className="shrink-0 text-[#B5AABD] transition-all group-hover:translate-x-0.5 group-hover:text-[#6941A5]"
                        />

                      </button>

                      {/* SEPARATOR */}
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
