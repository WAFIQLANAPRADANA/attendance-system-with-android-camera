import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const EmployeeFilters = ({ 
  filters, 
  onFiltersChange, 
  onClearFilters, 
  employeeStats 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const unitOptions = [
    { value: '', label: 'Semua Unit' },
    { value: 'Administrasi', label: 'Administrasi' },
    { value: 'Guru', label: 'Guru' },
    { value: 'Keamanan', label: 'Keamanan' },
    { value: 'Kebersihan', label: 'Kebersihan' },
    { value: 'IT Support', label: 'IT Support' },
    { value: 'Perpustakaan', label: 'Perpustakaan' }
  ];

  const positionOptions = [
    { value: '', label: 'Semua Jabatan' },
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
    { value: '', label: 'Semua Gender' },
    { value: 'Laki-laki', label: 'Laki-laki' },
    { value: 'Perempuan', label: 'Perempuan' }
  ];

  const privilegeOptions = [
    { value: '', label: 'Semua Hak Akses' },
    { value: 'Admin', label: 'Admin' },
    { value: 'Supervisor', label: 'Supervisor' },
    { value: 'User', label: 'User' }
  ];

  const statusOptions = [
    { value: '', label: 'Semua Status' },
    { value: 'Active', label: 'Active' },
    { value: 'Inactive', label: 'Inactive' },
    { value: 'Suspended', label: 'Suspended' }
  ];

  const employmentStatusOptions = [
    { value: '', label: 'Semua Status Kerja' },
    { value: 'Permanent', label: 'Permanent' },
    { value: 'Contract', label: 'Contract' },
    { value: 'Temporary', label: 'Temporary' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const getActiveFiltersCount = () => {
    return Object.values(filters)?.filter(value => value && value !== '')?.length;
  };

  const hasActiveFilters = getActiveFiltersCount() > 0;

  return (
    <div className="bg-card rounded-lg border border-border p-4 mb-6">
      {/* Filter Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={20} className="text-muted-foreground" />
          <h3 className="text-lg font-medium text-foreground">Filter Karyawan</h3>
          {hasActiveFilters && (
            <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
              {getActiveFiltersCount()} aktif
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
              iconPosition="left"
              iconSize={14}
            >
              Clear All
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            iconSize={16}
          >
            {isExpanded ? 'Sembunyikan' : 'Tampilkan'} Filter
          </Button>
        </div>
      </div>
      {/* Search Bar - Always Visible */}
      <div className="mb-4">
        <Input
          type="search"
          placeholder="Cari berdasarkan nama, PIN, atau unit..."
          value={filters?.search || ''}
          onChange={(e) => handleFilterChange('search', e?.target?.value)}
          className="max-w-md"
        />
      </div>
      {/* Advanced Filters - Collapsible */}
      {isExpanded && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <Select
              label="Unit"
              options={unitOptions}
              value={filters?.unit || ''}
              onChange={(value) => handleFilterChange('unit', value)}
              placeholder="Pilih unit"
            />

            <Select
              label="Jabatan"
              options={positionOptions}
              value={filters?.position || ''}
              onChange={(value) => handleFilterChange('position', value)}
              placeholder="Pilih jabatan"
            />

            <Select
              label="Gender"
              options={genderOptions}
              value={filters?.gender || ''}
              onChange={(value) => handleFilterChange('gender', value)}
              placeholder="Pilih gender"
            />

            <Select
              label="Hak Akses"
              options={privilegeOptions}
              value={filters?.privilege || ''}
              onChange={(value) => handleFilterChange('privilege', value)}
              placeholder="Pilih hak akses"
            />

            <Select
              label="Status"
              options={statusOptions}
              value={filters?.status || ''}
              onChange={(value) => handleFilterChange('status', value)}
              placeholder="Pilih status"
            />

            <Select
              label="Status Kerja"
              options={employmentStatusOptions}
              value={filters?.employmentStatus || ''}
              onChange={(value) => handleFilterChange('employmentStatus', value)}
              placeholder="Pilih status kerja"
            />
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {employeeStats?.total}
              </div>
              <div className="text-sm text-muted-foreground">Total Karyawan</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {employeeStats?.active}
              </div>
              <div className="text-sm text-muted-foreground">Aktif</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {employeeStats?.inactive}
              </div>
              <div className="text-sm text-muted-foreground">Tidak Aktif</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {employeeStats?.suspended}
              </div>
              <div className="text-sm text-muted-foreground">Suspended</div>
            </div>
          </div>
        </div>
      )}
      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
          {Object.entries(filters)?.map(([key, value]) => {
            if (!value || value === '') return null;
            
            const filterLabels = {
              search: 'Pencarian',
              unit: 'Unit',
              position: 'Jabatan',
              gender: 'Gender',
              privilege: 'Hak Akses',
              status: 'Status',
              employmentStatus: 'Status Kerja'
            };

            return (
              <span
                key={key}
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary"
              >
                {filterLabels?.[key]}: {value}
                <button
                  onClick={() => handleFilterChange(key, '')}
                  className="ml-2 hover:text-primary/70"
                >
                  <Icon name="X" size={12} />
                </button>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default EmployeeFilters;