import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkActionsBar = ({ 
  selectedCount, 
  onBulkDelete, 
  onBulkExport, 
  onBulkStatusChange,
  onDeselectAll 
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  const handleBulkDelete = async () => {
    setIsLoading(true);
    try {
      await onBulkDelete();
      setShowConfirmDelete(false);
    } catch (error) {
      console.error('Error deleting employees:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBulkExport = async () => {
    setIsLoading(true);
    try {
      await onBulkExport();
    } catch (error) {
      console.error('Error exporting employees:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (status) => {
    setIsLoading(true);
    try {
      await onBulkStatusChange(status);
    } catch (error) {
      console.error('Error updating status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (selectedCount === 0) return null;

  return (
    <>
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40">
        <div className="bg-card border border-border rounded-lg shadow-lg p-4 min-w-96">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-primary-foreground">
                  {selectedCount}
                </span>
              </div>
              <span className="text-sm font-medium text-foreground">
                {selectedCount} karyawan dipilih
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              {/* Status Change Dropdown */}
              <div className="relative group">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="UserCheck"
                  iconPosition="left"
                  iconSize={14}
                  disabled={isLoading}
                >
                  Ubah Status
                </Button>
                
                <div className="absolute bottom-full left-0 mb-2 w-48 bg-popover border border-border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="py-1">
                    <button
                      onClick={() => handleStatusChange('Active')}
                      className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                      disabled={isLoading}
                    >
                      <Icon name="CheckCircle" size={14} className="mr-2 text-green-600" />
                      Set Active
                    </button>
                    <button
                      onClick={() => handleStatusChange('Inactive')}
                      className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                      disabled={isLoading}
                    >
                      <Icon name="XCircle" size={14} className="mr-2 text-red-600" />
                      Set Inactive
                    </button>
                    <button
                      onClick={() => handleStatusChange('Suspended')}
                      className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                      disabled={isLoading}
                    >
                      <Icon name="PauseCircle" size={14} className="mr-2 text-yellow-600" />
                      Set Suspended
                    </button>
                  </div>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={handleBulkExport}
                iconName="Download"
                iconPosition="left"
                iconSize={14}
                disabled={isLoading}
              >
                Export
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowConfirmDelete(true)}
                iconName="Trash2"
                iconPosition="left"
                iconSize={14}
                disabled={isLoading}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                Hapus
              </Button>

              <div className="w-px h-6 bg-border mx-2" />

              <Button
                variant="ghost"
                size="icon"
                onClick={onDeselectAll}
                disabled={isLoading}
              >
                <Icon name="X" size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showConfirmDelete && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" />
            
            <div className="relative bg-card rounded-lg shadow-xl w-full max-w-md">
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                    <Icon name="AlertTriangle" size={24} className="text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      Konfirmasi Hapus
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Tindakan ini tidak dapat dibatalkan
                    </p>
                  </div>
                </div>
                
                <p className="text-sm text-foreground mb-6">
                  Apakah Anda yakin ingin menghapus <strong>{selectedCount} karyawan</strong> yang dipilih? 
                  Data yang dihapus tidak dapat dikembalikan.
                </p>
                
                <div className="flex items-center justify-end space-x-3">
                  <Button
                    variant="ghost"
                    onClick={() => setShowConfirmDelete(false)}
                    disabled={isLoading}
                  >
                    Batal
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleBulkDelete}
                    loading={isLoading}
                    iconName="Trash2"
                    iconPosition="left"
                    iconSize={14}
                  >
                    Hapus {selectedCount} Karyawan
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BulkActionsBar;