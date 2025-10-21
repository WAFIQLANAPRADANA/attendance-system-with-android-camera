import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const DeviceModal = ({ isOpen, onClose, device, onSave, mode = 'add' }) => {
  const [formData, setFormData] = useState({
    name: '',
    model: '',
    ipAddress: '',
    location: '',
    status: 'offline'
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState(null);

  const deviceModels = [
    { value: 'ZKTeco K40', label: 'ZKTeco K40' },
    { value: 'ZKTeco K50', label: 'ZKTeco K50' },
    { value: 'Hikvision DS-K1T341A', label: 'Hikvision DS-K1T341A' },
    { value: 'Suprema BioEntry W2', label: 'Suprema BioEntry W2' },
    { value: 'eSSL X990', label: 'eSSL X990' },
    { value: 'Anviz FaceDeep 5', label: 'Anviz FaceDeep 5' }
  ];

  const statusOptions = [
    { value: 'online', label: 'Online' },
    { value: 'offline', label: 'Offline' }
  ];

  // Location dropdown options
  const locationOptions = [
    { value: 'QBS', label: 'QBS' },
    { value: 'PAUD', label: 'PAUD' },
    { value: 'TK', label: 'TK' },
    { value: 'SDIH 1', label: 'SDIH 1' },
    { value: 'SDIH 2', label: 'SDIH 2' },
    { value: 'SMP', label: 'SMP' },
    { value: 'SMA', label: 'SMA' }
  ];

  useEffect(() => {
    if (device && mode === 'edit') {
      setFormData({
        name: device?.name || '',
        model: device?.model || '',
        ipAddress: device?.ipAddress || '',
        location: device?.location || '',
        status: device?.status || 'offline'
      });
    } else {
      setFormData({
        name: '',
        model: '',
        ipAddress: '',
        location: '',
        status: 'offline'
      });
    }
    setErrors({});
    setConnectionStatus(null);
  }, [device, mode, isOpen]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Device name is required';
    }

    if (!formData?.model) {
      newErrors.model = 'Device model is required';
    }

    if (!formData?.ipAddress?.trim()) {
      newErrors.ipAddress = 'IP address is required';
    } else {
      const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
      if (!ipRegex?.test(formData?.ipAddress)) {
        newErrors.ipAddress = 'Please enter a valid IP address';
      }
    }

    if (!formData?.location) {
      newErrors.location = 'Location is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const testConnection = async () => {
    if (!formData?.ipAddress?.trim()) {
      setErrors(prev => ({ ...prev, ipAddress: 'IP address is required for connection test' }));
      return;
    }

    setIsTestingConnection(true);
    setConnectionStatus(null);

    try {
      // Simulate connection test
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock connection result (70% success rate)
      const isSuccess = Math.random() > 0.3;
      
      if (isSuccess) {
        setConnectionStatus({
          success: true,
          message: 'Connection successful! Device is reachable.'
        });
      } else {
        setConnectionStatus({
          success: false,
          message: 'Connection failed. Please check IP address and network connectivity.'
        });
      }
    } catch (error) {
      setConnectionStatus({
        success: false,
        message: 'Connection test failed. Please try again.'
      });
    } finally {
      setIsTestingConnection(false);
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const deviceData = {
        ...formData,
        id: device?.id || Date.now(),
        lastSync: mode === 'edit' ? device?.lastSync : null,
        pendingLogs: mode === 'edit' ? device?.pendingLogs : 0
      };

      await onSave(deviceData);
      onClose();
    } catch (error) {
      console.error('Error saving device:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-1200 p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Monitor" size={20} className="text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                {mode === 'edit' ? 'Edit Device' : 'Add New Device'}
              </h2>
              <p className="text-sm text-muted-foreground">
                {mode === 'edit' ? 'Update device information' : 'Configure a new attendance device'}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
            iconSize={20}
          />
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-foreground">Basic Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Device Name"
                  type="text"
                  placeholder="e.g., Main Entrance Scanner"
                  value={formData?.name}
                  onChange={(e) => handleInputChange('name', e?.target?.value)}
                  error={errors?.name}
                  required
                />

                <Select
                  label="Device Model"
                  placeholder="Select device model"
                  options={deviceModels}
                  value={formData?.model}
                  onChange={(value) => handleInputChange('model', value)}
                  error={errors?.model}
                  required
                />
              </div>

              <Select
                label="Location"
                placeholder="Select location"
                options={locationOptions}
                value={formData?.location}
                onChange={(value) => handleInputChange('location', value)}
                error={errors?.location}
                required
              />
            </div>

            {/* Network Configuration */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-foreground">Network Configuration</h3>
              
              <div className="space-y-4">
                <div className="flex space-x-2">
                  <div className="flex-1">
                    <Input
                      label="IP Address"
                      type="text"
                      placeholder="192.168.1.100"
                      value={formData?.ipAddress}
                      onChange={(e) => handleInputChange('ipAddress', e?.target?.value)}
                      error={errors?.ipAddress}
                      required
                    />
                  </div>
                  <div className="flex items-end">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={testConnection}
                      loading={isTestingConnection}
                      iconName="Wifi"
                      iconPosition="left"
                      iconSize={16}
                      className="mb-1"
                    >
                      Test Connection
                    </Button>
                  </div>
                </div>

                {connectionStatus && (
                  <div className={`flex items-center space-x-2 p-3 rounded-lg ${
                    connectionStatus?.success 
                      ? 'bg-success/10 text-success border border-success/20' :'bg-destructive/10 text-destructive border border-destructive/20'
                  }`}>
                    <Icon 
                      name={connectionStatus?.success ? "CheckCircle" : "XCircle"} 
                      size={16} 
                    />
                    <span className="text-sm">{connectionStatus?.message}</span>
                  </div>
                )}

                <Select
                  label="Status"
                  placeholder="Select device status"
                  options={statusOptions}
                  value={formData?.status}
                  onChange={(value) => handleInputChange('status', value)}
                  required
                />
              </div>
            </div>
          </form>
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
            onClick={handleSubmit}
            loading={isLoading}
            iconName="Save"
            iconPosition="left"
            iconSize={16}
          >
            {mode === 'edit' ? 'Update Device' : 'Add Device'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeviceModal;