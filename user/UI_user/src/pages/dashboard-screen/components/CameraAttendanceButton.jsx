import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import CameraModal from '../../../components/ui/CameraModal';
import Icon from '../../../components/AppIcon';

const CameraAttendanceButton = ({ 
  locationStatus = 'valid',
  onLocationChange,
  className = '' 
}) => {
  const [showCameraModal, setShowCameraModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  const isLocationValid = locationStatus === 'valid';

  const handleCameraCapture = async (imageData) => {
    setIsProcessing(true);
    
    try {
      // Simulate attendance processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock attendance record
      const attendanceRecord = {
        id: Date.now(),
        timestamp: new Date()?.toISOString(),
        type: 'check-in',
        location: 'verified',
        photo: imageData,
        status: 'success'
      };
      
      console.log('Attendance recorded:', attendanceRecord);
      
      // Close modal and show success
      setShowCameraModal(false);
      
      // You could show a success toast here
      alert('Kehadiran berhasil dicatat!');
      
    } catch (error) {
      console.error('Attendance recording failed:', error);
      alert('Gagal mencatat kehadiran. Silakan coba lagi.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleButtonClick = () => {
    if (!isLocationValid) {
      alert('Anda harus berada dalam area sekolah untuk mencatat kehadiran');
      return;
    }
    setShowCameraModal(true);
  };

  return (
    <>
      <div className={`fixed bottom-20 left-1/2 transform -translate-x-1/2 z-50 ${className}`}>
        <Button
          variant={isLocationValid ? "default" : "secondary"}
          size="lg"
          onClick={handleButtonClick}
          disabled={isProcessing}
          className={`w-20 h-20 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 ${
            isLocationValid 
              ? 'bg-gradient-to-br from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-blue-400/50' 
              : 'bg-gray-400 text-gray-600 cursor-not-allowed'
          }`}
        >
          <div className="flex flex-col items-center space-y-1">
            <Icon 
              name={isProcessing ? "Loader2" : "Camera"} 
              size={28} 
              className={isProcessing ? "animate-spin" : ""}
            />
            <span className="text-xs font-bold">FOTO</span>
          </div>
        </Button>
        
        {!isLocationValid && (
          <div className="absolute -top-14 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs px-4 py-2 rounded-full shadow-lg">
              <Icon name="MapPin" size={12} className="inline mr-1" />
              Di luar area sekolah
            </div>
          </div>
        )}

        {/* Floating pulse animation when active */}
        {isLocationValid && (
          <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-20"></div>
        )}
      </div>

      <CameraModal
        isOpen={showCameraModal}
        onClose={() => setShowCameraModal(false)}
        onCapture={handleCameraCapture}
        locationStatus={locationStatus}
      />
    </>
  );
};

export default CameraAttendanceButton;