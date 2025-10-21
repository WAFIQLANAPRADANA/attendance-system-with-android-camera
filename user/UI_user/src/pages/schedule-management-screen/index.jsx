import React, { useState, useEffect } from 'react';
import NavigationHeader from '../../components/ui/NavigationHeader';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import ScheduleCard from './components/ScheduleCard';
import ScheduleFilters from './components/ScheduleFilters';
import ScheduleStats from './components/ScheduleStats';
import EmptyScheduleState from './components/EmptyScheduleState';
import Icon from '../../components/AppIcon';

const ScheduleManagementScreen = () => {
  const [schedules, setSchedules] = useState([]);
  const [filteredSchedules, setFilteredSchedules] = useState([]);
  const [filters, setFilters] = useState({
    status: 'all',
    period: 'all',
    search: ''
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [locationStatus, setLocationStatus] = useState('unknown');

  // Mock schedule data
  const mockSchedules = [
    {
      id: 1,
      title: "Jadwal Reguler Senin-Jumat",
      startTime: "07:30",
      endTime: "15:30",
      totalHours: 8,
      isActive: true,
      timezone: "WIB",
      activeDays: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
      breakTimes: [
        {
          name: "Istirahat Pagi",
          startTime: "09:30",
          endTime: "09:45"
        },
        {
          name: "Istirahat Siang",
          startTime: "12:00",
          endTime: "13:00"
        }
      ],
      instructions: `Jadwal kerja reguler untuk hari kerja. Pastikan untuk melakukan absensi tepat waktu dan mengikuti protokol kehadiran sekolah.\n\nJangan lupa untuk mengaktifkan lokasi saat melakukan absensi.`,
      effectiveFrom: "2024-01-01",
      effectiveTo: null
    },
    {
      id: 2,
      title: "Jadwal Weekend - Sabtu",
      startTime: "08:00",
      endTime: "12:00",
      totalHours: 4,
      isActive: true,
      timezone: "WIB",
      activeDays: ["Sabtu"],
      breakTimes: [
        {
          name: "Istirahat Singkat",
          startTime: "10:00",
          endTime: "10:15"
        }
      ],
      instructions: "Jadwal khusus untuk hari Sabtu dengan durasi kerja yang lebih singkat. Fokus pada kegiatan ekstrakurikuler dan pembersihan.",
      effectiveFrom: "2024-01-01",
      effectiveTo: null
    },
    {
      id: 3,
      title: "Jadwal Ujian Semester",
      startTime: "07:00",
      endTime: "16:00",
      totalHours: 9,
      isActive: false,
      timezone: "WIB",
      activeDays: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
      breakTimes: [
        {
          name: "Istirahat Pagi",
          startTime: "09:00",
          endTime: "09:15"
        },
        {
          name: "Istirahat Siang",
          startTime: "12:00",
          endTime: "13:00"
        },
        {
          name: "Istirahat Sore",
          startTime: "15:00",
          endTime: "15:15"
        }
      ],
      instructions: `Jadwal khusus selama periode ujian semester. Jam kerja diperpanjang untuk mengawasi ujian dan membantu persiapan.\n\nPastikan untuk koordinasi dengan pengawas ujian lainnya.`,
      effectiveFrom: "2024-06-01",
      effectiveTo: "2024-06-30"
    },
    {
      id: 4,
      title: "Jadwal Libur Sekolah",
      startTime: "08:00",
      endTime: "14:00",
      totalHours: 6,
      isActive: false,
      timezone: "WIB",
      activeDays: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
      breakTimes: [
        {
          name: "Istirahat Siang",
          startTime: "12:00",
          endTime: "12:30"
        }
      ],
      instructions: "Jadwal selama masa libur sekolah. Fokus pada maintenance, pelatihan staff, dan persiapan semester baru.",
      effectiveFrom: "2024-07-01",
      effectiveTo: "2024-07-31"
    }
  ];

  useEffect(() => {
    loadSchedules();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [schedules, filters]);

  const loadSchedules = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSchedules(mockSchedules);
    } catch (error) {
      console.error('Error loading schedules:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setSchedules([...mockSchedules]);
    } catch (error) {
      console.error('Error refreshing schedules:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...schedules];

    // Status filter
    if (filters?.status === 'active') {
      filtered = filtered?.filter(schedule => schedule?.isActive);
    } else if (filters?.status === 'inactive') {
      filtered = filtered?.filter(schedule => !schedule?.isActive);
    }

    // Period filter
    const now = new Date();
    if (filters?.period !== 'all') {
      // For demo purposes, we'll keep all schedules for period filtering
      // In real implementation, this would filter based on effective dates
    }

    // Search filter
    if (filters?.search) {
      const searchTerm = filters?.search?.toLowerCase();
      filtered = filtered?.filter(schedule =>
        schedule?.title?.toLowerCase()?.includes(searchTerm) ||
        `${schedule?.startTime}-${schedule?.endTime}`?.includes(searchTerm)
      );
    }

    // Sort: Active schedules first, then by title
    filtered?.sort((a, b) => {
      if (a?.isActive && !b?.isActive) return -1;
      if (!a?.isActive && b?.isActive) return 1;
      return a?.title?.localeCompare(b?.title);
    });

    setFilteredSchedules(filtered);
  };

  const handleLocationChange = (status, data) => {
    setLocationStatus(status);
  };

  const handleClearFilters = () => {
    setFilters({
      status: 'all',
      period: 'all',
      search: ''
    });
  };

  const hasActiveFilters = filters?.status !== 'all' || filters?.period !== 'all' || filters?.search;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationHeader 
          onLocationChange={handleLocationChange}
          showLocationStatus={true}
        />
        <main className="pb-20 px-4 py-6">
          <div className="max-w-6xl mx-auto">
            {/* Loading skeleton */}
            <div className="space-y-6">
              <div className="h-32 bg-muted rounded-lg animate-pulse"></div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[...Array(4)]?.map((_, i) => (
                  <div key={i} className="h-24 bg-muted rounded-lg animate-pulse"></div>
                ))}
              </div>
              <div className="space-y-4">
                {[...Array(3)]?.map((_, i) => (
                  <div key={i} className="h-48 bg-muted rounded-lg animate-pulse"></div>
                ))}
              </div>
            </div>
          </div>
        </main>
        <BottomTabNavigation />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader 
        onLocationChange={handleLocationChange}
        showLocationStatus={true}
      />
      <main className="pb-20 px-4 py-6">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Page Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Manajemen Jadwal Kerja
            </h1>
            <p className="text-muted-foreground">
              Kelola dan lihat jadwal kerja Anda dengan mudah
            </p>
          </div>

          {/* Schedule Statistics */}
          <ScheduleStats schedules={schedules} />

          {/* Filters */}
          <ScheduleFilters
            filters={filters}
            onFiltersChange={setFilters}
            onRefresh={handleRefresh}
            isRefreshing={isRefreshing}
          />

          {/* Schedule List */}
          {filteredSchedules?.length === 0 ? (
            <EmptyScheduleState
              hasFilters={hasActiveFilters}
              onClearFilters={handleClearFilters}
              onRefresh={handleRefresh}
            />
          ) : (
            <div className="space-y-4">
              {/* Results Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name="Calendar" size={20} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Menampilkan {filteredSchedules?.length} dari {schedules?.length} jadwal
                  </span>
                </div>
                {hasActiveFilters && (
                  <button
                    onClick={handleClearFilters}
                    className="text-sm text-primary hover:text-primary/80 transition-smooth"
                  >
                    Hapus semua filter
                  </button>
                )}
              </div>

              {/* Schedule Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredSchedules?.map((schedule) => (
                  <ScheduleCard
                    key={schedule?.id}
                    schedule={schedule}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Pull to Refresh Indicator */}
          {isRefreshing && (
            <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50">
              <div className="bg-card border border-border rounded-full px-4 py-2 shadow-elevated">
                <div className="flex items-center space-x-2">
                  <Icon name="Loader2" size={16} className="text-primary animate-spin" />
                  <span className="text-sm text-foreground">Memperbarui jadwal...</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <BottomTabNavigation />
    </div>
  );
};

export default ScheduleManagementScreen;