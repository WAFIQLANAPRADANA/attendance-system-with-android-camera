import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import DeviceStatusBadge from './DeviceStatusBadge';

const DeviceCard = ({ device, onEdit, onDelete, onSync }) => {
  const formatLastSync = (timestamp) => {
    if (!timestamp) return 'Never';
    const date = new Date(timestamp);
    return date?.toLocaleString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-3">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-foreground truncate">
            {device?.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            {device?.ipAddress}
          </p>
        </div>
        <DeviceStatusBadge status={device?.status} />
      </div>
      {/* Details */}
      <div className="space-y-2">
        <div className="flex items-center text-xs text-muted-foreground">
          <Icon name="MapPin" size={12} className="mr-2 flex-shrink-0" />
          <span className="truncate">{device?.location}</span>
        </div>
        
        <div className="flex items-center text-xs text-muted-foreground">
          <Icon name="Clock" size={12} className="mr-2 flex-shrink-0" />
          <span>Sync: {formatLastSync(device?.lastSync)}</span>
        </div>
        
        {device?.pendingLogs > 0 && (
          <div className="flex items-center text-xs text-warning">
            <Icon name="AlertCircle" size={12} className="mr-2 flex-shrink-0" />
            <span>{device?.pendingLogs} pending logs</span>
          </div>
        )}
      </div>
      {/* Actions */}
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="xs"
            onClick={() => onEdit(device)}
            iconName="Edit2"
            iconSize={12}
          >
            Edit
          </Button>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => onSync(device)}
            iconName="RefreshCw"
            iconSize={12}
            disabled={device?.status === 'offline'}
          >
            Sync
          </Button>
        </div>
        
        <Button
          variant="ghost"
          size="xs"
          onClick={() => onDelete(device)}
          iconName="Trash2"
          iconSize={12}
          className="text-destructive hover:text-destructive"
        >
          Delete
        </Button>
      </div>
    </div>
  );
};

export default DeviceCard;