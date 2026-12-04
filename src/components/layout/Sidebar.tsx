
import { useState } from 'react';
import { NavLink } from 'react-router-dom';

import {
  LayoutDashboard,
  Users,
  MapPinned,
  BusFront,
  Route,
  MapPin,
  CalendarDays,
  IndianRupee,
  Ticket,
  CreditCard,
  BarChart3,
  ScrollText,
  Settings,
  ChevronRight,
  Bus,
  ShieldCheck,
  LogOut,
  UserRound,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

interface MenuItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

const menuSections: MenuSection[] = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    title: 'OPERATIONS',
    items: [
      { label: 'Staff Management', path: '/staff', icon: Users },
      { label: 'Regions', path: '/regions', icon: MapPinned },
      { label: 'Buses', path: '/buses', icon: BusFront },
      { label: 'Routes', path: '/routes', icon: Route },
      { label: 'Bus Stops', path: '/stops', icon: MapPin },
      { label: 'Trips & Schedules', path: '/trips', icon: CalendarDays },
    ],
  },
  {
    title: 'TICKETING',
    items: [
      { label: 'Fare Management', path: '/fares', icon: IndianRupee },
      { label: 'Bookings', path: '/bookings', icon: Ticket },
      { label: 'Payments', path: '/payments', icon: CreditCard },
    ],
  },
  {
    title: 'SYSTEM',
    items: [
      { label: 'Reports & Analytics', path: '/reports', icon: BarChart3 },
      { label: 'Audit Logs', path: '/audit-logs', icon: ScrollText },
      { label: 'Settings', path: '/settings', icon: Settings },
    ],
  },
];

interface FloatingLabel {
  text: string;
  top: number;
}

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [floatingLabel, setFloatingLabel] = useState<FloatingLabel | null>(null);

  const showFloatingLabel = (
    event: React.MouseEvent<HTMLElement>,
    text: string,
  ) => {
    if (!collapsed) return;

    const rect = event.currentTarget.getBoundingClientRect();

    setFloatingLabel({
      text,
      top: rect.top + rect.height / 2,
    });
  };

  const hideFloatingLabel = () => {
    setFloatingLabel(null);
  };

  return (
    <>
      <aside
        onMouseLeave={hideFloatingLabel}
        className={`relative flex h-screen shrink-0 flex-col border-r border-[#EEE7F4] bg-white transition-[width] duration-300 ${
            collapsed ? 'w-[72px]' : 'w-[260px]'
          }`}
      >
        {/* BRAND HEADER */}
       {/* SIDEBAR HEADER */}
<div className="flex h-[61px] shrink-0 items-center border-b border-[#EEE7F4] bg-white px-3">
  <div className="flex min-w-0 items-center gap-2.5">
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#6941A5] shadow-sm">
      <Bus size={20} strokeWidth={2} className="text-white" />
    </div>

    {!collapsed && (
      <div className="min-w-0">
        <h1 className="whitespace-nowrap text-sm font-semibold tracking-wide text-[#292333]">
          UTC PATHIK
        </h1>
        <p className="whitespace-nowrap text-xs font-medium text-[#958AA1]">
          Transport Management
        </p>
      </div>
    )}
  </div>
</div>

{/* SIDEBAR COLLAPSE CHIP */}
<button
  type="button"
  aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
  onClick={() => {
    setCollapsed(!collapsed);
    hideFloatingLabel();
  }}
  className="absolute -right-5 top-1/2 z-50 flex h-20 w-5 cursor-pointer items-center justify-center rounded-r-md rounded-r-0  bg-white text-[#6941A5] shadow-sm transition-all hover:bg-[#F1EBFA] hover:shadow-md"
>
  {collapsed ? (
    <PanelLeftOpen size={16} />
  ) : (
    <PanelLeftClose size={16} />
  )}
</button>

        {/* NAVIGATION */}
        <nav className="min-h-0 flex-1 overflow-y-auto px-2 pb-3 pt-4">
          {menuSections.map((section) => (
            <div key={section.title} className="mb-3">

              {/* SECTION HEADING */}
              {!collapsed && (
                <div className="mb-1.5 flex items-center justify-between px-2">
                  <span className="text-xs font-semibold tracking-wide text-[#958AA1]">
                    {section.title}
                  </span>
                  <div className="w-7 border-t border-dashed border-[#D9CBE8]" />
                </div>
              )}

              {/* MENU GROUP */}
              <div
                className={[
                  'border border-dashed border-[#E8E0EF] bg-white py-1',
                  collapsed ? 'rounded-lg' : 'overflow-hidden rounded-md',
                ].join(' ')}
              >
                {section.items.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.path}>
                      <NavLink
                        to={item.path}
                        onClick={hideFloatingLabel}
                        onMouseEnter={(event) =>
                          showFloatingLabel(event, item.label)
                        }
                        className={({ isActive }) =>
                          [
                            'group relative flex items-center transition-colors duration-150',
                            collapsed
                              ? 'mx-auto h-9 w-9 justify-center rounded-md'
                              : 'gap-2.5 px-2.5 py-1',
                            isActive
                              ? 'bg-[#F1EBFA] text-[#6941A5]'
                              : 'text-[#40364D] hover:bg-[#F8F4FC]',
                          ].join(' ')
                        }
                      >
                        {({ isActive }) => (
                          <>
                            {/* ICON */}
                            <div
                              className={[
                                'flex h-6 w-6 shrink-0 items-center justify-center rounded',
                                isActive
                                  ? 'bg-[#6941A5] text-white'
                                  : 'bg-[#F1EBFA] text-[#6941A5]',
                              ].join(' ')}
                            >
                              <Icon size={14} strokeWidth={2} />
                            </div>

                            {/* LABEL */}
                            {!collapsed && (
                              <>
                                <span
                                  className={[
                                    'flex-1 text-[13px]',
                                    isActive
                                      ? 'font-semibold'
                                      : 'font-medium',
                                  ].join(' ')}
                                >
                                  {item.label}
                                </span>

                                {isActive ? (
                                  <div className="h-1.5 w-1.5 rounded-full bg-[#6941A5]" />
                                ) : (
                                  <ChevronRight
                                    size={13}
                                    className="text-[#B9AFC4] opacity-0 transition-opacity group-hover:opacity-100"
                                  />
                                )}
                              </>
                            )}
                          </>
                        )}
                      </NavLink>

                      {/* TICKET PERFORATION */}
                      {index !== section.items.length - 1 && (
                        <div className="flex items-center">
                          {!collapsed && (
                            <div className="h-2.5 w-1.5 rounded-r-full bg-[#FBF9FD]" />
                          )}

                          <div className="mx-2 flex-1 border-t border-dashed border-[#EAE2F3]" />

                          {!collapsed && (
                            <div className="h-2.5 w-1.5 rounded-l-full bg-[#FBF9FD]" />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* FIXED FOOTER */}
        <div className="shrink-0 border-t border-[#EEE7F4] bg-white px-2 py-3">

          {/* ADMIN PROFILE */}
          <div
            onMouseEnter={(event) =>
              showFloatingLabel(event, 'Admin User • Super Admin')
            }
            className={[
              'mb-2 flex items-center rounded-md border border-dashed border-[#D9CBE8] bg-white',
              collapsed ? 'justify-center border-transparent py-1' : 'gap-2.5 p-2',
            ].join(' ')}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#F1EBFA]">
              <UserRound size={17} className="text-[#6941A5]" />
            </div>

            {!collapsed && (
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1">
                  <p className="truncate text-sm font-semibold text-[#292333]">
                    Admin User
                  </p>
                  <ShieldCheck size={13} className="shrink-0 text-[#299D61]" />
                </div>
                <p className="truncate text-xs text-[#958AA1]">
                  admin@utcpathik.in
                </p>
              </div>
            )}
          </div>

          {/* LOGOUT */}
          <button
            type="button"
            onMouseEnter={(event) =>
              showFloatingLabel(event, 'Logout')
            }
            onClick={hideFloatingLabel}
            className={[
              'group flex w-full items-center rounded-md border border-[#F1DCDD] bg-white transition-colors hover:bg-[#FFF8F8]',
              collapsed ? 'h-9 justify-center' : 'gap-2.5 px-2.5 py-1.5',
            ].join(' ')}
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#FFF0F0]">
              <LogOut size={15} className="text-[#D94C58]" />
            </div>

            {!collapsed && (
              <>
                <span className="flex-1 text-left text-sm font-semibold text-[#D94C58]">
                  Logout
                </span>
                <ChevronRight
                  size={13}
                  className="text-[#D9A3A7] transition-transform group-hover:translate-x-0.5"
                />
              </>
            )}
          </button>

          {/* VERSION */}
          {!collapsed && (
            <div className="mt-2.5 flex items-center justify-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#299D61]" />
              <p className="text-xs font-medium text-[#A69AAF]">
                UTC PATHIK • Version 1.0.0
              </p>
            </div>
          )}
        </div>
      </aside>

      {/* FLOATING TOOLTIP OUTSIDE SIDEBAR */}
      {collapsed && floatingLabel && (
        <div
          className="pointer-events-none fixed z-[100] -translate-y-1/2 whitespace-nowrap rounded-md border border-[#E8E0EF] bg-white px-3 py-2 text-xs font-semibold text-[#40364D] shadow-lg shadow-[#292333]/10"
          style={{
            left: 80,
            top: floatingLabel.top,
          }}
        >
          {floatingLabel.text}

          <span className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-b border-l border-[#E8E0EF] bg-white" />
        </div>
      )}
    </>
  );
}
