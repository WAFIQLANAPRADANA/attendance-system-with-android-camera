import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const EmployeeTable = ({ 
  employees, 
  selectedEmployees, 
  onSelectEmployee, 
  onSelectAll, 
  onEditEmployee, 
  onDeleteEmployee,
  sortConfig,
  onSort,
  currentPage,
  itemsPerPage
}) => {
  const [hoveredRow, setHoveredRow] = useState(null);

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) {
      return <Icon name="ArrowUpDown" size={14} className="opacity-50" />;
    }
    return sortConfig?.direction === 'asc' 
      ? <Icon name="ArrowUp" size={14} className="text-primary" />
      : <Icon name="ArrowDown" size={14} className="text-primary" />;
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'Active': { bg: 'bg-green-100', text: 'text-green-800', dot: 'bg-green-500' },
      'Inactive': { bg: 'bg-red-100', text: 'text-red-800', dot: 'bg-red-500' },
      'Suspended': { bg: 'bg-yellow-100', text: 'text-yellow-800', dot: 'bg-yellow-500' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.['Inactive'];
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config?.bg} ${config?.text}`}>
        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${config?.dot}`}></span>
        {status}
      </span>
    );
  };

  const getEmploymentStatusBadge = (status) => {
    const statusConfig = {
      'Permanent': { bg: 'bg-blue-100', text: 'text-blue-800' },
      'Contract': { bg: 'bg-purple-100', text: 'text-purple-800' },
      'Temporary': { bg: 'bg-orange-100', text: 'text-orange-800' }
    };
    
    const config = statusConfig?.[status] || statusConfig?.['Contract'];
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config?.bg} ${config?.text}`}>
        {status}
      </span>
    );
  };

  const getBiometricIcon = (hasData) => {
    return hasData ? (
      <Icon name="Check" size={16} className="text-green-600" />
    ) : (
      <Icon name="X" size={16} className="text-red-400" />
    );
  };

  const getLocationIcon = (location) => {
    return location ? (
      <Icon name="MapPin" size={16} className="text-green-600" />
    ) : (
      <Icon name="MapPinOff" size={16} className="text-red-400" />
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString)?.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const calculateWorkDuration = (startDate, endDate) => {
    if (!startDate) return '-';
    
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : new Date();
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const years = Math.floor(diffDays / 365);
    const months = Math.floor((diffDays % 365) / 30);
    
    if (years > 0) {
      return `${years}th ${months}bln`;
    } else if (months > 0) {
      return `${months} bulan`;
    } else {
      return `${diffDays} hari`;
    }
  };

  const startIndex = (currentPage - 1) * itemsPerPage;

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="w-12 px-4 py-3 text-left">
                <Checkbox
                  checked={selectedEmployees?.length === employees?.length && employees?.length > 0}
                  onChange={onSelectAll}
                  indeterminate={selectedEmployees?.length > 0 && selectedEmployees?.length < employees?.length}
                />
              </th>
              {[
                { key: 'pin', label: 'PIN', width: 'w-20' },
                { key: 'fullName', label: 'Nama Lengkap', width: 'w-48' },
                { key: 'nickname', label: 'Nama Panggilan', width: 'w-32' },
                { key: 'unit', label: 'Unit', width: 'w-32' },
                { key: 'position', label: 'Jabatan', width: 'w-32' },
                { key: 'gender', label: 'Gender', width: 'w-24' },
                { key: 'photo', label: 'Foto', width: 'w-20' },
                { key: 'location', label: 'Lokasi', width: 'w-24' },
                { key: 'face', label: 'Wajah', width: 'w-20' },
                { key: 'privilege', label: 'Hak Akses', width: 'w-28' },
                { key: 'status', label: 'Status', width: 'w-28' },
                { key: 'employmentStatus', label: 'Status Kerja', width: 'w-32' },
                { key: 'startDate', label: 'Tanggal Mulai', width: 'w-32' },
                { key: 'endDate', label: 'Tanggal Selesai', width: 'w-32' },
                { key: 'workDuration', label: 'Masa Kerja', width: 'w-28' }
              ]?.map((column) => (
                <th 
                  key={column?.key}
                  className={`${column?.width} px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-pointer hover:bg-muted/70 transition-colors`}
                  onClick={() => onSort(column?.key)}
                >
                  <div className="flex items-center space-x-1">
                    <span>{column?.label}</span>
                    {getSortIcon(column?.key)}
                  </div>
                </th>
              ))}
              <th className="w-24 px-4 py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {employees?.map((employee, index) => (
              <tr 
                key={employee?.id}
                className={`transition-colors hover:bg-muted/30 ${
                  (startIndex + index) % 2 === 0 ? 'bg-background' : 'bg-muted/20'
                }`}
                onMouseEnter={() => setHoveredRow(employee?.id)}
                onMouseLeave={() => setHoveredRow(null)}
              >
                <td className="px-4 py-3">
                  <Checkbox
                    checked={selectedEmployees?.includes(employee?.id)}
                    onChange={() => onSelectEmployee(employee?.id)}
                  />
                </td>
                <td className="px-4 py-3 text-sm font-mono text-foreground">
                  {employee?.pin}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-primary">
                        {employee?.fullName?.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        {employee?.fullName}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        ID: {employee?.id}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  {employee?.nickname}
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  {employee?.unit}
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  {employee?.position}
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon 
                      name={employee?.gender === 'Laki-laki' ? 'User' : 'UserCheck'} 
                      size={14} 
                      className="text-muted-foreground" 
                    />
                    <span>{employee?.gender}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <Icon name="Camera" size={16} className="text-primary" />
                </td>
                <td className="px-4 py-3 text-center">
                  {getLocationIcon(employee?.location)}
                </td>
                <td className="px-4 py-3 text-center">
                  {getBiometricIcon(employee?.face)}
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    employee?.privilege === 'Admin' ?'bg-purple-100 text-purple-800'
                      : employee?.privilege === 'Supervisor' ?'bg-blue-100 text-blue-800' :'bg-gray-100 text-gray-800'
                  }`}>
                    {employee?.privilege}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {getStatusBadge(employee?.status)}
                </td>
                <td className="px-4 py-3">
                  {getEmploymentStatusBadge(employee?.employmentStatus)}
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  {formatDate(employee?.startDate)}
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  {formatDate(employee?.endDate)}
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  {calculateWorkDuration(employee?.startDate, employee?.endDate)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center space-x-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEditEmployee(employee)}
                      className="h-8 w-8 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Icon name="Edit" size={14} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDeleteEmployee(employee)}
                      className="h-8 w-8 hover:bg-red-50 hover:text-red-600"
                    >
                      <Icon name="Trash2" size={14} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {employees?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Users" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">
            Tidak ada karyawan ditemukan
          </h3>
          <p className="text-muted-foreground">
            Belum ada data karyawan atau sesuaikan filter pencarian Anda.
          </p>
        </div>
      )}
    </div>
  );
};

export default EmployeeTable;