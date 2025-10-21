import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import CameraHeader from './components/CameraHeader';
import CameraPreview from './components/CameraPreview';
import PhotoPreview from './components/PhotoPreview';
import CameraError from './components/CameraError';
import AttendanceSuccess from './components/AttendanceSuccess';

const CameraAttendanceScreen = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState('camera'); // camera, preview, success
  const [stream, setStream] = useState(null);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [locationStatus, setLocationStatus] = useState('checking');
  const [facingMode, setFacingMode] = useState('user');
  const [isCapturing, setIsCapturing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [attendanceData, setAttendanceData] = useState(null);
  const streamRef = useRef(null);

  useEffect(() => {
    initializeCamera();
    
    return () => {
      stopCamera();
    };
  }, [facingMode]);

  const initializeCamera = async () => {
    try {
      setError(null);
      
      // Stop existing stream
      if (streamRef?.current) {
        streamRef?.current?.getTracks()?.forEach(track => track?.stop());
      }

      const mediaStream = await navigator.mediaDevices?.getUserMedia({
        video: { 
          facingMode: facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });
      
      streamRef.current = mediaStream;
      setStream(mediaStream);
    } catch (err) {
      console.error('Camera initialization error:', err);
      
      let errorType = 'unknown';
      if (err?.name === 'NotAllowedError') {
        errorType = 'permission';
      } else if (err?.name === 'NotFoundError') {
        errorType = 'unavailable';
      } else if (err?.name === 'TimeoutError') {
        errorType = 'timeout';
      }
      
      setError({
        type: errorType,
        message: err?.message
      });
    }
  };

  const stopCamera = () => {
    if (streamRef?.current) {
      streamRef?.current?.getTracks()?.forEach(track => track?.stop());
      streamRef.current = null;
    }
    setStream(null);
  };

  const handleLocationChange = (status, data) => {
    setLocationStatus(status);
  };

  const handleToggleCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  const handlePhotoCapture = async (photoData) => {
    setIsCapturing(true);
    
    try {
      // Simulate capture processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCapturedPhoto(photoData);
      setCurrentStep('preview');
      
      // Stop camera stream to free resources
      stopCamera();
    } catch (err) {
      console.error('Photo capture error:', err);
      setError({
        type: 'capture',
        message: 'Gagal mengambil foto. Silakan coba lagi.'
      });
    } finally {
      setIsCapturing(false);
    }
  };

  const handlePhotoConfirm = async (data) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const attendanceRecord = {
        id: Date.now(),
        employeeId: 'EMP001',
        employeeName: 'Ahmad Wijaya',
        photo: data?.photoData,
        timestamp: data?.timestamp,
        location: data?.location,
        type: new Date()?.getHours() < 12 ? 'check-in' : 'check-out',
        status: 'verified'
      };
      
      setAttendanceData(attendanceRecord);
      setCurrentStep('success');
    } catch (err) {
      console.error('Attendance submission error:', err);
      setError({
        type: 'network',
        message: 'Gagal mengirim data absensi. Periksa koneksi internet Anda.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePhotoRetake = () => {
    setCapturedPhoto(null);
    setCurrentStep('camera');
    initializeCamera();
  };

  const handleClose = () => {
    stopCamera();
    navigate('/dashboard-screen');
  };

  const handleRetry = () => {
    setError(null);
    if (currentStep === 'camera') {
      initializeCamera();
    } else {
      setCurrentStep('camera');
      initializeCamera();
    }
  };

  // Error state
  if (error) {
    return (
      <CameraError
        error={error}
        onRetry={handleRetry}
        onClose={handleClose}
      />
    );
  }

  // Success state
  if (currentStep === 'success') {
    return (
      <AttendanceSuccess
        attendanceData={attendanceData}
        onClose={handleClose}
      />
    );
  }

  // Photo preview state
  if (currentStep === 'preview' && capturedPhoto) {
    return (
      <PhotoPreview
        photoData={capturedPhoto}
        onConfirm={handlePhotoConfirm}
        onRetake={handlePhotoRetake}
        isSubmitting={isSubmitting}
      />
    );
  }

  // Main camera interface
  return (
    <div className="fixed inset-0 bg-black z-100 flex flex-col">
      {/* Camera Header */}
      <CameraHeader
        onClose={handleClose}
        locationStatus={locationStatus}
        onLocationChange={handleLocationChange}
      />

      {/* Camera Preview */}
      <CameraPreview
        stream={stream}
        onCapture={handlePhotoCapture}
        isCapturing={isCapturing}
        facingMode={facingMode}
        onToggleCamera={handleToggleCamera}
        locationStatus={locationStatus}
      />

      {/* Minimized bottom navigation */}
      <div className="absolute bottom-0 left-0 right-0 transform translate-y-full hover:translate-y-0 transition-transform duration-300">
        <div className="bg-black/80 backdrop-blur-sm border-t border-white/10">
          <div className="px-4 py-1">
            <div className="flex items-center justify-center">
              <div className="w-12 h-1 bg-white/30 rounded-full mb-2"></div>
            </div>
            <BottomTabNavigation className="bg-transparent border-none" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CameraAttendanceScreen;