import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import DeviceTable from './components/DeviceTable';
import DeviceCard from './components/DeviceCard';
import DeviceModal from './components/DeviceModal';
import BulkActionsBar from './components/BulkActionsBar';
import DeviceFilters from './components/DeviceFilters';
import DeleteConfirmationModal from './components/DeleteConfirmationModal';

const DeviceManagement = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [devices, setDevices] = useState([]);
  const [filteredDevices, setFilteredDevices] = useState([]);
  const [selectedDevices, setSelectedDevices] = useState([]);
  const [isDeviceModalOpen, setIsDeviceModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentDevice, setCurrentDevice] = useState(null);
  const [modalMode, setModalMode] = useState('add');
  const [isLoading, setIsLoading] = useState(false);
  const [sortConfig, setSortConfig] = useState({ column: 'name', direction: 'asc' });
  const [filters, setFilters] = useState({
    search: ''
  });
  const [deleteMode, setDeleteMode] = useState('single');

  // Mock device data
  const mockDevices = [
    {
      id: 1,
      name: "Main Entrance Scanner",
      model: "ZKTeco K40",
      ipAddress: "192.168.1.101",
      location: "Main Building - Ground Floor",
      status: "online",
      pendingLogs: 0,
      lastSync: new Date(Date.now() - 300000),
      description: "Primary entrance attendance device"
    },
    {
      id: 2,
      name: "Staff Room Terminal",
      model: "ZKTeco K50",
      ipAddress: "192.168.1.102",
      location: "Main Building - First Floor",
      status: "online",
      pendingLogs: 5,
      lastSync: new Date(Date.now() - 900000),
      description: "Staff room check-in terminal"
    },
    {
      id: 3,
      name: "Library Access Point",
      model: "Hikvision DS-K1T341A",
      ipAddress: "192.168.1.103",
      location: "Library Building",
      status: "offline",
      pendingLogs: 23,
      lastSync: new Date(Date.now() - 7200000),
      description: "Library entrance access control"
    },
    {
      id: 4,
      name: "Cafeteria Terminal",
      model: "Suprema BioEntry W2",
      ipAddress: "192.168.1.104",
      location: "Cafeteria",
      status: "online",
      pendingLogs: 2,
      lastSync: new Date(Date.now() - 600000),
      description: "Cafeteria staff attendance"
    },
    {
      id: 5,
      name: "Gymnasium Scanner",
      model: "eSSL X990",
      ipAddress: "192.168.1.105",
      location: "Gymnasium",
      status: "maintenance",
      pendingLogs: 0,
      lastSync: new Date(Date.now() - 86400000),
      description: "Sports facility access control"
    },
    {
      id: 6,
      name: "Secondary Building Terminal",
      model: "Anviz FaceDeep 5",
      ipAddress: "192.168.1.106",
      location: "Secondary Building - Ground Floor",
      status: "online",
      pendingLogs: 1,
      lastSync: new Date(Date.now() - 180000),
      description: "Secondary building entrance"
    }
  ];

  // Initialize devices and handle responsive design
  useEffect(() => {
    setDevices(mockDevices);
    setFilteredDevices(mockDevices);

    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Filter devices based on search only
  useEffect(() => {
    let filtered = devices;

    if (filters?.search) {
      filtered = filtered?.filter(device =>
        device?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        device?.ipAddress?.includes(filters?.search) ||
        device?.location?.toLowerCase()?.includes(filters?.search?.toLowerCase())
      );
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      let aValue = a?.[sortConfig?.column];
      let bValue = b?.[sortConfig?.column];

      if (sortConfig?.column === 'lastSync') {
        aValue = aValue ? new Date(aValue)?.getTime() : 0;
        bValue = bValue ? new Date(bValue)?.getTime() : 0;
      } else if (typeof aValue === 'string') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      if (aValue < bValue) {
        return sortConfig?.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig?.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    setFilteredDevices(filtered);
  }, [devices, filters, sortConfig]);

  const handleSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleSort = (column) => {
    setSortConfig(prev => ({
      column,
      direction: prev?.column === column && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      search: ''
    });
  };

  const handleAddDevice = () => {
    setCurrentDevice(null);
    setModalMode('add');
    setIsDeviceModalOpen(true);
  };

  const handleEditDevice = (device) => {
    setCurrentDevice(device);
    setModalMode('edit');
    setIsDeviceModalOpen(true);
  };

  const handleDeleteDevice = (device) => {
    setCurrentDevice(device);
    setDeleteMode('single');
    setIsDeleteModalOpen(true);
  };

  const handleBulkDelete = () => {
    setDeleteMode('bulk');
    setIsDeleteModalOpen(true);
  };

  const handleSaveDevice = async (deviceData) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (modalMode === 'edit') {
        setDevices(prev => prev?.map(device => 
          device?.id === deviceData?.id ? deviceData : device
        ));
      } else {
        setDevices(prev => [...prev, deviceData]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (deleteMode === 'bulk') {
        setDevices(prev => prev?.filter(device => !selectedDevices?.includes(device?.id)));
        setSelectedDevices([]);
      } else {
        setDevices(prev => prev?.filter(device => device?.id !== currentDevice?.id));
      }
      
      setIsDeleteModalOpen(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSyncDevice = async (device) => {
    setIsLoading(true);
    
    try {
      // Simulate sync operation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setDevices(prev => prev?.map(d => 
        d?.id === device?.id 
          ? { ...d, lastSync: new Date(), pendingLogs: 0 }
          : d
      ));
    } finally {
      setIsLoading(false);
    }
  };

  const handleBulkSync = async () => {
    setIsLoading(true);
    
    try {
      // Simulate bulk sync operation
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      setDevices(prev => prev?.map(device => 
        selectedDevices?.includes(device?.id) && device?.status === 'online'
          ? { ...device, lastSync: new Date(), pendingLogs: 0 }
          : device
      ));
      
      setSelectedDevices([]);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusCounts = () => {
    return {
      total: devices?.length,
      online: devices?.filter(d => d?.status === 'online')?.length,
      offline: devices?.filter(d => d?.status === 'offline')?.length
    };
  };

  const statusCounts = getStatusCounts();

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isCollapsed={isSidebarCollapsed}
        onToggle={handleSidebarToggle}
      />
      <main className={`transition-all duration-200 ${
        isMobile ? 'lg:pl-0' : isSidebarCollapsed ? 'lg:pl-16' : 'lg:pl-60'
      }`}>
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Device Management</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Monitor and manage attendance devices across your school
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                iconName="RefreshCw"
                iconPosition="left"
                iconSize={16}
                onClick={() => window.location?.reload()}
              >
                Refresh
              </Button>
              <Button
                onClick={handleAddDevice}
                iconName="Plus"
                iconPosition="left"
                iconSize={16}
              >
                Add Device
              </Button>
            </div>
          </div>

          {/* Status Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Monitor" size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Devices</p>
                  <p className="text-2xl font-bold text-foreground">{statusCounts?.total}</p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                  <Icon name="CheckCircle" size={20} className="text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Online</p>
                  <p className="text-2xl font-bold text-success">{statusCounts?.online}</p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
                  <Icon name="XCircle" size={20} className="text-destructive" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Offline</p>
                  <p className="text-2xl font-bold text-destructive">{statusCounts?.offline}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <DeviceFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />

          {/* Bulk Actions */}
          <BulkActionsBar
            selectedCount={selectedDevices?.length}
            onBulkSync={handleBulkSync}
            onBulkDelete={handleBulkDelete}
            onClearSelection={() => setSelectedDevices([])}
            isLoading={isLoading}
          />

          {/* Device List */}
          {isMobile ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredDevices?.map(device => (
                <DeviceCard
                  key={device?.id}
                  device={device}
                  onEdit={handleEditDevice}
                  onDelete={handleDeleteDevice}
                  onSync={handleSyncDevice}
                />
              ))}
            </div>
          ) : (
            <DeviceTable
              devices={filteredDevices}
              selectedDevices={selectedDevices}
              onSelectionChange={setSelectedDevices}
              onEdit={handleEditDevice}
              onDelete={handleDeleteDevice}
              onSync={handleSyncDevice}
              onSort={handleSort}
              sortConfig={sortConfig}
            />
          )}

          {filteredDevices?.length === 0 && (
            <div className="text-center py-12">
              <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No devices found</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Try adjusting your search criteria or add a new device.
              </p>
              <Button
                onClick={handleAddDevice}
                iconName="Plus"
                iconPosition="left"
                iconSize={16}
              >
                Add First Device
              </Button>
            </div>
          )}
        </div>
      </main>
      {/* Modals */}
      <DeviceModal
        isOpen={isDeviceModalOpen}
        onClose={() => setIsDeviceModalOpen(false)}
        device={currentDevice}
        onSave={handleSaveDevice}
        mode={modalMode}
      />
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        device={currentDevice}
        isLoading={isLoading}
        isBulk={deleteMode === 'bulk'}
        count={selectedDevices?.length}
      />
    </div>
  );
};

export default DeviceManagement;