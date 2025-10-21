import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const AttendanceTable = ({ data, onSort, sortConfig }) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const attendanceData = [
    {
      id: "EMP001",
      fullName: "Dr. Siti Nurhaliza",
      unit: "Administrasi",
      checkIn: "07:45",
      checkOut: "16:30",
      status: "Hadir",
      totalHours: "8h 45m",
      position: "Kepala Sekolah"
    },
    {
      id: "EMP002",
      fullName: "Ahmad Fauzi, S.Pd",
      unit: "Guru",
      checkIn: "08:15",
      checkOut: "15:45",
      status: "Terlambat",
      totalHours: "7h 30m",
      position: "Guru Kelas"
    },
    {
      id: "EMP003",
      fullName: "Maria Magdalena",
      unit: "Administrasi",
      checkIn: "07:30",
      checkOut: "17:00",
      status: "Lembur",
      totalHours: "9h 30m",
      position: "Staff Administrasi"
    },
    {
      id: "EMP004",
      fullName: "Budi Santoso",
      unit: "Keamanan",
      checkIn: "06:00",
      checkOut: "14:00",
      status: "Hadir",
      totalHours: "8h 00m",
      position: "Satpam"
    },
    {
      id: "EMP005",
      fullName: "Dewi Sartika, S.Pd",
      unit: "Guru",
      checkIn: "-",
      checkOut: "-",
      status: "Tidak Hadir",
      totalHours: "0h 00m",
      position: "Guru Mata Pelajaran"
    },
    {
      id: "EMP006",
      fullName: "Rudi Hermawan",
      unit: "Kebersihan",
      checkIn: "05:30",
      checkOut: "13:30",
      status: "Hadir",
      totalHours: "8h 00m",
      position: "Cleaning Service"
    },
    {
      id: "EMP007",
      fullName: "Sari Indah, S.I.Pust",
      unit: "Perpustakaan",
      checkIn: "08:00",
      checkOut: "16:00",
      status: "Hadir",
      totalHours: "8h 00m",
      position: "Pustakawan"
    },
    {
      id: "EMP008",
      fullName: "Joko Widodo",
      unit: "Administrasi",
      checkIn: "09:00",
      checkOut: "17:00",
      status: "Terlambat",
      totalHours: "8h 00m",
      position: "Staff Administrasi"
    },
    {
      id: "EMP009",
      fullName: "Ani Yudhoyono, S.Pd",
      unit: "Guru",
      checkIn: "07:45",
      checkOut: "15:45",
      status: "Hadir",
      totalHours: "8h 00m",
      position: "Wakil Kepala Sekolah"
    },
    {
      id: "EMP010",
      fullName: "Bambang Susilo",
      unit: "Keamanan",
      checkIn: "14:00",
      checkOut: "22:00",
      status: "Hadir",
      totalHours: "8h 00m",
      position: "Satpam"
    }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      'Hadir': { bg: 'bg-green-100', text: 'text-green-800', icon: 'CheckCircle' },
      'Terlambat': { bg: 'bg-orange-100', text: 'text-orange-800', icon: 'Clock' },
      'Tidak Hadir': { bg: 'bg-red-100', text: 'text-red-800', icon: 'XCircle' },
      'Lembur': { bg: 'bg-purple-100', text: 'text-purple-800', icon: 'Timer' }
    };

    const config = statusConfig?.[status] || statusConfig?.['Hadir'];

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config?.bg} ${config?.text}`}>
        <Icon name={config?.icon} size={12} className="mr-1" />
        {status}
      </span>
    );
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRows(attendanceData?.map(item => item?.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id, checked) => {
    if (checked) {
      setSelectedRows(prev => [...prev, id]);
    } else {
      setSelectedRows(prev => prev?.filter(rowId => rowId !== id));
    }
  };

  const handleSort = (column) => {
    onSort(column);
  };

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) {
      return <Icon name="ArrowUpDown" size={14} className="ml-1 text-muted-foreground" />;
    }
    return sortConfig?.direction === 'asc' 
      ? <Icon name="ArrowUp" size={14} className="ml-1 text-primary" />
      : <Icon name="ArrowDown" size={14} className="ml-1 text-primary" />;
  };

  const totalPages = Math.ceil(attendanceData?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = attendanceData?.slice(startIndex, endIndex);

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">
            Detail Kehadiran Karyawan
          </h3>
          <div className="text-sm text-muted-foreground">
            {selectedRows?.length > 0 && (
              <span className="mr-4">
                {selectedRows?.length} item dipilih
              </span>
            )}
            Total: {attendanceData?.length} karyawan
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="w-12 px-4 py-3 text-left">
                <Checkbox
                  checked={selectedRows?.length === attendanceData?.length}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                />
              </th>
              <th 
                className="px-4 py-3 text-left text-sm font-medium text-foreground cursor-pointer hover:bg-muted/80"
                onClick={() => handleSort('id')}
              >
                <div className="flex items-center">
                  ID
                  {getSortIcon('id')}
                </div>
              </th>
              <th 
                className="px-4 py-3 text-left text-sm font-medium text-foreground cursor-pointer hover:bg-muted/80"
                onClick={() => handleSort('fullName')}
              >
                <div className="flex items-center">
                  Nama Lengkap
                  {getSortIcon('fullName')}
                </div>
              </th>
              <th 
                className="px-4 py-3 text-left text-sm font-medium text-foreground cursor-pointer hover:bg-muted/80"
                onClick={() => handleSort('unit')}
              >
                <div className="flex items-center">
                  Unit
                  {getSortIcon('unit')}
                </div>
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                Check-in
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                Check-out
              </th>
              <th 
                className="px-4 py-3 text-left text-sm font-medium text-foreground cursor-pointer hover:bg-muted/80"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center">
                  Status
                  {getSortIcon('status')}
                </div>
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                Total Jam
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {currentData?.map((item, index) => (
              <tr 
                key={item?.id}
                className={`hover:bg-muted/50 ${index % 2 === 0 ? 'bg-background' : 'bg-muted/20'}`}
              >
                <td className="px-4 py-3">
                  <Checkbox
                    checked={selectedRows?.includes(item?.id)}
                    onChange={(e) => handleSelectRow(item?.id, e?.target?.checked)}
                  />
                </td>
                <td className="px-4 py-3 text-sm font-medium text-foreground">
                  {item?.id}
                </td>
                <td className="px-4 py-3">
                  <div>
                    <div className="text-sm font-medium text-foreground">
                      {item?.fullName}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item?.position}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  {item?.unit}
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  {item?.checkIn}
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  {item?.checkOut}
                </td>
                <td className="px-4 py-3">
                  {getStatusBadge(item?.status)}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-foreground">
                  {item?.totalHours}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div className="px-4 py-3 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Menampilkan {startIndex + 1} - {Math.min(endIndex, attendanceData?.length)} dari {attendanceData?.length} data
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
            <span className="text-sm text-foreground px-3 py-1 bg-muted rounded">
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
      </div>
    </div>
  );
};

export default AttendanceTable;