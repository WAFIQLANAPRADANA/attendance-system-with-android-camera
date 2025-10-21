import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadge = ({ className = '' }) => {
  const currentYear = new Date()?.getFullYear();
  
  const securityFeatures = [
    {
      icon: 'Shield',
      text: 'Enkripsi End-to-End'
    },
    {
      icon: 'MapPin',
      text: 'Geofencing Aktif'
    },
    {
      icon: 'Camera',
      text: 'Verifikasi Foto'
    },
    {
      icon: 'Clock',
      text: 'Real-time Tracking'
    }
  ];

  return (
    <div className={`mt-8 ${className}`}>
      {/* Security Features Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {securityFeatures?.map((feature, index) => (
          <div 
            key={index}
            className="flex items-center space-x-2 p-2 bg-muted/30 rounded-lg border border-border/50"
          >
            <div className="flex items-center justify-center w-6 h-6 bg-primary/10 rounded-md">
              <Icon name={feature?.icon} size={12} className="text-primary" />
            </div>
            <span className="text-xs text-muted-foreground font-medium">
              {feature?.text}
            </span>
          </div>
        ))}
      </div>
      {/* Certification Badges */}
      <div className="flex items-center justify-center space-x-4 mb-4">
        <div className="flex items-center space-x-1 px-2 py-1 bg-success/10 rounded-full border border-success/20">
          <Icon name="CheckCircle" size={12} className="text-success" />
          <span className="text-xs text-success font-medium">ISO 27001</span>
        </div>
        
        <div className="flex items-center space-x-1 px-2 py-1 bg-primary/10 rounded-full border border-primary/20">
          <Icon name="Award" size={12} className="text-primary" />
          <span className="text-xs text-primary font-medium">Kemendikbud</span>
        </div>
      </div>
      {/* Footer Info */}
      <div className="text-center space-y-1">
        <p className="text-xs text-muted-foreground">
          Dilindungi oleh teknologi keamanan tingkat enterprise
        </p>
        <p className="text-xs text-muted-foreground">
          © {currentYear} SchoolAttend Pro. Hak cipta dilindungi.
        </p>
      </div>
      {/* Trust Indicators */}
      <div className="flex items-center justify-center space-x-3 mt-4 pt-4 border-t border-border/50">
        <div className="flex items-center space-x-1">
          <Icon name="Users" size={12} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground">500+ Sekolah</span>
        </div>
        <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
        <div className="flex items-center space-x-1">
          <Icon name="Star" size={12} className="text-warning" />
          <span className="text-xs text-muted-foreground">4.9/5 Rating</span>
        </div>
        <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
        <div className="flex items-center space-x-1">
          <Icon name="Clock" size={12} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground">24/7 Support</span>
        </div>
      </div>
    </div>
  );
};

export default SecurityBadge;