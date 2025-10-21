import React, { useState, useEffect } from "react";
import NavigationHeader from "../../components/ui/NavigationHeader";
import BottomTabNavigation from "../../components/ui/BottomTabNavigation";
import AttendanceSummaryCard from "./components/AttendanceSummaryCard";
import MonthlyAttendanceChart from "./components/MonthlyAttendanceChart";
import CameraAttendanceButton from "./components/CameraAttendanceButton";
import TodayAttendanceTable from "./components/TodayAttendanceTable";
import DataSyncIndicator from "./components/DataSyncIndicator";

const DashboardScreen = () => {
  const [locationStatus, setLocationStatus] = useState("checking");
  const [refreshing, setRefreshing] = useState(false);

  const attendanceSummary = [
    { title: "Hadir", count: 142, icon: "CheckCircle", color: "text-success" },
    { title: "Izin", count: 8, icon: "Calendar", color: "text-primary" },
    { title: "Sakit", count: 5, icon: "Heart", color: "text-warning" },
    { title: "Alpha", count: 2, icon: "XCircle", color: "text-error" },
    { title: "Terlambat", count: 12, icon: "Clock", color: "text-secondary" },
  ];

  const handleLocationChange = (status, data) => {
    setLocationStatus(status);
    console.log("Location status changed:", status, data);
  };

  const handlePullToRefresh = async () => {
    setRefreshing(true);

    try {
      // Simulate data refresh
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Refresh location status
      handleLocationChange("checking");

      console.log("Dashboard data refreshed");
    } catch (error) {
      console.error("Refresh failed:", error);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    // Set up pull-to-refresh gesture
    let startY = 0;
    let currentY = 0;
    let pulling = false;

    const handleTouchStart = (e) => {
      if (window.scrollY === 0) {
        startY = e?.touches?.[0]?.clientY;
        pulling = true;
      }
    };

    const handleTouchMove = (e) => {
      if (!pulling) return;

      currentY = e?.touches?.[0]?.clientY;
      const pullDistance = currentY - startY;

      if (pullDistance > 100 && !refreshing) {
        handlePullToRefresh();
        pulling = false;
      }
    };

    const handleTouchEnd = () => {
      pulling = false;
    };

    document.addEventListener("touchstart", handleTouchStart);
    document.addEventListener("touchmove", handleTouchMove);
    document.addEventListener("touchend", handleTouchEnd);

    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [refreshing]);

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader
        onLocationChange={handleLocationChange}
        showLocationStatus={true}
      />
      <main className="px-4 pb-20 space-y-6">
        {/* Pull to refresh indicator */}
        {refreshing && (
          <div className="fixed z-40 transform -translate-x-1/2 top-16 left-1/2">
            <div className="px-4 py-2 text-sm font-medium rounded-full bg-primary text-primary-foreground">
              Memperbarui data...
            </div>
          </div>
        )}

        {/* Attendance Summary Cards */}
        <section className="pt-4">
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Ringkasan Kehadiran
          </h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
            {attendanceSummary?.map((item, index) => (
              <AttendanceSummaryCard
                key={index}
                title={item?.title}
                count={item?.count}
                icon={item?.icon}
                color={item?.color}
                className="hover:scale-105 transition-spring"
              />
            ))}
          </div>
        </section>

        {/* Monthly Attendance Chart */}
        <section>
          <MonthlyAttendanceChart className="hover:shadow-elevated transition-smooth" />
        </section>

        {/* Today's Attendance Table */}
        <section>
          <TodayAttendanceTable className="hover:shadow-elevated transition-smooth" />
        </section>

        {/* Data Synchronization Indicator */}
        <section>
          <DataSyncIndicator className="hover:shadow-elevated transition-smooth" />
        </section>

        {/* Spacing for floating camera button */}
        <div className="h-20"></div>
      </main>
      {/* Floating Camera Button */}
      <CameraAttendanceButton
        locationStatus={locationStatus}
        onLocationChange={handleLocationChange}
      />
      {/* Bottom Navigation */}
      <BottomTabNavigation />
    </div>
  );
};

export default DashboardScreen;
