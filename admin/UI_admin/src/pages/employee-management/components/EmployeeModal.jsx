import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

// ⬇️ tambahkan services
import { createEmployee, updateEmployee } from '../../../services/employees';

const EmployeeModal = ({ 
  isOpen, 
  onClose, 
  employee, 
  onSave, 
  mode = 'add' // 'add' or 'edit'
}) => {
  const [formData, setFormData] = useState({
    pin: '',
    fullName: '',
    nickname: '',
    unit: '',
    position: '',
    gender: '',
    rfid: false,
    fingerprint: false,
    face: false,
    privilege: 'User',
    status: 'Active',
    employmentStatus: 'Contract',
    startDate: '',
    endDate: '',
    email: '',
    phone: '',
    address: ''
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (employee && mode === 'edit') {
      setFormData({
        ...employee,
        fullName: employee?.fullName || employee?.name || '',
        startDate: employee?.startDate
          ? employee?.startDate?.split('T')?.[0]
          : (employee?.start_date || '') ,
        endDate: employee?.endDate
          ? employee?.endDate?.split('T')?.[0]
          : (employee?.end_date || ''),
        gender: employee?.gender || '',
        privilege: employee?.privilege || 'User',
        employmentStatus: employee?.employmentStatus || employee?.work_status || 'Contract',
        status: employee?.status || 'Active',
        face: !!(employee?.face ?? employee?.face_registered),
      });
    } else {
      // Reset form for add mode
      setFormData({
        pin: '',
        fullName: '',
        nickname: '',
        unit: '',
        position: '',
        gender: '',
        rfid: false,
        fingerprint: false,
        face: false,
        privilege: 'User',
        status: 'Active',
        employmentStatus: 'Contract',
        startDate: '',
        endDate: '',
        email: '',
        phone: '',
        address: ''
      });
    }
    setErrors({});
  }, [employee, mode, isOpen]);

  const unitOptions = [
    { value: 'Administrasi', label: 'Administrasi' },
    { value: 'Guru', label: 'Guru' },
    { value: 'Keamanan', label: 'Keamanan' },
    { value: 'Kebersihan', label: 'Kebersihan' },
    { value: 'IT Support', label: 'IT Support' },
    { value: 'Perpustakaan', label: 'Perpustakaan' }
  ];

  const positionOptions = [
    { value: 'Kepala Sekolah', label: 'Kepala Sekolah' },
    { value: 'Wakil Kepala Sekolah', label: 'Wakil Kepala Sekolah' },
    { value: 'Guru Kelas', label: 'Guru Kelas' },
    { value: 'Guru Mata Pelajaran', label: 'Guru Mata Pelajaran' },
    { value: 'Staff Administrasi', label: 'Staff Administrasi' },
    { value: 'Pustakawan', label: 'Pustakawan' },
    { value: 'Satpam', label: 'Satpam' },
    { value: 'Cleaning Service', label: 'Cleaning Service' },
    { value: 'IT Support', label: 'IT Support' }
  ];

  const genderOptions = [
    { value: 'Laki-laki', label: 'Laki-laki' },
    { value: 'Perempuan', label: 'Perempuan' }
  ];

  const privilegeOptions = [
    { value: 'Admin', label: 'Admin' },
    { value: 'Supervisor', label: 'Supervisor' },
    { value: 'User', label: 'User' }
  ];

  const statusOptions = [
    { value: 'Active', label: 'Active' },
    { value: 'Inactive', label: 'Inactive' },
    { value: 'Suspended', label: 'Suspended' }
  ];

  const employmentStatusOptions = [
    { value: 'Permanent', label: 'Permanent' },
    { value: 'Contract', label: 'Contract' },
    { value: 'Temporary', label: 'Temporary' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.pin?.trim()) {
      newErrors.pin = 'PIN wajib diisi';
    } else if (!/^\d{4,6}$/.test(formData?.pin)) {
      newErrors.pin = 'PIN harus berupa 4-6 digit angka';
    }

    if (!formData?.fullName?.trim()) {
      newErrors.fullName = 'Nama lengkap wajib diisi';
    }

    if (!formData?.nickname?.trim()) {
      newErrors.nickname = 'Nama panggilan wajib diisi';
    }

    if (!formData?.unit) newErrors.unit = 'Unit wajib dipilih';
    if (!formData?.position) newErrors.position = 'Jabatan wajib dipilih';
    if (!formData?.gender) newErrors.gender = 'Gender wajib dipilih';
    if (!formData?.startDate) newErrors.startDate = 'Tanggal mulai wajib diisi';

    if (formData?.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData?.email)) {
      newErrors.email = 'Format email tidak valid';
    }
    if (formData?.phone && !/^[0-9+\-\s()]+$/.test(formData?.phone)) {
      newErrors.phone = 'Format nomor telepon tidak valid';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // helper mapping frontend -> mock DB
  const mapToPayload = () => {
    const gender = formData.gender === 'Laki-laki' ? 'male'
                 : formData.gender === 'Perempuan' ? 'female'
                 : '';
    const access_level = formData.privilege === 'Admin' ? 'admin'
                       : formData.privilege === 'Supervisor' ? 'supervisor'
                       : 'employee';
    const status = (formData.status || 'Active').toLowerCase(); // active/inactive/suspended
    const work_status = (formData.employmentStatus || 'Contract').toLowerCase(); // permanent/contract/temporary

    // auto generate code bila tidak ada field khusus
    const code = `EMP-${formData.pin}`;

    return {
      pin: formData.pin,
      code,
      name: formData.fullName,
      nickname: formData.nickname,
      unit: formData.unit,
      position: formData.position,
      gender,
      email: formData.email || null,
      phone: formData.phone || null,
      location: 'Kampus A',
      photo_url: '',
      face_registered: !!formData.face,
      access_level,
      status,
      work_status,
      start_date: formData.startDate || null,
      end_date: formData.endDate || null,
      address: formData.address || null,
    };
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const payload = mapToPayload();
      let saved;

      if (mode === 'edit' && employee?.id != null) {
        saved = await updateEmployee(employee.id, payload);
      } else {
        saved = await createEmployee(payload);
      }

      // callback ke parent bila disediakan (untuk refresh list)
      onSave?.(saved);
      onClose();
    } catch (error) {
      console.error('Error saving employee:', error);
      alert('Gagal menyimpan karyawan (mock).');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />
        
        {/* ⬇️ Hapus overflow-hidden di container agar footer bisa sticky */}
        <div className="relative bg-card rounded-lg shadow-xl w-full max-w-4xl">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="UserPlus" size={20} className="text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  {mode === 'edit' ? 'Edit Karyawan' : 'Tambah Karyawan Baru'}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {mode === 'edit' 
                    ? 'Perbarui informasi karyawan' 
                    : 'Lengkapi form untuk menambah karyawan baru'}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>

          {/* Form Content (scrollable) */}
          <div className="p-6 overflow-y-auto max-h-[70vh]">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div>
                <h3 className="text-lg font-medium text-foreground mb-4 flex items-center">
                  <Icon name="User" size={18} className="mr-2" />
                  Informasi Dasar
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="PIN Karyawan"
                    type="text"
                    placeholder="Masukkan PIN 4-6 digit"
                    value={formData?.pin}
                    onChange={(e) => handleInputChange('pin', e?.target?.value)}
                    error={errors?.pin}
                    required
                  />
                  
                  <Input
                    label="Nama Lengkap"
                    type="text"
                    placeholder="Masukkan nama lengkap"
                    value={formData?.fullName}
                    onChange={(e) => handleInputChange('fullName', e?.target?.value)}
                    error={errors?.fullName}
                    required
                  />
                  
                  <Input
                    label="Nama Panggilan"
                    type="text"
                    placeholder="Masukkan nama panggilan"
                    value={formData?.nickname}
                    onChange={(e) => handleInputChange('nickname', e?.target?.value)}
                    error={errors?.nickname}
                    required
                  />
                  
                  <Select
                    label="Gender"
                    options={genderOptions}
                    value={formData?.gender}
                    onChange={(value) => handleInputChange('gender', value)}
                    error={errors?.gender}
                    placeholder="Pilih gender"
                    required
                  />
                </div>
              </div>

              {/* Work Information */}
              <div>
                <h3 className="text-lg font-medium text-foreground mb-4 flex items-center">
                  <Icon name="Briefcase" size={18} className="mr-2" />
                  Informasi Pekerjaan
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select
                    label="Unit"
                    options={unitOptions}
                    value={formData?.unit}
                    onChange={(value) => handleInputChange('unit', value)}
                    error={errors?.unit}
                    placeholder="Pilih unit"
                    required
                  />
                  
                  <Select
                    label="Jabatan"
                    options={positionOptions}
                    value={formData?.position}
                    onChange={(value) => handleInputChange('position', value)}
                    error={errors?.position}
                    placeholder="Pilih jabatan"
                    required
                  />
                  
                  <Select
                    label="Hak Akses"
                    options={privilegeOptions}
                    value={formData?.privilege}
                    onChange={(value) => handleInputChange('privilege', value)}
                    placeholder="Pilih hak akses"
                  />
                  
                  <Select
                    label="Status Kerja"
                    options={employmentStatusOptions}
                    value={formData?.employmentStatus}
                    onChange={(value) => handleInputChange('employmentStatus', value)}
                    placeholder="Pilih status kerja"
                  />
                </div>
              </div>

              {/* Employment Period */}
              <div>
                <h3 className="text-lg font-medium text-foreground mb-4 flex items-center">
                  <Icon name="Calendar" size={18} className="mr-2" />
                  Periode Kerja
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Tanggal Mulai"
                    type="date"
                    value={formData?.startDate}
                    onChange={(e) => handleInputChange('startDate', e?.target?.value)}
                    error={errors?.startDate}
                    required
                  />
                  
                  <Input
                    label="Tanggal Selesai"
                    type="date"
                    value={formData?.endDate}
                    onChange={(e) => handleInputChange('endDate', e?.target?.value)}
                    description="Kosongkan jika kontrak tidak terbatas"
                  />
                </div>
              </div>

              {/* Biometric Settings */}
              <div>
                <h3 className="text-lg font-medium text-foreground mb-4 flex items-center">
                  <Icon name="Fingerprint" size={18} className="mr-2" />
                  Pengaturan Biometrik
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-3 p-4 border border-border rounded-lg">
                    <Checkbox
                      checked={formData?.rfid}
                      onChange={(e) => handleInputChange('rfid', e?.target?.checked)}
                    />
                    <div>
                      <div className="font-medium text-foreground">RFID Card</div>
                      <div className="text-sm text-muted-foreground">Kartu RFID terdaftar</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-4 border border-border rounded-lg">
                    <Checkbox
                      checked={formData?.fingerprint}
                      onChange={(e) => handleInputChange('fingerprint', e?.target?.checked)}
                    />
                    <div>
                      <div className="font-medium text-foreground">Sidik Jari</div>
                      <div className="text-sm text-muted-foreground">Fingerprint terdaftar</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-4 border border-border rounded-lg">
                    <Checkbox
                      checked={formData?.face}
                      onChange={(e) => handleInputChange('face', e?.target?.checked)}
                    />
                    <div>
                      <div className="font-medium text-foreground">Wajah</div>
                      <div className="text-sm text-muted-foreground">Face recognition terdaftar</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="text-lg font-medium text-foreground mb-4 flex items-center">
                  <Icon name="Phone" size={18} className="mr-2" />
                  Informasi Kontak
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Email"
                    type="email"
                    placeholder="nama@email.com"
                    value={formData?.email}
                    onChange={(e) => handleInputChange('email', e?.target?.value)}
                    error={errors?.email}
                  />
                  
                  <Input
                    label="Nomor Telepon"
                    type="tel"
                    placeholder="+62 812-3456-7890"
                    value={formData?.phone}
                    onChange={(e) => handleInputChange('phone', e?.target?.value)}
                    error={errors?.phone}
                  />
                </div>
                
                <div className="mt-4">
                  <Input
                    label="Alamat"
                    type="text"
                    placeholder="Masukkan alamat lengkap"
                    value={formData?.address}
                    onChange={(e) => handleInputChange('address', e?.target?.value)}
                  />
                </div>
              </div>

              {/* Status */}
              <div>
                <h3 className="text-lg font-medium text-foreground mb-4 flex items-center">
                  <Icon name="Settings" size={18} className="mr-2" />
                  Status Karyawan
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select
                    label="Status Aktif"
                    options={statusOptions}
                    value={formData?.status}
                    onChange={(value) => handleInputChange('status', value)}
                    placeholder="Pilih status"
                  />
                </div>
              </div>
            </form>
          </div>

          {/* Footer sticky */}
          <div className="sticky bottom-0 bg-card/90 backdrop-blur px-6 py-4 border-t border-border flex items-center justify-end space-x-3">
            <Button variant="ghost" onClick={onClose} disabled={isLoading}>
              Batal
            </Button>
            <Button 
              onClick={handleSubmit}
              loading={isLoading}
              iconName="Save"
              iconPosition="left"
              iconSize={16}
            >
              {mode === 'edit' ? 'Perbarui' : 'Simpan'} Karyawan
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeModal;
