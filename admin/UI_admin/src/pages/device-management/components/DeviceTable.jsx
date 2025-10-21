import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import DeviceStatusBadge from './DeviceStatusBadge';

const DeviceTable = ({ devices, selectedDevices, onSelectionChange, onEdit, onDelete, onSync, onSort, sortConfig }) => {
  const [hoveredRow, setHoveredRow] = useState(null);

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

  const handleSelectAll = (checked) => {
    if (checked) {
      onSelectionChange(devices?.map(device => device?.id));
    } else {
      onSelectionChange([]);
    }
  };

  const handleSelectDevice = (deviceId, checked) => {
    if (checked) {
      onSelectionChange([...selectedDevices, deviceId]);
    } else {
      onSelectionChange(selectedDevices?.filter(id => id !== deviceId));
    }
  };

  const getSortIcon = (column) => {
    if (sortConfig?.column !== column) {
      return <Icon name="ArrowUpDown" size={14} className="opacity-50" />;
    }
    return sortConfig?.direction === 'asc' 
      ? <Icon name="ArrowUp" size={14} />
      : <Icon name="ArrowDown" size={14} />;
  };

  const isAllSelected = devices?.length > 0 && selectedDevices?.length === devices?.length;
  const isIndeterminate = selectedDevices?.length > 0 && selectedDevices?.length < devices?.length;

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="w-12 px-4 py-3">
                <Checkbox
                  checked={isAllSelected}
                  indeterminate={isIndeterminate}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                />
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('name')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <span>Device Name</span>
                  {getSortIcon('name')}
                </button>
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('ipAddress')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <span>IP Address</span>
                  {getSortIcon('ipAddress')}
                </button>
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('location')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <span>Location</span>
                  {getSortIcon('location')}
                </button>
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('status')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <span>Status</span>
                  {getSortIcon('status')}
                </button>
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('pendingLogs')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <span>Pending Logs</span>
                  {getSortIcon('pendingLogs')}
                </button>
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => onSort('lastSync')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  <span>Last Sync</span>
                  {getSortIcon('lastSync')}
                </button>
              </th>
              <th className="text-center px-4 py-3 w-32">
                <span className="text-sm font-medium text-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {devices?.map((device, index) => (
              <tr
                key={device?.id}
                className={`border-b border-border transition-colors ${
                  index % 2 === 0 ? 'bg-background' : 'bg-muted/20'
                } ${hoveredRow === device?.id ? 'bg-muted/40' : ''}`}
                onMouseEnter={() => setHoveredRow(device?.id)}
                onMouseLeave={() => setHoveredRow(null)}
              >
                <td className="px-4 py-3">
                  <Checkbox
                    checked={selectedDevices?.includes(device?.id)}
                    onChange={(e) => handleSelectDevice(device?.id, e?.target?.checked)}
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name="Monitor" size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{device?.name}</p>
                      <p className="text-xs text-muted-foreground">{device?.model}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-foreground font-mono">{device?.ipAddress}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-2">
                    <Icon name="MapPin" size={14} className="text-muted-foreground" />
                    <span className="text-sm text-foreground">{device?.location}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <DeviceStatusBadge status={device?.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-2">
                    {device?.pendingLogs > 0 ? (
                      <>
                        <Icon name="AlertCircle" size={14} className="text-warning" />
                        <span className="text-sm font-medium text-warning">{device?.pendingLogs}</span>
                      </>
                    ) : (
                      <span className="text-sm text-muted-foreground">0</span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-muted-foreground">
                    {formatLastSync(device?.lastSync)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center space-x-1">
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onEdit(device)}
                      iconName="Edit2"
                      iconSize={14}
                      className="text-muted-foreground hover:text-foreground"
                    />
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onSync(device)}
                      iconName="RefreshCw"
                      iconSize={14}
                      disabled={device?.status === 'offline'}
                      className="text-muted-foreground hover:text-primary disabled:opacity-50"
                    />
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onDelete(device)}
                      iconName="Trash2"
                      iconSize={14}
                      className="text-muted-foreground hover:text-destructive"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {devices?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Monitor" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No devices found</h3>
          <p className="text-sm text-muted-foreground">Add your first attendance device to get started.</p>
        </div>
      )}
    </div>
  );
};

export default DeviceTable;