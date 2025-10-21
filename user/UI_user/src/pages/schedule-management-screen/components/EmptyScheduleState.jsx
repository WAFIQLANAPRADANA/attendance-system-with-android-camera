import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyScheduleState = ({ 
  hasFilters = false, 
  onClearFilters,
  onRefresh,
  className = '' 
}) => {
  if (hasFilters) {
    return (
      <div className={`flex flex-col items-center justify-center py-12 px-4 text-center ${className}`}>
        <div className="flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
          <Icon name="Search" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Tidak Ada Jadwal Ditemukan
        </h3>
        <p className="text-muted-foreground mb-6 max-w-md">
          Tidak ada jadwal yang sesuai dengan filter yang dipilih. Coba ubah kriteria pencarian atau hapus filter.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            onClick={onClearFilters}
            iconName="FilterX"
            iconPosition="left"
          >
            Hapus Filter
          </Button>
          <Button
            variant="default"
            onClick={onRefresh}
            iconName="RefreshCw"
            iconPosition="left"
          >
            Refresh Data
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 text-center ${className}`}>
      <div className="flex items-center justify-center w-16 h-16 bg-muted rounded-full mb-4">
        <Icon name="Calendar" size={32} className="text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">
        Belum Ada Jadwal
      </h3>
      <p className="text-muted-foreground mb-6 max-w-md">
        Jadwal kerja Anda belum tersedia. Silakan hubungi administrator untuk mengatur jadwal kerja Anda.
      </p>
      <Button
        variant="default"
        onClick={onRefresh}
        iconName="RefreshCw"
        iconPosition="left"
      >
        Refresh Data
      </Button>
    </div>
  );
};

export default EmptyScheduleState;