import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
// ⬇️ tambahkan ini
import { exportEmployees } from '../../../services/employees';

const EmployeeToolbar = ({ 
  onAddEmployee, 
  onImport, 
  onExport, 
  totalEmployees,
  filteredCount 
}) => {
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // fallback: kalau parent tidak kasih onExport, pakai exportEmployees() dari mock
  const handleExport = async (format) => {
    setIsLoading(true);
    try {
      if (onExport) {
        await onExport(format);
      } else {
        // untuk sekarang, semua format -> CSV mock
        await exportEmployees();
      }
      setShowExportMenu(false);
    } catch (error) {
      console.error('Export error:', error);
      alert('Export gagal.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImport = async (event) => {
    const file = event?.target?.files?.[0];
    if (file) {
      setIsLoading(true);
      try {
        if (onImport) {
          await onImport(file);
        } else {
          // tidak ada backend: kasih info saja
          alert('Import mock: file diterima (belum di-parse).');
        }
      } catch (error) {
        console.error('Import error:', error);
      } finally {
        setIsLoading(false);
        event.target.value = ''; // Reset file input
      }
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        {/* Left Section - Title and Stats */}
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-1">
            Manajemen Karyawan
          </h2>
          <p className="text-sm text-muted-foreground">
            {filteredCount !== totalEmployees 
              ? `Menampilkan ${filteredCount} dari ${totalEmployees} karyawan`
              : `Total ${totalEmployees} karyawan`
            }
          </p>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center space-x-3">
          {/* Import Button */}
          <div className="relative">
            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleImport}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={isLoading}
            />
            <Button
              variant="outline"
              size="sm"
              iconName="Upload"
              iconPosition="left"
              iconSize={16}
              disabled={isLoading}
            >
              Import
            </Button>
          </div>

          {/* Export Dropdown */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowExportMenu(!showExportMenu)}
              iconName="Download"
              iconPosition="left"
              iconSize={16}
              disabled={isLoading}
            >
              Export
            </Button>

            {showExportMenu && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-popover border border-border rounded-md shadow-lg z-10">
                <div className="py-1">
                  <button
                    onClick={() => handleExport('excel')}
                    className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                    disabled={isLoading}
                  >
                    <Icon name="FileSpreadsheet" size={16} className="mr-2 text-green-600" />
                    Export ke Excel
                  </button>
                  <button
                    onClick={() => handleExport('csv')}
                    className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                    disabled={isLoading}
                  >
                    <Icon name="FileText" size={16} className="mr-2 text-blue-600" />
                    Export ke CSV
                  </button>
                  <button
                    onClick={() => handleExport('pdf')}
                    className="w-full flex items-center px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                    disabled={isLoading}
                  >
                    <Icon name="FileDown" size={16} className="mr-2 text-red-600" />
                    Export ke PDF
                  </button>
                </div>
              </div>
            )}

            {/* Overlay to close dropdown */}
            {showExportMenu && (
              <div 
                className="fixed inset-0"
                onClick={() => setShowExportMenu(false)}
              />
            )}
          </div>

          {/* Add Employee Button */}
          <Button
            onClick={onAddEmployee}
            iconName="UserPlus"
            iconPosition="left"
            iconSize={16}
            disabled={isLoading}
          >
            Tambah Karyawan
          </Button>
        </div>
      </div>

      {/* Quick Actions Row */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={16} />
            <span>Total: {totalEmployees}</span>
          </div>
          {filteredCount !== totalEmployees && (
            <div className="flex items-center space-x-1">
              <Icon name="Filter" size={16} />
              <span>Filtered: {filteredCount}</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="RefreshCw"
            iconPosition="left"
            iconSize={14}
            onClick={() => window.location?.reload()}
          >
            Refresh
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeToolbar;
