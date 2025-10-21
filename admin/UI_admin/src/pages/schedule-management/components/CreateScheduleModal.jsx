import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const CreateScheduleModal = ({ 
  isOpen, 
  onClose, 
  onCreateSchedule, 
  availableEmployees,
  editingSchedule = null 
}) => {
  const [formData, setFormData] = useState({
    name: editingSchedule?.name || '',
    description: editingSchedule?.description || '',
    checkInTime: editingSchedule?.checkInTime || '08:00',
    checkOutTime: editingSchedule?.checkOutTime || '17:00',
    activeDays: editingSchedule?.activeDays || {
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true,
      saturday: false,
      sunday: false
    },
    status: editingSchedule?.status || 'active'
  });

  const [selectedEmployees, setSelectedEmployees] = useState(
    editingSchedule?.assignedEmployees?.map(emp => emp?.id) || []
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const dayLabels = {
    monday: 'Senin',
    tuesday: 'Selasa',
    wednesday: 'Rabu',
    thursday: 'Kamis',
    friday: 'Jumat',
    saturday: 'Sabtu',
    sunday: 'Minggu'
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Nama jadwal wajib diisi';
    }

    if (!formData?.checkInTime) {
      newErrors.checkInTime = 'Jam masuk wajib diisi';
    }

    if (!formData?.checkOutTime) {
      newErrors.checkOutTime = 'Jam keluar wajib diisi';
    }

    if (formData?.checkInTime && formData?.checkOutTime) {
      const checkIn = new Date(`2000-01-01T${formData.checkInTime}`);
      const checkOut = new Date(`2000-01-01T${formData.checkOutTime}`);
      
      if (checkOut <= checkIn) {
        newErrors.checkOutTime = 'Jam keluar harus setelah jam masuk';
      }
    }

    const hasActiveDays = Object.values(formData?.activeDays)?.some(day => day);
    if (!hasActiveDays) {
      newErrors.activeDays = 'Pilih minimal satu hari aktif';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const scheduleData = {
      ...formData,
      assignedEmployees: availableEmployees?.filter(emp => 
        selectedEmployees?.includes(emp?.id)
      )
    };

    onCreateSchedule(scheduleData);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
      name: '',
      description: '',
      checkInTime: '08:00',
      checkOutTime: '17:00',
      activeDays: {
        monday: true,
        tuesday: true,
        wednesday: true,
        thursday: true,
        friday: true,
        saturday: false,
        sunday: false
      },
      status: 'active'
    });
    setSelectedEmployees([]);
    setSearchTerm('');
    setErrors({});
    onClose();
  };

  const handleDayChange = (day, checked) => {
    setFormData(prev => ({
      ...prev,
      activeDays: {
        ...prev?.activeDays,
        [day]: checked
      }
    }));
  };

  const handleEmployeeToggle = (employeeId) => {
    setSelectedEmployees(prev => 
      prev?.includes(employeeId)
        ? prev?.filter(id => id !== employeeId)
        : [...prev, employeeId]
    );
  };

  const filteredEmployees = availableEmployees?.filter(emp =>
    emp?.fullName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    emp?.unit?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const calculateWorkHours = () => {
    if (formData?.checkInTime && formData?.checkOutTime) {
      const checkIn = new Date(`2000-01-01T${formData.checkInTime}`);
      const checkOut = new Date(`2000-01-01T${formData.checkOutTime}`);
      const diffMs = checkOut - checkIn;
      const diffHours = diffMs / (1000 * 60 * 60);
      return diffHours > 0 ? diffHours : 0;
    }
    return 0;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg border border-border w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">
              {editingSchedule ? 'Edit Jadwal' : 'Buat Jadwal Baru'}
            </h2>
            <Button variant="ghost" size="icon" onClick={handleClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Schedule Information */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-4">Informasi Jadwal</h3>
                  
                  <div className="space-y-4">
                    <Input
                      label="Nama Jadwal"
                      type="text"
                      value={formData?.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e?.target?.value }))}
                      placeholder="Masukkan nama jadwal"
                      error={errors?.name}
                      required
                    />

                    <Input
                      label="Deskripsi"
                      type="text"
                      value={formData?.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e?.target?.value }))}
                      placeholder="Deskripsi jadwal (opsional)"
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Jam Masuk"
                        type="time"
                        value={formData?.checkInTime}
                        onChange={(e) => setFormData(prev => ({ ...prev, checkInTime: e?.target?.value }))}
                        error={errors?.checkInTime}
                        required
                      />

                      <Input
                        label="Jam Keluar"
                        type="time"
                        value={formData?.checkOutTime}
                        onChange={(e) => setFormData(prev => ({ ...prev, checkOutTime: e?.target?.value }))}
                        error={errors?.checkOutTime}
                        required
                      />
                    </div>

                    {calculateWorkHours() > 0 && (
                      <div className="p-3 bg-muted rounded-lg">
                        <div className="flex items-center gap-2">
                          <Icon name="Clock" size={16} className="text-muted-foreground" />
                          <span className="text-sm text-foreground">
                            Total jam kerja: <strong>{calculateWorkHours()} jam</strong>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Active Days */}
                <div>
                  <h4 className="text-md font-medium text-foreground mb-3">Hari Aktif</h4>
                  {errors?.activeDays && (
                    <p className="text-sm text-destructive mb-3">{errors?.activeDays}</p>
                  )}
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(dayLabels)?.map(([day, label]) => (
                      <Checkbox
                        key={day}
                        label={label}
                        checked={formData?.activeDays?.[day]}
                        onChange={(e) => handleDayChange(day, e?.target?.checked)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Employee Assignment */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-4">
                    Tugaskan Karyawan ({selectedEmployees?.length})
                  </h3>
                  
                  <Input
                    type="search"
                    placeholder="Cari karyawan..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e?.target?.value)}
                    className="mb-4"
                  />

                  <div className="border border-border rounded-lg max-h-80 overflow-y-auto">
                    {filteredEmployees?.length === 0 ? (
                      <div className="p-8 text-center">
                        <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4" />
                        <p className="text-muted-foreground">
                          {searchTerm ? 'Tidak ada karyawan yang sesuai' : 'Tidak ada karyawan tersedia'}
                        </p>
                      </div>
                    ) : (
                      <div className="divide-y divide-border">
                        {filteredEmployees?.map((employee, index) => (
                          <label 
                            key={employee?.id}
                            className={`flex items-center gap-3 p-4 hover:bg-muted/50 cursor-pointer ${
                              index % 2 === 0 ? 'bg-background' : 'bg-muted/20'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={selectedEmployees?.includes(employee?.id)}
                              onChange={() => handleEmployeeToggle(employee?.id)}
                              className="rounded border-border"
                            />
                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                              <Icon name="User" size={16} className="text-primary" />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-foreground">{employee?.fullName}</div>
                              <div className="text-sm text-muted-foreground">
                                {employee?.unit} • {employee?.position}
                              </div>
                            </div>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-border">
            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={handleClose}>
                Batal
              </Button>
              <Button type="submit">
                <Icon name="Save" size={16} className="mr-2" />
                {editingSchedule ? 'Simpan Perubahan' : 'Buat Jadwal'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateScheduleModal;