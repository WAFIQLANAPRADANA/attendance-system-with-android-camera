import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LogoutSection = ({ onLogout, className = '' }) => {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogoutClick = () => {
    setShowConfirmDialog(true);
  };

  const handleConfirmLogout = async () => {
    setIsLoggingOut(true);
    try {
      // Simulate logout process
      await new Promise(resolve => setTimeout(resolve, 1500));
      if (onLogout) onLogout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoggingOut(false);
      setShowConfirmDialog(false);
    }
  };

  const handleCancelLogout = () => {
    setShowConfirmDialog(false);
  };

  return (
    <>
      <div className={`bg-card rounded-lg border border-border ${className}`}>
        <div className="p-6">
          <div className="space-y-4">
            {/* App Version */}
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div className="flex items-center space-x-3">
                <Icon name="Info" size={20} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Versi Aplikasi</span>
              </div>
              <span className="text-sm text-muted-foreground">v2.1.0</span>
            </div>

            {/* Support */}
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div className="flex items-center space-x-3">
                <Icon name="HelpCircle" size={20} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Bantuan & Dukungan</span>
              </div>
              <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
            </div>

            {/* Privacy Policy */}
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div className="flex items-center space-x-3">
                <Icon name="FileText" size={20} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Kebijakan Privasi</span>
              </div>
              <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
            </div>

            {/* Logout Button */}
            <div className="pt-4">
              <Button
                variant="destructive"
                fullWidth
                onClick={handleLogoutClick}
                iconName="LogOut"
                iconPosition="left"
                className="justify-center"
              >
                Keluar dari Akun
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-200 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg border border-border max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-error/10 rounded-full flex items-center justify-center">
                  <Icon name="LogOut" size={24} className="text-error" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Konfirmasi Keluar</h3>
                  <p className="text-sm text-muted-foreground">Apakah Anda yakin ingin keluar?</p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-sm text-muted-foreground">
                  Anda akan keluar dari akun dan perlu login kembali untuk mengakses aplikasi.
                </p>
              </div>

              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  fullWidth
                  onClick={handleCancelLogout}
                  disabled={isLoggingOut}
                >
                  Batal
                </Button>
                <Button
                  variant="destructive"
                  fullWidth
                  onClick={handleConfirmLogout}
                  loading={isLoggingOut}
                  iconName="LogOut"
                  iconPosition="left"
                >
                  {isLoggingOut ? 'Keluar...' : 'Ya, Keluar'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LogoutSection;