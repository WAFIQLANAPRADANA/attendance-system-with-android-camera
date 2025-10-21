import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import ProfileHeader from './components/ProfileHeader';
import PersonalInfoCard from './components/PersonalInfoCard';
import AttendanceStatsCard from './components/AttendanceStatsCard';
import RecentActivityCard from './components/RecentActivityCard';
import SystemPreferencesCard from './components/SystemPreferencesCard';
import LogoutSection from './components/LogoutSection';

const AccountProfileScreen = () => {
  const navigate = useNavigate();
  const [locationStatus, setLocationStatus] = useState('checking');

  // Mock employee data
  const employeeData = {
    pin: "EMP001",
    fullName: "Sari Dewi Kusuma",
    nickname: "Sari",
    unit: "Guru Kelas 5A",
    position: "Guru Kelas",
    gender: "Perempuan",
    workStatus: "Aktif",
    profilePhoto: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
  };

  // Mock attendance statistics
  const attendanceStats = {
    present: 22,
    absent: 1,
    leave: 2,
    sick: 1,
    late: 3
  };

  // Mock recent activities
  const recentActivities = [
    {
      type: 'check-in',
      description: 'Check-in berhasil',
      location: 'Ruang Guru',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
    },
    {
      type: 'check-out',
      description: 'Check-out berhasil',
      location: 'Ruang Guru',
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
    },
    {
      type: 'check-in',
      description: 'Check-in berhasil',
      location: 'Ruang Kelas 5A',
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 - 8 * 60 * 60 * 1000) // 1 day + 8 hours ago
    },
    {
      type: 'leave',
      description: 'Pengajuan cuti disetujui',
      location: 'Sistem',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) // 3 days ago
    },
    {
      type: 'check-in',
      description: 'Check-in berhasil',
      location: 'Ruang Guru',
      timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) // 4 days ago
    }
  ];

  // Mock system preferences
  const [systemPreferences, setSystemPreferences] = useState({
    language: 'id',
    theme: 'light',
    notifications: {
      attendance: true,
      schedule: true,
      system: false
    },
    privacy: {
      shareLocation: true,
      savePhotos: false
    }
  });

  const handleLocationChange = (status, data) => {
    setLocationStatus(status);
  };

  const handlePreferencesChange = (newPreferences) => {
    setSystemPreferences(newPreferences);
    // Here you would typically save to localStorage or send to API
    localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
  };

  const handleLogout = () => {
    // Clear user data and navigate to login
    localStorage.removeItem('userToken');
    localStorage.removeItem('userPreferences');
    navigate('/login-screen');
  };

  // Load preferences from localStorage on mount
  useEffect(() => {
    const savedPreferences = localStorage.getItem('userPreferences');
    if (savedPreferences) {
      try {
        setSystemPreferences(JSON.parse(savedPreferences));
      } catch (error) {
        console.error('Error loading preferences:', error);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <NavigationHeader 
        onLocationChange={handleLocationChange}
        showLocationStatus={true}
      />

      {/* Main Content */}
      <main className="pb-20 px-4 py-6 space-y-6">
        {/* Profile Header */}
        <ProfileHeader employee={employeeData} />

        {/* Personal Information */}
        <PersonalInfoCard employee={employeeData} />

        {/* Two Column Layout for Stats and Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AttendanceStatsCard stats={attendanceStats} />
          <RecentActivityCard activities={recentActivities} />
        </div>

        {/* System Preferences */}
        <SystemPreferencesCard 
          preferences={systemPreferences}
          onPreferencesChange={handlePreferencesChange}
        />

        {/* Logout Section */}
        <LogoutSection onLogout={handleLogout} />
      </main>

      {/* Bottom Navigation */}
      <BottomTabNavigation />
    </div>
  );
};

export default AccountProfileScreen;