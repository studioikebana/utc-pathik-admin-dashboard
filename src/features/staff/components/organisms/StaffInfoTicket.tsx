
import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface StaffInfoTicketProps {
  title: string;
  subtitle: string;
  sideLabel: string;
  icon: LucideIcon;
  children: ReactNode;
}

export default function StaffInfoTicket({
  title,
  subtitle,
  sideLabel,
  icon: Icon,
  children,
}: StaffInfoTicketProps) {
  return (
    <section className="overflow-hidden rounded-lg border border-[#E5D9F0] bg-white">
      <div className="flex">

        {/* Ticket Side Strip */}
        <div className="relative flex px-1 shrink-0 flex-col items-center justify-center border-r border-dashed border-[#DCCEEB] bg-[#F8F4FC]">

          {/* Ticket Cut-outs */}
          <div className="absolute -left-[7px] top-[-7px] h-3.5 w-3.5 rounded-full border border-[#E5D9F0] bg-white" />
          <div className="absolute -left-[7px] bottom-[-7px] h-3.5 w-3.5 rounded-full border border-[#E5D9F0] bg-white" />

          <div className="flex flex-col items-center gap-3 py-4">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-[#6941A5] text-white">
              <Icon size={14} />
            </div>

            <span className="rotate-180 text-xs font-bold  text-[#6941A5] [writing-mode:vertical-rl]">
              UTC PATHIK
            </span>

            <div className="h-6 border-l border-dashed border-[#C9B5DF]" />

            <span className="rotate-180 text-xs font-medium tracking-wider text-[#958AA1] [writing-mode:vertical-rl]">
              {sideLabel}
            </span>
          </div>
        </div>

        {/* Main Ticket */}
        <div className="min-w-0 flex-1">

          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-dashed border-[#E5D9F0] bg-[#FBF9FD] px-4 py-2.5">
            <div className="min-w-0">
              <h4 className="text-sm font-semibold text-[#40364D]">
                {title}
              </h4>
              <p className="mt-0.5 text-xs text-[#958AA1]">
                {subtitle}
              </p>
            </div>

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1EBFA] text-[#6941A5]">
              <Icon size={16} />
            </div>
          </div>

          {/* Content */}
          {children}

        </div>
      </div>
    </section>
  );
}
