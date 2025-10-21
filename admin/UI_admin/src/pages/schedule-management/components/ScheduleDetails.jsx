import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ScheduleDetails = ({ 
  schedule, 
  onEditSchedule, 
  onAssignEmployee, 
  onRemoveEmployee,
  availableEmployees,
  // ⬇️ terima handler baru dari parent
  onToggleStatus
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedEmployees, setSelectedEmployees] = useState([]);

  if (!schedule) {
    return (
      <div className="bg-card rounded-lg border border-border p-8">
        <div className="text-center">
          <Icon name="Calendar" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">Pilih Jadwal</h3>
          <p className="text-muted-foreground">
            Pilih jadwal dari tabel untuk melihat detail dan mengelola penugasan karyawan
          </p>
        </div>
      </div>
    );
  }

  const formatTime = (time) => {
    return new Date(`2000-01-01T${time}`)?.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const formatActiveDays = (days) => {
    const dayNames = { monday:'Senin', tuesday:'Selasa', wednesday:'Rabu', thursday:'Kamis', friday:'Jumat', saturday:'Sabtu', sunday:'Minggu' };
    return Object.entries(days)?.filter(([_, active]) => active)?.map(([day]) => dayNames?.[day]);
  };

  const calculateWorkHours = () => {
    const checkIn = new Date(`2000-01-01T${schedule.checkInTime}`);
    const checkOut = new Date(`2000-01-01T${schedule.checkOutTime}`);
    return (checkOut - checkIn) / (1000 * 60 * 60);
  };

  const filteredAvailableEmployees = availableEmployees?.filter(emp => 
    !schedule?.assignedEmployees?.some(assigned => assigned?.id === emp?.id) &&
    emp?.fullName?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const handleAssignEmployees = () => {
    selectedEmployees?.forEach(empId => {
      const employee = availableEmployees?.find(emp => emp?.id === empId);
      if (employee) onAssignEmployee(schedule?.id, employee);
    });
    setSelectedEmployees([]);
    setShowAssignModal(false);
    setSearchTerm('');
  };

  const activeDays = formatActiveDays(schedule?.activeDays);
  const workHours = calculateWorkHours();

  return (
    <div className="bg-card rounded-lg border border-border">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">{schedule?.name}</h2>
            <p className="text-muted-foreground mt-1">{schedule?.description}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => onEditSchedule(schedule)}>
              <Icon name="Edit" size={16} className="mr-2" />
              Edit
            </Button>
            <Button
              variant={schedule?.status === 'active' ? 'destructive' : 'default'}
              size="sm"
              // ⬇️ panggil handler dari parent
              onClick={() => onToggleStatus?.(schedule?.id)}
            >
              <Icon name={schedule?.status === 'active' ? 'Pause' : 'Play'} size={16} className="mr-2" />
              {schedule?.status === 'active' ? 'Nonaktifkan' : 'Aktifkan'}
            </Button>
          </div>
        </div>
      </div>

      {/* Schedule Info */}
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-medium text-foreground mb-4">Informasi Jadwal</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Jam Masuk</label>
              <div className="mt-1 flex items-center gap-2">
                <Icon name="Clock" size={16} className="text-muted-foreground" />
                <span className="text-foreground">{formatTime(schedule?.checkInTime)}</span>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Jam Keluar</label>
              <div className="mt-1 flex items-center gap-2">
                <Icon name="Clock" size={16} className="text-muted-foreground" />
                <span className="text-foreground">{formatTime(schedule?.checkOutTime)}</span>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Total Jam Kerja</label>
              <div className="mt-1 flex items-center gap-2">
                <Icon name="Timer" size={16} className="text-muted-foreground" />
                <span className="text-foreground">{workHours} jam</span>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Status</label>
              <div className="mt-1">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  schedule?.status === 'active' ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'
                }`}>
                  <div className={`w-2 h-2 rounded-full mr-2 ${
                    schedule?.status === 'active' ? 'bg-success' : 'bg-muted-foreground'
                  }`} />
                  {schedule?.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                </span>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Hari Aktif</label>
              <div className="mt-1 flex flex-wrap gap-2">
                {activeDays?.map(day => (
                  <span key={day} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md font-medium">
                    {day}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Assigned Employees */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-foreground">
            Karyawan Ditugaskan ({schedule?.assignedEmployees?.length})
          </h3>
          <Button variant="outline" size="sm" onClick={() => setShowAssignModal(true)}>
            <Icon name="UserPlus" size={16} className="mr-2" />
            Tugaskan Karyawan
          </Button>
        </div>

        {schedule?.assignedEmployees?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Users" size={48} className="mx-auto text-muted-foreground mb-4" />
            <h4 className="text-lg font-medium text-foreground mb-2">Belum ada karyawan</h4>
            <p className="text-muted-foreground mb-4">Tugaskan karyawan ke jadwal ini untuk mulai menggunakan</p>
            <Button variant="outline" onClick={() => setShowAssignModal(true)}>
              <Icon name="UserPlus" size={16} className="mr-2" />
              Tugaskan Karyawan
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {schedule?.assignedEmployees?.map(employee => (
              <div key={employee?.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{employee?.fullName}</div>
                    <div className="text-sm text-muted-foreground">{employee?.unit} • {employee?.position}</div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveEmployee(schedule?.id, employee?.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Icon name="X" size={16} />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Assign Employee Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg border border-border w-full max-w-md max-h-[80vh] flex flex-col">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">Tugaskan Karyawan</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => { setShowAssignModal(false); setSelectedEmployees([]); setSearchTerm(''); }}
                >
                  <Icon name="X" size={20} />
                </Button>
              </div>
            </div>

            <div className="p-6 flex-1 overflow-hidden flex flex-col">
              <Input
                type="search"
                placeholder="Cari karyawan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e?.target?.value)}
                className="mb-4"
              />

              <div className="flex-1 overflow-y-auto space-y-2">
                {filteredAvailableEmployees?.map(employee => (
                  <label key={employee?.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedEmployees?.includes(employee?.id)}
                      onChange={(e) => {
                        if (e?.target?.checked) {
                          setSelectedEmployees(prev => [...prev, employee?.id]);
                        } else {
                          setSelectedEmployees(prev => prev?.filter(id => id !== employee?.id));
                        }
                      }}
                      className="rounded border-border"
                    />
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon name="User" size={14} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-foreground">{employee?.fullName}</div>
                      <div className="text-sm text-muted-foreground">{employee?.unit} • {employee?.position}</div>
                    </div>
                  </label>
                ))}
              </div>

              {filteredAvailableEmployees?.length === 0 && (
                <div className="text-center py-8">
                  <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    {searchTerm ? 'Tidak ada karyawan yang sesuai' : 'Semua karyawan sudah ditugaskan'}
                  </p>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-border">
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => { setShowAssignModal(false); setSelectedEmployees([]); setSearchTerm(''); }}
                >
                  Batal
                </Button>
                <Button className="flex-1" onClick={handleAssignEmployees} disabled={selectedEmployees?.length === 0}>
                  Tugaskan ({selectedEmployees?.length})
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleDetails;
