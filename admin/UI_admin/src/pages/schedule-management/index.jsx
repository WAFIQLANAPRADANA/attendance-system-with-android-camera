import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ScheduleTable from './components/ScheduleTable';
import ScheduleDetails from './components/ScheduleDetails';
import CreateScheduleModal from './components/CreateScheduleModal';
import ScheduleStats from './components/ScheduleStats';
// ⬇️ tambah import export jadwal (mock CSV)
import { exportSchedules } from '../../services/schedules';

const ScheduleManagement = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock data for schedules
  const [schedules, setSchedules] = useState([
    {
      id: 1,
      name: "Jadwal Reguler Pagi",
      description: "Jadwal kerja standar untuk shift pagi",
      checkInTime: "08:00",
      checkOutTime: "16:00",
      activeDays: { monday:true,tuesday:true,wednesday:true,thursday:true,friday:true,saturday:false,sunday:false },
      status: "active",
      assignedEmployees: [
        { id: 1, fullName: "Ahmad Rizki Pratama", unit: "Administrasi", position: "Staff Admin" },
        { id: 2, fullName: "Siti Nurhaliza", unit: "Keuangan", position: "Bendahara" },
        { id: 3, fullName: "Budi Santoso", unit: "Akademik", position: "Guru Matematika" }
      ],
      createdAt: "2024-01-15T08:00:00Z",
      updatedAt: "2024-01-15T08:00:00Z"
    },
    {
      id: 2,
      name: "Jadwal Siang",
      description: "Jadwal kerja untuk shift siang",
      checkInTime: "13:00",
      checkOutTime: "21:00",
      activeDays: { monday:true,tuesday:true,wednesday:true,thursday:true,friday:true,saturday:true,sunday:false },
      status: "active",
      assignedEmployees: [
        { id: 4, fullName: "Dewi Sartika", unit: "Keamanan", position: "Security" },
        { id: 5, fullName: "Eko Prasetyo", unit: "Maintenance", position: "Teknisi" }
      ],
      createdAt: "2024-01-20T13:00:00Z",
      updatedAt: "2024-01-20T13:00:00Z"
    },
    {
      id: 3,
      name: "Jadwal Weekend",
      description: "Jadwal khusus untuk akhir pekan",
      checkInTime: "09:00",
      checkOutTime: "15:00",
      activeDays: { monday:false,tuesday:false,wednesday:false,thursday:false,friday:false,saturday:true,sunday:true },
      status: "inactive",
      assignedEmployees: [
        { id: 6, fullName: "Rini Astuti", unit: "Kebersihan", position: "Cleaning Service" }
      ],
      createdAt: "2024-02-01T09:00:00Z",
      updatedAt: "2024-02-01T09:00:00Z"
    },
    {
      id: 4,
      name: "Jadwal Fleksibel",
      description: "Jadwal kerja fleksibel untuk staff tertentu",
      checkInTime: "07:30",
      checkOutTime: "15:30",
      activeDays: { monday:true,tuesday:true,wednesday:true,thursday:true,friday:true,saturday:false,sunday:false },
      status: "active",
      assignedEmployees: [
        { id: 7, fullName: "Agus Setiawan", unit: "IT", position: "System Administrator" },
        { id: 8, fullName: "Maya Sari", unit: "Perpustakaan", position: "Pustakawan" }
      ],
      createdAt: "2024-02-10T07:30:00Z",
      updatedAt: "2024-02-10T07:30:00Z"
    }
  ]);

  // Mock data for available employees
  const [availableEmployees] = useState([
    { id: 1, fullName: "Ahmad Rizki Pratama", unit: "Administrasi", position: "Staff Admin" },
    { id: 2, fullName: "Siti Nurhaliza", unit: "Keuangan", position: "Bendahara" },
    { id: 3, fullName: "Budi Santoso", unit: "Akademik", position: "Guru Matematika" },
    { id: 4, fullName: "Dewi Sartika", unit: "Keamanan", position: "Security" },
    { id: 5, fullName: "Eko Prasetyo", unit: "Maintenance", position: "Teknisi" },
    { id: 6, fullName: "Rini Astuti", unit: "Kebersihan", position: "Cleaning Service" },
    { id: 7, fullName: "Agus Setiawan", unit: "IT", position: "System Administrator" },
    { id: 8, fullName: "Maya Sari", unit: "Perpustakaan", position: "Pustakawan" },
    { id: 9, fullName: "Indra Gunawan", unit: "Akademik", position: "Guru Bahasa Indonesia" },
    { id: 10, fullName: "Lestari Wulandari", unit: "Administrasi", position: "Sekretaris" },
    { id: 11, fullName: "Fajar Nugroho", unit: "Akademik", position: "Guru Fisika" },
    { id: 12, fullName: "Ratna Dewi", unit: "Keuangan", position: "Staff Keuangan" }
  ]);

  // HANYA tampilkan yang aktif di tabel (sesuai UI kamu)
  const activeSchedules = schedules?.filter(s => s?.status === 'active');

  useEffect(() => {
    document.title = "Jadwal - SchoolAttend Pro";
  }, []);

  const handleSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleScheduleSelect = (schedule) => {
    setSelectedSchedule(schedule);
  };

  const handleCreateSchedule = (scheduleData) => {
    const newSchedule = {
      id: schedules?.length + 1,
      ...scheduleData,
      createdAt: new Date()?.toISOString(),
      updatedAt: new Date()?.toISOString()
    };
    setSchedules(prev => [...prev, newSchedule]);
    setSelectedSchedule(newSchedule);
  };

  const handleEditSchedule = (schedule) => {
    setEditingSchedule(schedule);
    setShowCreateModal(true);
  };

  const handleUpdateSchedule = (updatedData) => {
    setSchedules(prev => prev?.map(schedule => 
      schedule?.id === editingSchedule?.id 
        ? { ...schedule, ...updatedData, updatedAt: new Date()?.toISOString() }
        : schedule
    ));
    if (selectedSchedule?.id === editingSchedule?.id) {
      setSelectedSchedule({ ...selectedSchedule, ...updatedData });
    }
    setEditingSchedule(null);
  };

  const handleDeleteSchedule = (scheduleId) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus jadwal ini?')) {
      setSchedules(prev => prev?.filter(schedule => schedule?.id !== scheduleId));
      if (selectedSchedule?.id === scheduleId) setSelectedSchedule(null);
    }
  };

  const handleAssignEmployee = (scheduleId, employee) => {
    setSchedules(prev => prev?.map(schedule => 
      schedule?.id === scheduleId
        ? {
            ...schedule,
            assignedEmployees: [...schedule?.assignedEmployees, employee],
            updatedAt: new Date()?.toISOString()
          }
        : schedule
    ));
    if (selectedSchedule?.id === scheduleId) {
      setSelectedSchedule(prev => ({
        ...prev,
        assignedEmployees: [...prev?.assignedEmployees, employee]
      }));
    }
  };

  const handleRemoveEmployee = (scheduleId, employeeId) => {
    setSchedules(prev => prev?.map(schedule => 
      schedule?.id === scheduleId
        ? {
            ...schedule,
            assignedEmployees: schedule?.assignedEmployees?.filter(emp => emp?.id !== employeeId),
            updatedAt: new Date()?.toISOString()
          }
        : schedule
    ));
    if (selectedSchedule?.id === scheduleId) {
      setSelectedSchedule(prev => ({
        ...prev,
        assignedEmployees: prev?.assignedEmployees?.filter(emp => emp?.id !== employeeId)
      }));
    }
  };

  // ⬇️ baru: toggle status aktif/nonaktif (dipanggil dari panel kanan)
  const handleToggleScheduleStatus = (scheduleId) => {
    setSchedules(prev => prev.map(s => 
      s.id === scheduleId
        ? { ...s, status: s.status === 'active' ? 'inactive' : 'active', updatedAt: new Date().toISOString() }
        : s
    ));
    setSelectedSchedule(prev => 
      prev && prev.id === scheduleId
        ? { ...prev, status: prev.status === 'active' ? 'inactive' : 'active', updatedAt: new Date().toISOString() }
        : prev
    );
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
    setEditingSchedule(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isCollapsed={isSidebarCollapsed}
        onToggle={handleSidebarToggle}
      />

      <main className={`transition-all duration-200 ease-out ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'}`}>
        <div className="p-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold text-foreground">Manajemen Jadwal</h1>
                <p className="text-muted-foreground mt-1">Kelola jadwal kerja dan penugasan karyawan</p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="outline" onClick={() => exportSchedules()}>
                  <Icon name="Download" size={16} className="mr-2" />
                  Export Jadwal
                </Button>
                <Button onClick={() => setShowCreateModal(true)}>
                  <Icon name="Plus" size={16} className="mr-2" />
                  Buat Jadwal
                </Button>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <ScheduleStats schedules={activeSchedules} />

          {/* Main Content */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Schedule Table */}
            <div className="xl:col-span-2">
              <ScheduleTable
                schedules={activeSchedules}
                selectedSchedule={selectedSchedule}
                onScheduleSelect={handleScheduleSelect}
                onEditSchedule={handleEditSchedule}
                onDeleteSchedule={handleDeleteSchedule}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                filterStatus={filterStatus}
                onFilterChange={setFilterStatus}
              />
            </div>

            {/* Schedule Details */}
            <div className="xl:col-span-1">
              <ScheduleDetails
                schedule={selectedSchedule}
                onEditSchedule={handleEditSchedule}
                onAssignEmployee={handleAssignEmployee}
                onRemoveEmployee={handleRemoveEmployee}
                availableEmployees={availableEmployees}
                // ⬇️ baru: oper handler toggle status
                onToggleStatus={handleToggleScheduleStatus}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Create/Edit Schedule Modal */}
      <CreateScheduleModal
        isOpen={showCreateModal}
        onClose={handleCloseModal}
        onCreateSchedule={editingSchedule ? handleUpdateSchedule : handleCreateSchedule}
        availableEmployees={availableEmployees}
        editingSchedule={editingSchedule}
      />
    </div>
  );
};

export default ScheduleManagement;
