import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { exportTodayTable } from '../../../services/dashboard';

const TodayAttendanceTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [unitFilter, setUnitFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const attendanceData = [
    { id: 'EMP001', fullName: 'Ahmad Rizki Pratama', unit: 'Guru Matematika', status: 'Hadir', checkIn: '07:45', checkOut: '15:30' },
    { id: 'EMP002', fullName: 'Siti Nurhaliza', unit: 'Guru Bahasa Indonesia', status: 'Hadir', checkIn: '07:50', checkOut: '15:25' },
    { id: 'EMP003', fullName: 'Budi Santoso', unit: 'Guru Fisika', status: 'Terlambat', checkIn: '08:15', checkOut: '15:45' },
    { id: 'EMP004', fullName: 'Maya Sari Dewi', unit: 'Guru Kimia', status: 'Hadir', checkIn: '07:40', checkOut: '15:20' },
    { id: 'EMP005', fullName: 'Andi Wijaya', unit: 'Guru Sejarah', status: 'Hadir', checkIn: '07:55', checkOut: '15:35' },
    { id: 'EMP006', fullName: 'Rina Kartika', unit: 'Guru Biologi', status: 'Tidak Hadir', checkIn: '-', checkOut: '-' },
    { id: 'EMP007', fullName: 'Dedi Kurniawan', unit: 'Guru Geografi', status: 'Hadir', checkIn: '07:48', checkOut: '15:28' },
    { id: 'EMP008', fullName: 'Lestari Wulandari', unit: 'Guru Ekonomi', status: 'Terlambat', checkIn: '08:20', checkOut: '15:50' },
    { id: 'EMP009', fullName: 'Hendra Gunawan', unit: 'Guru Sosiologi', status: 'Hadir', checkIn: '07:42', checkOut: '15:22' },
    { id: 'EMP010', fullName: 'Indira Sari', unit: 'Guru Seni Budaya', status: 'Hadir', checkIn: '07:52', checkOut: '15:32' },
    { id: 'EMP011', fullName: 'Joko Widodo', unit: 'Guru Pendidikan Jasmani', status: 'Hadir', checkIn: '07:38', checkOut: '15:18' },
    { id: 'EMP012', fullName: 'Kartini Sari', unit: 'Guru Bahasa Inggris', status: 'Terlambat', checkIn: '08:10', checkOut: '15:40' }
  ];

  // Unit filter options
  const unitOptions = [
    { value: '', label: 'Semua Unit' },
    { value: 'Guru Matematika', label: 'Guru Matematika' },
    { value: 'Guru Bahasa Indonesia', label: 'Guru Bahasa Indonesia' },
    { value: 'Guru Fisika', label: 'Guru Fisika' },
    { value: 'Guru Kimia', label: 'Guru Kimia' },
    { value: 'Guru Sejarah', label: 'Guru Sejarah' },
    { value: 'Guru Biologi', label: 'Guru Biologi' },
    { value: 'Guru Geografi', label: 'Guru Geografi' },
    { value: 'Guru Ekonomi', label: 'Guru Ekonomi' },
    { value: 'Guru Sosiologi', label: 'Guru Sosiologi' },
    { value: 'Guru Seni Budaya', label: 'Guru Seni Budaya' },
    { value: 'Guru Pendidikan Jasmani', label: 'Guru Pendidikan Jasmani' },
    { value: 'Guru Bahasa Inggris', label: 'Guru Bahasa Inggris' }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      'Hadir': { color: 'bg-success text-success-foreground', icon: 'CheckCircle' },
      'Terlambat': { color: 'bg-warning text-warning-foreground', icon: 'Clock' },
      'Tidak Hadir': { color: 'bg-error text-error-foreground', icon: 'XCircle' }
    };

    const config = statusConfig?.[status] || statusConfig?.['Tidak Hadir'];
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} className="mr-1" />
        {status}
      </span>
    );
  };

  const filteredData = attendanceData?.filter(item => {
    const matchesSearch = item?.fullName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      item?.unit?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      item?.id?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesUnit = !unitFilter || item?.unit === unitFilter;
    return matchesSearch && matchesUnit;
  });

  const totalPages = Math.ceil(filteredData?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData?.slice(startIndex, startIndex + itemsPerPage);

  const handleExportTable = async () => {
    try {
      await exportTodayTable(); // download CSV (mock)
    } catch (e) {
      console.error(e);
      alert('Export gagal (mock).');
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 sm:mb-0">Kehadiran Hari Ini</h3>
        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <Select
            placeholder="Filter Unit"
            options={unitOptions}
            value={unitFilter}
            onChange={setUnitFilter}
            className="w-full sm:w-48"
          />
          <Input
            type="search"
            placeholder="Cari karyawan..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-full sm:w-64"
          />
          <Button
            variant="outline"
            iconName="Download"
            iconPosition="left"
            iconSize={16}
            onClick={handleExportTable}
          >
            Export
          </Button>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">ID</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Nama Lengkap</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Unit</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Masuk</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Keluar</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData?.map((item, index) => (
              <tr
                key={item?.id}
                className={`border-b border-border hover:bg-muted/50 transition-smooth ${index % 2 === 0 ? 'bg-muted/20' : ''}`}
              >
                <td className="py-3 px-4 text-sm font-medium text-foreground">{item?.id}</td>
                <td className="py-3 px-4 text-sm text-foreground">{item?.fullName}</td>
                <td className="py-3 px-4 text-sm text-muted-foreground">{item?.unit}</td>
                <td className="py-3 px-4">{getStatusBadge(item?.status)}</td>
                <td className="py-3 px-4 text-sm text-foreground">{item?.checkIn}</td>
                <td className="py-3 px-4 text-sm text-foreground">{item?.checkOut}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {paginatedData?.map((item) => (
          <div key={item?.id} className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="font-medium text-foreground">{item?.fullName}</h4>
                <p className="text-sm text-muted-foreground">{item?.id}</p>
              </div>
              {getStatusBadge(item?.status)}
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Unit:</span>
                <span className="text-sm text-foreground">{item?.unit}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Masuk:</span>
                <span className="text-sm text-foreground">{item?.checkIn}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Keluar:</span>
                <span className="text-sm text-foreground">{item?.checkOut}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
          <div className="text-sm text-muted-foreground">
            Menampilkan {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredData?.length)} dari {filteredData?.length} data
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              iconName="ChevronLeft"
              iconPosition="left"
              iconSize={16}
            >
              Previous
            </Button>
            <span className="text-sm text-foreground px-3 py-1">
              {currentPage} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              iconName="ChevronRight"
              iconPosition="right"
              iconSize={16}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodayAttendanceTable;
