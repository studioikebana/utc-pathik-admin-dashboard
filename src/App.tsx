
import { useEffect, useRef } from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  Outlet,
} from 'react-router-dom';

import Sidebar from './components/layout/Sidebar';
import DashboardHeader from './components/layout/DashboardHeader';

import LoginPage from './features/auth/pages/LoginPage';

import StaffPage from './features/staff/pages/StaffPage';
import AddStaffPage from './features/staff/pages/AddStaffPage';
import ProtectedRoute from './features/components/ProtectedRoute';

import useAuthStore from './stores/authStore';
import { BusFront } from 'lucide-react';
import StaffDetailsPage from './features/staff/pages/StaffDetailsPage';
import EditStaffPage from './features/staff/pages/EditStaffPage';
import ForgotPasswordPage from './features/auth/pages/ForgotPasswordPage';
import ActivateAccountPage from './features/auth/pages/ActivateAccountPage';
import ResetPasswordPage from './features/auth/pages/ResetPasswordPage';
import StaffProfilePage from './features/staff/pages/StaffProfilePage';


function DashboardLayout() {
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden bg-[#FBF9FD]">
      <Sidebar />

      <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <DashboardHeader />

        <div className="min-h-0 flex-1 overflow-y-auto p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

function App() {
  const initializeAuth = useAuthStore(
    (state) => state.initializeAuth,
  );

  const isInitialized = useAuthStore(
    (state) => state.isInitialized,
  );

  const hasInitialized = useRef(false);

  useEffect(() => {
    if (hasInitialized.current) return;

    hasInitialized.current = true;
    void initializeAuth();
  }, [initializeAuth]);

  return (
    <BrowserRouter>
      {!isInitialized ? (

        <div className="flex h-screen flex-col items-center justify-center bg-[#FBF9FD]">
          <style>{`
    @keyframes circularBus {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes circularRing {
      from { stroke-dashoffset: 283; }
      to { stroke-dashoffset: 0; }
    }

    @keyframes busPulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.08); }
    }

    .circular-bus {
      animation: circularBus 2.5s linear infinite;
    }

    .circular-ring {
      stroke-dasharray: 283;
      stroke-dashoffset: 283;
      animation: circularRing 2.5s linear infinite;
    }

    .bus-center {
      animation: busPulse 1.2s ease-in-out infinite;
    }
  `}</style>

          <div className="relative flex h-24 w-24 items-center justify-center">
            <svg
              className="absolute inset-0 h-full w-full -rotate-90"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#EAE2F3"
                strokeWidth="5"
              />

              <circle
                className="circular-ring"
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#6941A5"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>

            <div className="bus-center flex h-14 w-14 items-center justify-center rounded-full bg-[#F1EBFA]">
              <BusFront size={30} strokeWidth={1.8} className="text-[#6941A5]" />
            </div>

            <div className="circular-bus absolute inset-0">
              <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                <div className="h-3 w-3 rounded-full border-2 border-white bg-[#6941A5] shadow-sm" />
              </div>
            </div>
          </div>

          <p className="mt-7 text-sm font-semibold text-[#6941A5]">
            Preparing your journey
          </p>

          <p className="mt-1 text-xs text-[#958AA1]">
            UTC PATHIK Transport Management
          </p>
        </div>

      ) : (
        <Routes>

          {/* Public Authentication Pages */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/activate-account" element={<ActivateAccountPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          {/* Protected Dashboard Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              {/* Dashboard Home */}
              <Route
                path="/"
                element={<Navigate to="/dashboard" replace />}
              />

              {/* Dashboard */}
              <Route
                path="/dashboard"
                element={
                  <div className="rounded-xl border border-[#EAE2F3] bg-white p-6">
                    <h2 className="text-lg font-semibold text-[#292333]">
                      Dashboard Overview
                    </h2>

                    <p className="mt-1 text-sm text-[#958AA1]">
                      Welcome to UTC PATHIK administration portal.
                    </p>
                  </div>
                }
              />

              {/* Staff Management */}
              {/* Staff Management */}
              <Route path="/staff" element={<StaffPage />} />
              <Route path="/staff/add" element={<AddStaffPage />} />
              <Route path="/staff/:id" element={<StaffDetailsPage />} />
              <Route path="/staff/:id/edit" element={<EditStaffPage />} />
              <Route path="/staff/:id" element={<StaffProfilePage />} />

              {/* Other Modules */}
              <Route
                path="*"
                element={
                  <div className="rounded-xl border border-[#EAE2F3] bg-white p-6">
                    <h2 className="text-lg font-semibold capitalize text-[#292333]">
                      {location.pathname
                        .split('/')
                        .filter(Boolean)
                        .pop()
                        ?.replaceAll('-', ' ') || 'Page'}
                    </h2>

                    <p className="mt-1 text-sm text-[#958AA1]">
                      This module is under development.
                    </p>
                  </div>
                }
              />
            </Route>
          </Route>
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App;
