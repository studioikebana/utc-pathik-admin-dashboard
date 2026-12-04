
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
  return (
    <BrowserRouter>
      <Routes>
        {/* Login */}
        <Route path="/login" element={<LoginPage />} />

        {/* Dashboard Layout */}
        <Route element={<DashboardLayout />}>
          <Route
            path="/"
            element={<Navigate to="/login" replace />}
          />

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
          <Route path="/staff" element={<StaffPage />} />
          <Route path="/staff/add" element={<AddStaffPage />} />

          {/* Other modules */}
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
      </Routes>
    </BrowserRouter>
  );
}

export default App;
