import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FilterPanel = ({ onApplyFilters, onResetFilters }) => {
  const [filters, setFilters] = useState({
    startDate: '2025-01-01',
    endDate: '2025-01-31',
    unit: '',
    position: '',
    employee: ''
  });

  const unitOptions = [
    { value: '', label: 'Semua Unit' },
    { value: 'administrasi', label: 'Administrasi' },
    { value: 'guru', label: 'Guru' },
    { value: 'keamanan', label: 'Keamanan' },
    { value: 'kebersihan', label: 'Kebersihan' },
    { value: 'perpustakaan', label: 'Perpustakaan' }
  ];

  const positionOptions = [
    { value: '', label: 'Semua Posisi' },
    { value: 'kepala-sekolah', label: 'Kepala Sekolah' },
    { value: 'wakil-kepala', label: 'Wakil Kepala Sekolah' },
    { value: 'guru-kelas', label: 'Guru Kelas' },
    { value: 'guru-mata-pelajaran', label: 'Guru Mata Pelajaran' },
    { value: 'staff-administrasi', label: 'Staff Administrasi' },
    { value: 'pustakawan', label: 'Pustakawan' },
    { value: 'satpam', label: 'Satpam' },
    { value: 'cleaning-service', label: 'Cleaning Service' }
  ];

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleApply = () => {
    onApplyFilters(filters);
  };

  const handleReset = () => {
    const resetFilters = {
      startDate: '2025-01-01',
      endDate: '2025-01-31',
      unit: '',
      position: '',
      employee: ''
    };
    setFilters(resetFilters);
    onResetFilters(resetFilters);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center">
          <Icon name="Filter" size={20} className="mr-2" />
          Filter Laporan
        </h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            iconName="RotateCcw"
            iconPosition="left"
            iconSize={16}
          >
            Reset
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={handleApply}
            iconName="Search"
            iconPosition="left"
            iconSize={16}
          >
            Terapkan Filter
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <Input
            label="Tanggal Mulai"
            type="date"
            value={filters?.startDate}
            onChange={(e) => handleFilterChange('startDate', e?.target?.value)}
            className="w-full"
          />
        </div>

        <div>
          <Input
            label="Tanggal Akhir"
            type="date"
            value={filters?.endDate}
            onChange={(e) => handleFilterChange('endDate', e?.target?.value)}
            className="w-full"
          />
        </div>

        <div>
          <Select
            label="Unit"
            options={unitOptions}
            value={filters?.unit}
            onChange={(value) => handleFilterChange('unit', value)}
            placeholder="Pilih Unit"
          />
        </div>

        <div>
          <Select
            label="Posisi"
            options={positionOptions}
            value={filters?.position}
            onChange={(value) => handleFilterChange('position', value)}
            placeholder="Pilih Posisi"
          />
        </div>

        <div>
          <Input
            label="Cari Karyawan"
            type="search"
            placeholder="Nama atau ID karyawan"
            value={filters?.employee}
            onChange={(e) => handleFilterChange('employee', e?.target?.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;