import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, device, isLoading, isBulk = false, count = 0 }) => {
  if (!isOpen) return null;

  const getTitle = () => {
    if (isBulk) {
      return `Delete ${count} Device${count > 1 ? 's' : ''}`;
    }
    return 'Delete Device';
  };

  const getMessage = () => {
    if (isBulk) {
      return `Are you sure you want to delete ${count} selected device${count > 1 ? 's' : ''}? This action cannot be undone and will remove all associated attendance logs.`;
    }
    return `Are you sure you want to delete "${device?.name}"? This action cannot be undone and will remove all associated attendance logs.`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-1200 p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-md">
        {/* Header */}
        <div className="flex items-center space-x-3 p-6 border-b border-border">
          <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
            <Icon name="AlertTriangle" size={20} className="text-destructive" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              {getTitle()}
            </h2>
            <p className="text-sm text-muted-foreground">
              This action is permanent
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-sm text-foreground leading-relaxed">
            {getMessage()}
          </p>

          {!isBulk && device && (
            <div className="mt-4 p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Monitor" size={16} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{device?.name}</p>
                  <p className="text-xs text-muted-foreground">{device?.location}</p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
            <div className="flex items-start space-x-2">
              <Icon name="AlertCircle" size={16} className="text-destructive mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-destructive">Warning</p>
                <p className="text-xs text-destructive/80 mt-1">
                  All attendance logs and historical data associated with {isBulk ? 'these devices' : 'this device'} will be permanently deleted.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border bg-muted/20">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            loading={isLoading}
            iconName="Trash2"
            iconPosition="left"
            iconSize={16}
          >
            {isBulk ? `Delete ${count} Device${count > 1 ? 's' : ''}` : 'Delete Device'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;