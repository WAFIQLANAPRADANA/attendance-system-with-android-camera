import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ScheduleFilters = ({ 
  filters, 
  onFiltersChange, 
  onRefresh,
  isRefreshing = false,
  className = '' 
}) => {
  const statusOptions = [
    { value: 'all', label: 'Semua Status' },
    { value: 'active', label: 'Aktif' },
    { value: 'inactive', label: 'Tidak Aktif' }
  ];

  const periodOptions = [
    { value: 'all', label: 'Semua Periode' },
    { value: 'current_week', label: 'Minggu Ini' },
    { value: 'current_month', label: 'Bulan Ini' },
    { value: 'next_week', label: 'Minggu Depan' },
    { value: 'next_month', label: 'Bulan Depan' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={18} className="text-muted-foreground" />
          <h3 className="text-sm font-medium text-foreground">Filter Jadwal</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onRefresh}
          loading={isRefreshing}
          iconName="RefreshCw"
          iconSize={14}
          className="text-muted-foreground hover:text-foreground"
        >
          Refresh
        </Button>
      </div>
      {/* Filter Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Status Filter */}
        <Select
          label="Status"
          options={statusOptions}
          value={filters?.status}
          onChange={(value) => handleFilterChange('status', value)}
          className="w-full"
        />

        {/* Period Filter */}
        <Select
          label="Periode"
          options={periodOptions}
          value={filters?.period}
          onChange={(value) => handleFilterChange('period', value)}
          className="w-full"
        />

        {/* Search Input */}
        <div className="sm:col-span-2 lg:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-1">
            Cari Jadwal
          </label>
          <div className="relative">
            <Icon 
              name="Search" 
              size={16} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
            <input
              type="text"
              placeholder="Cari berdasarkan judul atau waktu..."
              value={filters?.search}
              onChange={(e) => handleFilterChange('search', e?.target?.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth"
            />
            {filters?.search && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleFilterChange('search', '')}
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 text-muted-foreground hover:text-foreground"
              >
                <Icon name="X" size={12} />
              </Button>
            )}
          </div>
        </div>
      </div>
      {/* Active Filters Summary */}
      {(filters?.status !== 'all' || filters?.period !== 'all' || filters?.search) && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="FilterX" size={14} />
              <span>Filter aktif:</span>
              <div className="flex flex-wrap gap-1">
                {filters?.status !== 'all' && (
                  <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                    {statusOptions?.find(opt => opt?.value === filters?.status)?.label}
                  </span>
                )}
                {filters?.period !== 'all' && (
                  <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                    {periodOptions?.find(opt => opt?.value === filters?.period)?.label}
                  </span>
                )}
                {filters?.search && (
                  <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                    "{filters?.search}"
                  </span>
                )}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onFiltersChange({ status: 'all', period: 'all', search: '' })}
              className="text-muted-foreground hover:text-foreground"
            >
              <Icon name="X" size={14} className="mr-1" />
              Reset
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleFilters;