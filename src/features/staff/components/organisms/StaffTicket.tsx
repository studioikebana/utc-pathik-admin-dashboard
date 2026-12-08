
import { useState } from 'react';
import {
  Eye,
  Pencil,
  Trash2,
  Mail,
  KeyRound,
  LoaderCircle,
} from 'lucide-react';

import type { StaffMember } from './StaffTable';

interface StaffTicketProps {
  member: StaffMember;
  onView?: (staff: StaffMember) => void;
  onEdit?: (staff: StaffMember) => void;
  onDelete?: (staff: StaffMember) => void;
  onResendActivation?: (staff: StaffMember) => Promise<void>;
  onSendPasswordReset?: (staff: StaffMember) => Promise<void>;
}

export default function StaffTicket({
  member,
  onView,
  onEdit,
  onDelete,
  onResendActivation,
  onSendPasswordReset,
}: StaffTicketProps) {
  const [isSending, setIsSending] = useState(false);

  const initials = member.fullName
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const isPendingActivation =
    member.accountStatus === 'PENDING_ACTIVATION';

  const isActiveAccount = member.accountStatus === 'ACTIVE';

  const showAccountAction =
    isPendingActivation || isActiveAccount;

  const handleAccountAction = async () => {
    if (isSending || !showAccountAction) return;

    const confirmed = window.confirm(
      isPendingActivation
        ? `Resend the account activation link to ${member.email}?`
        : `Send a password reset link to ${member.email}?`,
    );

    if (!confirmed) return;

    setIsSending(true);

    try {
      if (isPendingActivation) {
        await onResendActivation?.(member);
        window.alert(`Activation email sent to ${member.email}`);
      } else {
        await onSendPasswordReset?.(member);
        window.alert(`Password reset email sent to ${member.email}`);
      }
    } catch (error) {
      console.error('Account recovery action failed:', error);

      window.alert(
        isPendingActivation
          ? 'Unable to resend activation email. Please try again.'
          : 'Unable to send password reset email. Please try again.',
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="group relative overflow-hidden rounded border border-dashed border-[#DCCFE9] bg-white transition-all hover:border-[#A88BCB] hover:shadow-[0_2px_10px_rgba(105,65,165,0.06)]">

      {/* Ticket Header */}
      <div className="flex items-center justify-between border-b border-dashed border-[#EAE2F3] bg-[#F8F5FC] px-3.5 py-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-xs font-bold tracking-wide text-[#6941A5]">
            {member.employeeId}
          </span>

          <span className="h-3 border-l border-[#DCCFE9]" />

          <span className="text-xs font-medium text-[#81758D]">
            {member.department}
          </span>
        </div>

        <span className="rounded-sm bg-white px-2 py-1 text-xs font-medium text-[#6941A5]">
          {member.staffRole}
        </span>
      </div>

      {/* Ticket Content */}
      <div className="grid grid-cols-1 items-center gap-3 px-3.5 py-2.5 sm:grid-cols-2 lg:grid-cols-[minmax(210px,1.7fr)_minmax(130px,1fr)_minmax(130px,1fr)_minmax(105px,0.85fr)_minmax(85px,0.7fr)_auto] lg:gap-3">

        {/* Employee */}
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EAE2F3] bg-[#F1EBFA] text-xs font-bold text-[#6941A5]">
            {initials || '?'}
          </div>

          <div className="min-w-0">
            <h4 className="truncate text-xs font-semibold text-[#292333]">
              {member.fullName}
            </h4>

            <p className="mt-0.5 truncate text-xs text-[#958AA1]">
              {member.email}
            </p>
          </div>
        </div>

        {/* Contact */}
        <div className="min-w-0 lg:border-l lg:border-dashed lg:border-[#DCCFE9] lg:pl-3">
          <p className="text-xs font-semibold text-[#A99FB2]">
            Contact Number
          </p>

          <p className="mt-1 truncate text-xs font-medium text-[#51465E]">
            {member.mobileNumber || '—'}
          </p>
        </div>

        {/* Designation */}
        <div className="min-w-0 lg:border-l lg:border-dashed lg:border-[#DCCFE9] lg:pl-3">
          <p className="text-xs font-semibold text-[#A99FB2]">
            Designation
          </p>

          <p className="mt-1 truncate text-xs font-medium text-[#51465E]">
            {member.designation}
          </p>
        </div>

        {/* Joining Date */}
        <div className="min-w-0 lg:border-l lg:border-dashed lg:border-[#DCCFE9] lg:pl-3">
          <p className="text-xs font-semibold text-[#A99FB2]">
            Joining Date
          </p>

          <p className="mt-1 whitespace-nowrap text-xs font-medium text-[#51465E]">
            {member.joiningDate}
          </p>
        </div>

        {/* Employment Status */}
        <div className="min-w-0 lg:border-l lg:border-dashed lg:border-[#DCCFE9] lg:pl-3">
          <p className="text-xs font-semibold text-[#A99FB2]">
            Status
          </p>

          <div className="mt-1 flex items-center gap-1.5">
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                member.status === 'Active'
                  ? 'bg-emerald-500'
                  : member.status === 'Inactive'
                    ? 'bg-gray-400'
                    : 'bg-amber-500'
              }`}
            />

            <span className="whitespace-nowrap text-xs font-medium text-[#51465E]">
              {member.status}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-0.5 border-t border-dashed border-[#EAE2F3] pt-2 sm:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0 lg:pl-2 lg:pt-0">

          {/* View */}
          <button
            type="button"
            title="View staff"
            onClick={() => onView?.(member)}
            className="cursor-pointer rounded p-1.5 text-[#958AA1] transition hover:bg-[#F1EBFA] hover:text-[#6941A5]"
          >
            <Eye size={14} />
          </button>

          {/* Edit */}
          <button
            type="button"
            title="Edit staff"
            onClick={() => onEdit?.(member)}
            className="cursor-pointer rounded p-1.5 text-[#958AA1] transition hover:bg-[#F1EBFA] hover:text-[#6941A5]"
          >
            <Pencil size={14} />
          </button>

          {/* Delete */}
          <button
            type="button"
            title="Delete staff"
            onClick={() => onDelete?.(member)}
            className="cursor-pointer rounded p-1.5 text-[#958AA1] transition hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={14} />
          </button>

          {/* Account Recovery */}
          {showAccountAction && (
            <>
              <span className="mx-1 h-5 border-l border-dashed border-[#DCCFE9]" />

              <button
                type="button"
                title={
                  isPendingActivation
                    ? 'Resend activation email'
                    : 'Send password reset email'
                }
                aria-label={
                  isPendingActivation
                    ? 'Resend activation email'
                    : 'Send password reset email'
                }
                disabled={isSending}
                onClick={handleAccountAction}
                className={`cursor-pointer rounded p-1.5 transition disabled:cursor-not-allowed disabled:opacity-50 ${
                  isPendingActivation
                    ? 'text-[#B7791F] hover:bg-amber-50 hover:text-[#975A16]'
                    : 'text-[#6941A5] hover:bg-[#F1EBFA]'
                }`}
              >
                {isSending ? (
                  <LoaderCircle
                    size={14}
                    className="animate-spin"
                  />
                ) : isPendingActivation ? (
                  <Mail size={14} />
                ) : (
                  <KeyRound size={14} />
                )}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Ticket Perforation */}
      <span className="absolute -left-2 top-[35px] h-3.5 w-3.5 rounded-full border border-[#EAE2F3] bg-[#FBF9FD]" />

      <span className="absolute -right-2 top-[35px] h-3.5 w-3.5 rounded-full border border-[#EAE2F3] bg-[#FBF9FD]" />
    </div>
  );
}
