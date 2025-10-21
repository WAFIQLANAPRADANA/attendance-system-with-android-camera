import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ScheduleTable = ({ 
  schedules, 
  selectedSchedule, 
  onScheduleSelect, 
  onEditSchedule, 
  onDeleteSchedule,
  searchTerm,
  onSearchChange,
  filterStatus,
  onFilterChange
}) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const statusOptions = [
    { value: 'all', label: 'Semua Status' },
    { value: 'active', label: 'Aktif' },
    { value: 'inactive', label: 'Tidak Aktif' }
  ];

  const handleSelectAll = (e) => {
    if (e?.target?.checked) {
      setSelectedItems(schedules?.map(schedule => schedule?.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (scheduleId) => {
    setSelectedItems(prev => 
      prev?.includes(scheduleId) 
        ? prev?.filter(id => id !== scheduleId)
        : [...prev, scheduleId]
    );
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortedSchedules = () => {
    let filteredSchedules = schedules?.filter(schedule => {
      const matchesSearch = schedule?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      const matchesStatus = filterStatus === 'all' || schedule?.status === filterStatus;
      return matchesSearch && matchesStatus;
    });

    if (sortConfig?.key) {
      filteredSchedules?.sort((a, b) => {
        if (a?.[sortConfig?.key] < b?.[sortConfig?.key]) {
          return sortConfig?.direction === 'asc' ? -1 : 1;
        }
        if (a?.[sortConfig?.key] > b?.[sortConfig?.key]) {
          return sortConfig?.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filteredSchedules;
  };

  const formatTime = (time) => {
    return new Date(`2000-01-01T${time}`)?.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const formatActiveDays = (days) => {
    const dayNames = {
      monday: 'Sen',
      tuesday: 'Sel',
      wednesday: 'Rab',
      thursday: 'Kam',
      friday: 'Jum',
      saturday: 'Sab',
      sunday: 'Min'
    };
    
    return Object.entries(days)?.filter(([_, active]) => active)?.map(([day, _]) => dayNames?.[day])?.join(', ');
  };

  const sortedSchedules = getSortedSchedules();

  return (
    <div className="bg-card rounded-lg border border-border">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Daftar Jadwal</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Kelola jadwal kerja karyawan
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              type="search"
              placeholder="Cari jadwal..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e?.target?.value)}
              className="w-full sm:w-64"
            />
            
            <Select
              options={statusOptions}
              value={filterStatus}
              onChange={onFilterChange}
              placeholder="Filter Status"
              className="w-full sm:w-40"
            />
          </div>
        </div>
      </div>
      {/* Bulk Actions */}
      {selectedItems?.length > 0 && (
        <div className="p-4 bg-muted border-b border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">
              {selectedItems?.length} jadwal dipilih
            </span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Icon name="Edit" size={16} className="mr-2" />
                Edit Massal
              </Button>
              <Button variant="destructive" size="sm">
                <Icon name="Trash2" size={16} className="mr-2" />
                Hapus
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="w-12 p-4">
                <input
                  type="checkbox"
                  checked={selectedItems?.length === schedules?.length && schedules?.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-border"
                />
              </th>
              <th className="text-left p-4 font-medium text-foreground">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  Nama Jadwal
                  <Icon 
                    name={sortConfig?.key === 'name' && sortConfig?.direction === 'desc' ? 'ChevronDown' : 'ChevronUp'} 
                    size={16} 
                  />
                </button>
              </th>
              <th className="text-left p-4 font-medium text-foreground">Jam Masuk</th>
              <th className="text-left p-4 font-medium text-foreground">Jam Keluar</th>
              <th className="text-left p-4 font-medium text-foreground">Hari Aktif</th>
              <th className="text-left p-4 font-medium text-foreground">Karyawan</th>
              <th className="text-left p-4 font-medium text-foreground">Status</th>
              <th className="text-center p-4 font-medium text-foreground">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {sortedSchedules?.map((schedule, index) => (
              <tr 
                key={schedule?.id}
                className={`border-b border-border hover:bg-muted/50 transition-colors cursor-pointer ${
                  selectedSchedule?.id === schedule?.id ? 'bg-primary/5' : ''
                } ${index % 2 === 0 ? 'bg-background' : 'bg-muted/20'}`}
                onClick={() => onScheduleSelect(schedule)}
              >
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedItems?.includes(schedule?.id)}
                    onChange={() => handleSelectItem(schedule?.id)}
                    onClick={(e) => e?.stopPropagation()}
                    className="rounded border-border"
                  />
                </td>
                <td className="p-4">
                  <div className="font-medium text-foreground">{schedule?.name}</div>
                  <div className="text-sm text-muted-foreground">{schedule?.description}</div>
                </td>
                <td className="p-4 text-foreground">{formatTime(schedule?.checkInTime)}</td>
                <td className="p-4 text-foreground">{formatTime(schedule?.checkOutTime)}</td>
                <td className="p-4">
                  <span className="text-sm text-foreground">
                    {formatActiveDays(schedule?.activeDays)}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-foreground font-medium">
                      {schedule?.assignedEmployees?.length}
                    </span>
                    <span className="text-muted-foreground text-sm">karyawan</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    schedule?.status === 'active' ?'bg-success/10 text-success' :'bg-muted text-muted-foreground'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                      schedule?.status === 'active' ? 'bg-success' : 'bg-muted-foreground'
                    }`} />
                    {schedule?.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e?.stopPropagation();
                        onEditSchedule(schedule);
                      }}
                      className="h-8 w-8"
                    >
                      <Icon name="Edit" size={14} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e?.stopPropagation();
                        onDeleteSchedule(schedule?.id);
                      }}
                      className="h-8 w-8 text-destructive hover:text-destructive"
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
      {/* Empty State */}
      {sortedSchedules?.length === 0 && (
        <div className="p-12 text-center">
          <Icon name="Calendar" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">Tidak ada jadwal</h3>
          <p className="text-muted-foreground mb-4">
            {searchTerm || filterStatus !== 'all' ?'Tidak ada jadwal yang sesuai dengan filter' :'Belum ada jadwal yang dibuat'
            }
          </p>
          {!searchTerm && filterStatus === 'all' && (
            <Button variant="outline">
              <Icon name="Plus" size={16} className="mr-2" />
              Buat Jadwal Pertama
            </Button>
          )}
        </div>
      )}
      {/* Pagination */}
      {sortedSchedules?.length > 0 && (
        <div className="p-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Menampilkan {sortedSchedules?.length} dari {schedules?.length} jadwal
            </span>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                <Icon name="ChevronLeft" size={16} />
              </Button>
              <span className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded">1</span>
              <Button variant="outline" size="sm" disabled>
                <Icon name="ChevronRight" size={16} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleTable;