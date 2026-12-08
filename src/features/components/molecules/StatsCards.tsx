
import type { LucideIcon } from 'lucide-react';

export interface StatItem {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  iconColor?: string;
  iconBackground?: string;
}

interface StatsCardsProps {
  stats: StatItem[];
  columns?: 2 | 3 | 4;
}

const columnStyles = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-2 lg:grid-cols-4',
};



export default function StatsCards({
  stats,
  columns = 4,
}: StatsCardsProps) {
 
return (
    <div className={`grid ${columnStyles[columns]} gap-3`}>
      {stats.map((stat) => {
        const Icon = stat.icon;
  
        return (
          <div
            key={stat.title}
            className="relative flex min-h-[76px] overflow-hidden rounded-lg border border-dashed border-[#DCCFE9] bg-white"
          >
            {/* Left icon section */}
            <div className="relative flex w-[68px] shrink-0 items-center justify-center border-r border-dashed border-[#DCCFE9] bg-[#F8F5FC]">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-md"
                style={{
                  color: stat.iconColor ?? '#6941A5',
                  backgroundColor: stat.iconBackground ?? '#F1EBFA',
                }}
              >
                <Icon size={18} strokeWidth={1.8} />
              </div>
  
              {/* Ticket cutouts */}
              <span className="absolute -right-[7px] -top-[7px] h-3.5 w-3.5 rounded-full border border-[#DCCFE9] bg-[#FBF9FD]" />
              <span className="absolute -bottom-[7px] -right-[7px] h-3.5 w-3.5 rounded-full border border-[#DCCFE9] bg-[#FBF9FD]" />
            </div>
  
            {/* Right information section */}
            <div className="flex min-w-0 flex-1 flex-col justify-center px-3 py-2">
              <p className="truncate text-xs font-semibold text-[#81758D]">
                {stat.title}
              </p>
  
              <span className="mt-0.5 text-xl font-bold leading-none text-[#6941A5]">
                {stat.value}
              </span>
  
              {stat.description && (
                <p className="mt-1 truncate text-xs text-[#A197AA]">
                  {stat.description}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
  
}
