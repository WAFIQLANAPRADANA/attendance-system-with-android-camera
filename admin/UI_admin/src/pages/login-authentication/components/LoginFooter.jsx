import React from 'react';

const LoginFooter = () => {
  const currentYear = new Date()?.getFullYear();

  return (
    <div className="mt-8 text-center space-y-4">
      {/* Support Information */}
      <div className="text-xs text-muted-foreground">
        <p>Butuh bantuan? Hubungi administrator sistem</p>
        <p className="mt-1">
          Email: support@schoolattend.id | Tel: (021) 1234-5678
        </p>
      </div>

      {/* Divider */}
      <div className="border-t border-border pt-4">
        {/* Copyright */}
        <p className="text-xs text-muted-foreground">
          © {currentYear} SchoolAttend Pro. All rights reserved.
        </p>
        
        {/* Version Info */}
        <p className="text-xs text-muted-foreground mt-1">
          Version 2.1.0 | Build 2025.01.11
        </p>
      </div>

      {/* Compliance Badges */}
      <div className="flex justify-center items-center space-x-4 pt-2">
        <div className="flex items-center text-xs text-muted-foreground">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
          <span>ISO 27001</span>
        </div>
        <div className="flex items-center text-xs text-muted-foreground">
          <div className="w-2 h-2 bg-blue-500 rounded-full mr-1"></div>
          <span>GDPR Compliant</span>
        </div>
        <div className="flex items-center text-xs text-muted-foreground">
          <div className="w-2 h-2 bg-orange-500 rounded-full mr-1"></div>
          <span>Kemendikbud</span>
        </div>
      </div>
    </div>
  );
};

export default LoginFooter;