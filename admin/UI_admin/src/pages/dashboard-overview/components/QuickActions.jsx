import React from 'react';
import Button from '../../../components/ui/Button';
import { exportTopDashboard, exportMonthlyReport, syncDevices } from '../../../services/dashboard';

const QuickActions = () => {
  const handleDeviceSync = async () => {
    try {
      const res = await syncDevices();
      // kasih feedback biar kerasa tombolnya hidup
      alert(res?.message || 'Sync dimulai (mock)');
    } catch (e) {
      console.error(e);
      alert('Gagal memulai sync (mock).');
    }
  };

  const handleDataExport = async () => {
    try {
      await exportTopDashboard(); // download CSV (mock)
    } catch (e) {
      console.error(e);
      alert('Export gagal (mock).');
    }
  };

  const handleMonthlyReport = async () => {
    try {
      await exportMonthlyReport(); // bulan berjalan (mock)
    } catch (e) {
      console.error(e);
      alert('Monthly report gagal (mock).');
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <Button
        variant="outline"
        onClick={handleDeviceSync}
        iconName="RefreshCw"
        iconPosition="left"
        iconSize={16}
        className="w-full sm:w-auto"
      >
        Sync Devices
      </Button>

      <Button
        variant="outline"
        onClick={handleDataExport}
        iconName="Download"
        iconPosition="left"
        iconSize={16}
        className="w-full sm:w-auto"
      >
        Export Data
      </Button>

      <Button
        variant="default"
        onClick={handleMonthlyReport}
        iconName="FileText"
        iconPosition="left"
        iconSize={16}
        className="w-full sm:w-auto"
      >
        Monthly Report
      </Button>
    </div>
  );
};

export default QuickActions;
