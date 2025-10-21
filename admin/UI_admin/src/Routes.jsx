import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ReportsAndAnalytics from './pages/reports-and-analytics';
import DashboardOverview from './pages/dashboard-overview';
import DeviceManagement from './pages/device-management';
import ScheduleManagement from './pages/schedule-management';
import EmployeeManagement from './pages/employee-management';
import LoginAuthentication from './pages/login-authentication';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<DashboardOverview />} />
        <Route path="/reports-and-analytics" element={<ReportsAndAnalytics />} />
        <Route path="/dashboard-overview" element={<DashboardOverview />} />
        <Route path="/device-management" element={<DeviceManagement />} />
        <Route path="/schedule-management" element={<ScheduleManagement />} />
        <Route path="/employee-management" element={<EmployeeManagement />} />
        <Route path="/login-authentication" element={<LoginAuthentication />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
