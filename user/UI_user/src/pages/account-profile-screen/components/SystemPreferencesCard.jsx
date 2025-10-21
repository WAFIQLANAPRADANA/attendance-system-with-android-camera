import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const SystemPreferencesCard = ({ preferences, onPreferencesChange, className = '' }) => {
  const [localPreferences, setLocalPreferences] = useState(preferences);

  const languageOptions = [
    { value: 'id', label: 'Bahasa Indonesia' },
    { value: 'en', label: 'English' }
  ];

  const themeOptions = [
    { value: 'light', label: 'Terang' },
    { value: 'dark', label: 'Gelap' },
    { value: 'system', label: 'Sistem' }
  ];

  const handleNotificationChange = (type, checked) => {
    const updated = {
      ...localPreferences,
      notifications: {
        ...localPreferences?.notifications,
        [type]: checked
      }
    };
    setLocalPreferences(updated);
    if (onPreferencesChange) onPreferencesChange(updated);
  };

  const handleLanguageChange = (language) => {
    const updated = {
      ...localPreferences,
      language
    };
    setLocalPreferences(updated);
    if (onPreferencesChange) onPreferencesChange(updated);
  };

  const handleThemeChange = (theme) => {
    const updated = {
      ...localPreferences,
      theme
    };
    setLocalPreferences(updated);
    if (onPreferencesChange) onPreferencesChange(updated);
  };

  return (
    <div className={`bg-card rounded-lg border border-border ${className}`}>
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Settings" size={20} className="text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Preferensi Sistem</h2>
            <p className="text-sm text-muted-foreground">Pengaturan aplikasi dan notifikasi</p>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6">
        {/* Language Settings */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Icon name="Globe" size={16} className="text-muted-foreground" />
            <h3 className="text-sm font-medium text-foreground">Bahasa</h3>
          </div>
          <Select
            options={languageOptions}
            value={localPreferences?.language}
            onChange={handleLanguageChange}
            placeholder="Pilih bahasa"
          />
        </div>

        {/* Theme Settings */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Icon name="Palette" size={16} className="text-muted-foreground" />
            <h3 className="text-sm font-medium text-foreground">Tema</h3>
          </div>
          <Select
            options={themeOptions}
            value={localPreferences?.theme}
            onChange={handleThemeChange}
            placeholder="Pilih tema"
          />
        </div>

        {/* Notification Settings */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Icon name="Bell" size={16} className="text-muted-foreground" />
            <h3 className="text-sm font-medium text-foreground">Notifikasi</h3>
          </div>
          
          <div className="space-y-3 pl-6">
            <Checkbox
              label="Notifikasi Absensi"
              description="Pengingat untuk check-in dan check-out"
              checked={localPreferences?.notifications?.attendance}
              onChange={(e) => handleNotificationChange('attendance', e?.target?.checked)}
            />
            
            <Checkbox
              label="Notifikasi Jadwal"
              description="Pemberitahuan perubahan jadwal kerja"
              checked={localPreferences?.notifications?.schedule}
              onChange={(e) => handleNotificationChange('schedule', e?.target?.checked)}
            />
            
            <Checkbox
              label="Notifikasi Sistem"
              description="Update aplikasi dan pengumuman"
              checked={localPreferences?.notifications?.system}
              onChange={(e) => handleNotificationChange('system', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={16} className="text-muted-foreground" />
            <h3 className="text-sm font-medium text-foreground">Privasi</h3>
          </div>
          
          <div className="space-y-3 pl-6">
            <Checkbox
              label="Bagikan Lokasi"
              description="Izinkan aplikasi mengakses lokasi untuk absensi"
              checked={localPreferences?.privacy?.shareLocation}
              onChange={(e) => handleNotificationChange('shareLocation', e?.target?.checked)}
            />
            
            <Checkbox
              label="Simpan Foto Absensi"
              description="Simpan foto absensi di galeri perangkat"
              checked={localPreferences?.privacy?.savePhotos}
              onChange={(e) => handleNotificationChange('savePhotos', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemPreferencesCard;