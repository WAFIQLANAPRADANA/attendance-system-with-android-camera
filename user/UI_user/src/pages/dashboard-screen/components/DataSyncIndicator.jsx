import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const DataSyncIndicator = ({ className = '' }) => {
  const [lastSync, setLastSync] = useState(new Date());
  const [syncStatus, setSyncStatus] = useState('synced'); // synced, syncing, error

  useEffect(() => {
    // Simulate periodic sync checks
    const interval = setInterval(() => {
      const now = new Date();
      const timeDiff = now - lastSync;
      
      // If more than 5 minutes, show as needs sync
      if (timeDiff > 5 * 60 * 1000) {
        setSyncStatus('error');
      }
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [lastSync]);

  const handleManualSync = async () => {
    setSyncStatus('syncing');
    
    try {
      // Simulate sync process
      await new Promise(resolve => setTimeout(resolve, 2000));
      setLastSync(new Date());
      setSyncStatus('synced');
    } catch (error) {
      setSyncStatus('error');
    }
  };

  const formatLastSync = (date) => {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Baru saja';
    if (minutes < 60) return `${minutes} menit yang lalu`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} jam yang lalu`;
    
    return date?.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSyncConfig = () => {
    switch (syncStatus) {
      case 'syncing':
        return {
          icon: 'Loader2',
          color: 'text-primary',
          bgColor: 'bg-primary/10',
          text: 'Menyinkronkan data...',
          animate: 'animate-spin'
        };
      case 'synced':
        return {
          icon: 'CheckCircle',
          color: 'text-success',
          bgColor: 'bg-success/10',
          text: `Tersinkron: ${formatLastSync(lastSync)}`,
          animate: ''
        };
      case 'error':
        return {
          icon: 'AlertCircle',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          text: 'Perlu sinkronisasi',
          animate: ''
        };
      default:
        return {
          icon: 'Wifi',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          text: 'Status tidak diketahui',
          animate: ''
        };
    }
  };

  const syncConfig = getSyncConfig();

  return (
    <div className={`bg-card border border-border rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`flex items-center justify-center w-8 h-8 rounded-lg ${syncConfig?.bgColor}`}>
            <Icon 
              name={syncConfig?.icon} 
              size={16} 
              className={`${syncConfig?.color} ${syncConfig?.animate}`}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Sinkronisasi Data</p>
            <p className={`text-xs ${syncConfig?.color}`}>
              {syncConfig?.text}
            </p>
          </div>
        </div>
        
        {syncStatus !== 'syncing' && (
          <button
            onClick={handleManualSync}
            className="flex items-center space-x-1 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/10 rounded-md transition-smooth"
          >
            <Icon name="RefreshCw" size={12} />
            <span>Sinkron</span>
          </button>
        )}
      </div>
      <div className="mt-3 text-xs text-muted-foreground">
        <p>Data kehadiran akan disinkronkan secara otomatis setiap 5 menit. Pastikan koneksi internet stabil untuk sinkronisasi yang optimal.</p>
      </div>
    </div>
  );
};

export default DataSyncIndicator;