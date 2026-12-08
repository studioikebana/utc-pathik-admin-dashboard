
import {
    Clock3,
    FileText,
    ArrowRight,
  } from 'lucide-react';
  
  import type {
    StaffApplicationListItem,
  } from '../../services/staff.service';
  
  interface StaffApplicationTicketProps {
    application: StaffApplicationListItem;
    onResume: (application: StaffApplicationListItem) => void;
  }
  
  const stepTitles = [
    'Personal Information',
    'Contact Information',
    'Address Information',
    'Employment Information',
    'Educational Information',
    'Document Upload',
    'Review & Confirm',
  ];
  
  const getSection = (value: unknown): Record<string, unknown> => {
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      return value as Record<string, unknown>;
    }
  
    return {};
  };
  
  const getString = (value: unknown): string =>
    typeof value === 'string' ? value : '';
  
  const formatDate = (value: string) =>
    new Date(value).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  
  export default function StaffApplicationTicket({
    application,
    onResume,
  }: StaffApplicationTicketProps) {
    const personal = getSection(application.draftData.personal);
    const employment = getSection(application.draftData.employment);
  
    const fullName = [
      personal.firstName,
      personal.middleName,
      personal.lastName,
    ]
      .map(getString)
      .filter(Boolean)
      .join(' ') || 'Unnamed Applicant';
  
    const role =
      getString(employment.staffRole) ||
      getString(employment.designation) ||
      'Role not selected';
  
    const currentStepTitle =
      stepTitles[application.currentStep - 1] ?? 'Unknown Step';
  
    const progress = Math.round(
      (application.completedSteps.length / stepTitles.length) * 100,
    );
  
    return (
      <div className="group relative w-full overflow-hidden rounded border border-dashed border-[#DCCFE9] bg-white transition-all hover:border-[#A88BCB] hover:shadow-[0_2px_8px_rgba(105,65,165,0.06)]">
  
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#EAE2F3] bg-[#F8F5FC] px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <FileText size={13} className="text-[#6941A5]" />
  
            <span className="text-xs font-bold text-[#6941A5]">
              APP-{application.id.slice(-8).toUpperCase()}
            </span>
          </div>
  
          <span className="rounded-sm bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">
            {application.status.replaceAll('_', ' ')}
          </span>
        </div>
  
        {/* Full-width content */}
        <div className="grid w-full grid-cols-1 divide-y divide-dashed divide-[#EAE2F3] sm:grid-cols-[1.2fr_1fr_1fr] sm:divide-x sm:divide-y-0">
  
          {/* Applicant */}
          <div className="flex min-w-0 items-center gap-2.5 px-3 py-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EAE2F3] bg-[#F1EBFA] text-xs font-bold text-[#6941A5]">
              {fullName
                .split(' ')
                .filter(Boolean)
                .map((part) => part[0])
                .slice(0, 2)
                .join('')
                .toUpperCase()}
            </div>
  
            <div className="min-w-0">
              <h4 className="truncate text-xs font-semibold text-[#292333]">
                {fullName}
              </h4>
  
              <p className="mt-0.5 truncate text-xs text-[#958AA1]">
                {role}
              </p>
            </div>
          </div>
  
          {/* Progress */}
          <div className="flex min-w-0 flex-col justify-center px-3 py-2.5">
            <p className="text-xs font-semibold text-[#A99FB2]">
              LAST SAVED STEP
            </p>
  
            <div className="mt-0.5 flex min-w-0 items-center gap-1.5">
  <p className="truncate text-xs font-medium text-[#51465E]">
    {currentStepTitle}
  </p>

  <span className="shrink-0 text-xs text-[#B5AABD]">|</span>

  <p className="shrink-0 text-xs text-[#958AA1]">
    {progress}% completed
  </p>
</div>
           
            <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[#F1EBFA]">
              <div
                className="h-full rounded-full bg-[#6941A5] transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
  
           
          </div>
  
          {/* Updated and action */}
          <div className="flex min-w-0 items-center justify-between gap-2 px-3 py-2.5">
            <div className="min-w-0">
              <p className="flex items-center gap-1 text-xs text-[#958AA1]">
                <Clock3 size={11} />
                Last updated
              </p>
  
              <p className="mt-0.5 truncate text-xs font-medium text-[#51465E]">
                {formatDate(application.updatedAt)}
              </p>
            </div>
  
            <button
              type="button"
              onClick={() => onResume(application)}
              className="flex shrink-0 cursor-pointer items-center gap-1 rounded bg-[#6941A5] px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#58358F]"
            >
              Resume
              <ArrowRight size={12} />
            </button>
          </div>
        </div>
  
        {/* Ticket perforation */}
        <span className="absolute -left-2 top-8 h-3 w-3 rounded-full border border-[#EAE2F3] bg-[#FBF9FD]" />
        <span className="absolute -right-2 top-8 h-3 w-3 rounded-full border border-[#EAE2F3] bg-[#FBF9FD]" />
      </div>
    );
  }
  