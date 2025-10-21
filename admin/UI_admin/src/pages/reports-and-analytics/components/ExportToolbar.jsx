import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ExportToolbar = ({ onExport, isLoading = false }) => {
  const [exportFormat, setExportFormat] = useState('excel');

  const exportOptions = [
    {
      format: 'pdf',
      label: 'Export PDF',
      icon: 'FileText',
      color: 'text-red-600'
    },
    {
      format: 'excel',
      label: 'Export Excel',
      icon: 'FileSpreadsheet',
      color: 'text-green-600'
    },
    {
      format: 'csv',
      label: 'Export CSV',
      icon: 'Database',
      color: 'text-blue-600'
    }
  ];

  const handleExport = (format) => {
    setExportFormat(format);
    onExport(format);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <Icon name="Download" size={20} className="text-muted-foreground" />
          <h3 className="text-lg font-semibold text-foreground">
            Export Laporan
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {exportOptions?.map((option) => (
            <Button
              key={option?.format}
              variant={exportFormat === option?.format ? "default" : "outline"}
              size="sm"
              onClick={() => handleExport(option?.format)}
              loading={isLoading && exportFormat === option?.format}
              iconName={option?.icon}
              iconPosition="left"
              iconSize={16}
              className="min-w-[120px]"
            >
              {option?.label}
            </Button>
          ))}
          
          <div className="w-px h-6 bg-border mx-2" />
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handlePrint}
            iconName="Printer"
            iconPosition="left"
            iconSize={16}
          >
            Print
          </Button>
        </div>
      </div>
      <div className="mt-4 p-3 bg-muted rounded-md">
        <p className="text-sm text-muted-foreground flex items-center">
          <Icon name="Info" size={16} className="mr-2" />
          Laporan akan diunduh dengan nama: "Laporan_Kehadiran_{new Date()?.toISOString()?.split('T')?.[0]}.{exportFormat}"
        </p>
      </div>
    </div>
  );
};

export default ExportToolbar;