
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import {
    Search,
    Bell,
    ChevronDown,
    UserRound,
    Settings,
    LogOut,
    ShieldCheck,
    CheckCheck,
    CalendarDays,
    Ticket,
} from 'lucide-react';

interface DashboardHeaderProps {
    onLogout?: () => void;
}

const pageDetails: Record<string, { title: string; description: string }> = {
    '/dashboard': {
        title: 'Dashboard',
        description: 'Overview of your transport operations',
    },
    '/staff': {
        title: 'Staff Management',
        description: 'Manage administrators and transport staff',
    },
    '/regions': {
        title: 'Regions',
        description: 'Manage transport regions and assignments',
    },
    '/buses': {
        title: 'Buses',
        description: 'Manage your fleet and bus information',
    },
    '/routes': {
        title: 'Routes',
        description: 'Manage routes and regional connections',
    },
    '/stops': {
        title: 'Bus Stops',
        description: 'Manage boarding and destination points',
    },
    '/trips': {
        title: 'Trips & Schedules',
        description: 'Manage trip timings and schedules',
    },
    '/fares': {
        title: 'Fare Management',
        description: 'Configure routes and passenger fares',
    },
    '/bookings': {
        title: 'Bookings',
        description: 'View and manage passenger bookings',
    },
    '/payments': {
        title: 'Payments',
        description: 'Monitor transactions and payment records',
    },
    '/reports': {
        title: 'Reports & Analytics',
        description: 'Track operational performance and insights',
    },
    '/audit-logs': {
        title: 'Audit Logs',
        description: 'Review system activity and changes',
    },
    '/settings': {
        title: 'Settings',
        description: 'Manage your administration preferences',
    },
};

const notifications = [
    {
        id: 1,
        title: 'New booking received',
        description: 'A new passenger booking requires attention.',
        time: '5 minutes ago',
        icon: Ticket,
    },
    {
        id: 2,
        title: 'Upcoming scheduled trip',
        description: 'A scheduled trip is approaching.',
        time: '20 minutes ago',
        icon: CalendarDays,
    },
];

export default function DashboardHeader({
    onLogout,
}: DashboardHeaderProps) {
    const location = useLocation();

    const [search, setSearch] = useState('');
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);

    const currentPage = pageDetails[location.pathname] ?? {
        title: 'Administration',
        description: 'UTC PATHIK Transport Management System',
    };

    const closeDropdowns = () => {
        setShowNotifications(false);
        setShowProfile(false);
    };
    const navigate = useNavigate();

    const handleLogout = () => {
      closeDropdowns();
    
      localStorage.removeItem('utc-pathik-auth');
    
      navigate('/login', { replace: true });
    };
    const [hasUnread, setHasUnread] = useState(true);
    return (
        <header className="relative z-30 flex py-1.5 shrink-0 items-center justify-between border-b border-[#EEE7F4] bg-white px-6">

            {/* LEFT: PAGE INFORMATION */}
            <div className="min-w-0">
                <h1 className="text-sm font-medium text-[#292333]">
                    {currentPage.title}
                </h1>

                <p className=" truncate text-xs font-medium text-[#958AA1]">
                    {currentPage.description}
                </p>
            </div>

            {/* RIGHT: HEADER ACTIONS */}
            <div className="flex shrink-0 items-center gap-3">

                {/* SEARCH */}
                <div className="flex h-9 w-[220px] items-center gap-2 rounded-md border border-[#E8E0EF] bg-[#FBF9FD] px-3 transition-colors focus-within:border-[#B99BD8] focus-within:bg-white">
                    <Search size={15} className="shrink-0 text-[#958AA1]" />

                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search anything..."
                        className="min-w-0 flex-1 bg-transparent text-sm text-[#40364D] outline-none placeholder:text-[#A69AAF]"
                    />

                    <span className="rounded border border-[#E8E0EF] bg-white px-1 py-0.5 text-xs text-[#A69AAF]">
                        /
                    </span>
                </div>

                {/* NOTIFICATIONS */}
                <div className="relative">
                    <button
                        type="button"
                        aria-label="Notifications"
                        aria-expanded={showNotifications}
                        onClick={() => {
                            setShowNotifications(!showNotifications);
                            setShowProfile(false);
                        }}
                        className={[
                            'relative flex h-9 w-9 items-center justify-center rounded-md border transition-colors',
                            showNotifications
                                ? 'border-[#D9CBE8] bg-[#F1EBFA] text-[#6941A5]'
                                : 'border-[#E8E0EF] bg-white text-[#746A80] hover:bg-[#F8F4FC]',
                        ].join(' ')}
                    >
                        <Bell size={17} />

                        <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full border border-white bg-[#D94C58]" />
                    </button>

                    {showNotifications && (
                        <div className="absolute right-0 top-12 w-[320px] overflow-hidden rounded-lg border border-[#E8E0EF] bg-white shadow-xl shadow-[#292333]/10">

                            <div className="flex items-center justify-between border-b border-[#EEE7F4] px-3.5 py-3">
                                <div>
                                    <h3 className="text-sm font-bold text-[#292333]">
                                        Notifications
                                    </h3>
                                    <p className="mt-0.5 text-xs text-[#958AA1]">
                                        {hasUnread ? 'You have 2 new updates' : 'You are all caught up'}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setHasUnread(false)}
                                    className="flex items-center gap-1 text-xs font-semibold text-[#6941A5] hover:text-[#50317F]"
                                >
                                    <CheckCheck size={13} />
                                    Mark all read
                                </button>
                            </div>

                            <div className="divide-y divide-dashed divide-[#EAE2F3]">
                                {notifications.map((notification) => {
                                    const Icon = notification.icon;

                                    return (
                                        <div
                                            key={notification.id}
                                            className="flex gap-3 px-3.5 py-3 transition-colors hover:bg-[#FBF9FD]"
                                        >
                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#F1EBFA] text-[#6941A5]">
                                                <Icon size={15} />
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-semibold text-[#40364D]">
                                                    {notification.title}
                                                </p>

                                                <p className="mt-0.5 text-xs leading-5 text-[#958AA1]">
                                                    {notification.description}
                                                </p>

                                                <p className="mt-1 text-xs font-medium text-[#A69AAF]">
                                                    {notification.time}
                                                </p>
                                            </div>

                                            {hasUnread && (
                                                <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full border border-white bg-[#D94C58]" />
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowNotifications(false)}
                                className="w-full border-t border-[#EEE7F4] px-3 py-2.5 text-center text-xs font-semibold text-[#6941A5] hover:bg-[#FBF9FD]"
                            >
                                Close notifications
                            </button>
                        </div>
                    )}
                </div>

                {/* DIVIDER */}
                <div className="h-8 border-l border-[#EEE7F4]" />

                {/* USER PROFILE */}
                <div className="relative">
                    <button
                        type="button"
                        aria-expanded={showProfile}
                        onClick={() => {
                            setShowProfile(!showProfile);
                            setShowNotifications(false);
                        }}
                        className="flex items-center gap-2.5 rounded-md px-2 py-1.5 transition-colors hover:bg-[#F8F4FC]"
                    >
                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#F1EBFA] text-[#6941A5]">
                            <UserRound size={17} />
                        </div>

                        <div className="hidden text-left sm:block">
                            <p className="text-sm font-semibold text-[#292333]">
                                Admin User
                            </p>
                            <p className="text-xs text-[#958AA1]">
                                Super Admin
                            </p>
                        </div>

                        <ChevronDown
                            size={14}
                            className={[
                                'text-[#958AA1] transition-transform',
                                showProfile ? 'rotate-180' : '',
                            ].join(' ')}
                        />
                    </button>

                    {showProfile && (
                        <div className="absolute right-0 top-12 w-[230px] overflow-hidden rounded-lg border border-[#E8E0EF] bg-white shadow-xl shadow-[#292333]/10">

                            <div className="border-b border-dashed border-[#EAE2F3] p-3.5">
                                <div className="flex items-center gap-2.5">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#F1EBFA] text-[#6941A5]">
                                        <UserRound size={18} />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-bold text-[#292333]">
                                            Admin User
                                        </p>
                                        <p className="truncate text-xs text-[#958AA1]">
                                            admin@utcpathik.in
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-3 flex items-center gap-1.5 rounded bg-[#F8F4FC] px-2 py-1.5">
                                    <ShieldCheck size={13} className="text-[#6941A5]" />
                                    <span className="text-xs font-semibold text-[#6941A5]">
                                        Super Administrator
                                    </span>
                                </div>
                            </div>

                            <div className="p-1.5">
                                <Link
                                    to="/settings"
                                    onClick={closeDropdowns}
                                    className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-[#40364D] transition-colors hover:bg-[#F8F4FC] hover:text-[#6941A5]"
                                >
                                    <UserRound size={15} />
                                    My Profile
                                </Link>

                                <Link
                                    to="/settings"
                                    onClick={closeDropdowns}
                                    className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium text-[#40364D] transition-colors hover:bg-[#F8F4FC] hover:text-[#6941A5]"
                                >
                                    <Settings size={15} />
                                    Account Settings
                                </Link>
                            </div>

                            <div className="border-t border-[#EEE7F4] p-1.5">
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-semibold text-[#D94C58] transition-colors hover:bg-[#FFF5F5]"
                                >
                                    <LogOut size={15} />
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
