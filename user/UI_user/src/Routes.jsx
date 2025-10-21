import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import LoginScreen from './pages/login-screen';
import DashboardScreen from './pages/dashboard-screen';
import ScheduleManagementScreen from './pages/schedule-management-screen';
import CameraAttendanceScreen from './pages/camera-attendance-screen';
import AccountProfileScreen from './pages/account-profile-screen';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AccountProfileScreen />} />
        <Route path="/login-screen" element={<LoginScreen />} />
        <Route path="/dashboard-screen" element={<DashboardScreen />} />
        <Route path="/schedule-management-screen" element={<ScheduleManagementScreen />} />
        <Route path="/camera-attendance-screen" element={<CameraAttendanceScreen />} />
        <Route path="/account-profile-screen" element={<AccountProfileScreen />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
