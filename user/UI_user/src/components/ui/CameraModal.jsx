import React, { useState, useRef, useEffect } from 'react';
import Button from './Button';
import Icon from '../AppIcon';

const CameraModal = ({ 
  isOpen = false, 
  onClose, 
  onCapture, 
  locationStatus = 'unknown',
  className = '' 
}) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [stream, setStream] = useState(null);
  const [error, setError] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const isLocationValid = locationStatus === 'valid';

  useEffect(() => {
    if (isOpen && isLocationValid) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isOpen, isLocationValid]);

  const startCamera = async () => {
    try {
      setError(null);
      const mediaStream = await navigator.mediaDevices?.getUserMedia({
        video: { 
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      
      setStream(mediaStream);
      if (videoRef?.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError('Unable to access camera. Please check permissions.');
      console.error('Camera access error:', err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream?.getTracks()?.forEach(track => track?.stop());
      setStream(null);
    }
  };

  const capturePhoto = async () => {
    if (!videoRef?.current || !canvasRef?.current || !isLocationValid) return;

    setIsCapturing(true);
    
    try {
      const video = videoRef?.current;
      const canvas = canvasRef?.current;
      const context = canvas?.getContext('2d');

      canvas.width = video?.videoWidth;
      canvas.height = video?.videoHeight;
      
      context?.drawImage(video, 0, 0);
      
      const imageData = canvas?.toDataURL('image/jpeg', 0.8);
      
      if (onCapture) {
        await onCapture(imageData);
      }
      
      // Success feedback with spring animation
      const captureButton = document.querySelector('[data-capture-button]');
      if (captureButton) {
        captureButton.style.transform = 'scale(1.1)';
        captureButton.style.transition = 'transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1)';
        setTimeout(() => {
          captureButton.style.transform = 'scale(1)';
        }, 300);
      }
      
    } catch (err) {
      setError('Failed to capture photo. Please try again.');
      console.error('Capture error:', err);
    } finally {
      setIsCapturing(false);
    }
  };

  const handleClose = () => {
    stopCamera();
    setError(null);
    if (onClose) onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 bg-black/90 z-200 flex flex-col ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-black/50 backdrop-blur-sm">
        <div className="flex items-center space-x-3">
          <Icon name="Camera" size={24} className="text-white" />
          <h2 className="text-lg font-semibold text-white">Take Attendance Photo</h2>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleClose}
          className="text-white hover:bg-white/10"
        >
          <Icon name="X" size={24} />
        </Button>
      </div>

      {/* Location Status */}
      <div className="px-4 py-2 bg-black/30 backdrop-blur-sm">
        <div className={`flex items-center space-x-2 text-sm ${
          isLocationValid ? 'text-success' : 'text-warning'
        }`}>
          <Icon 
            name={isLocationValid ? 'MapPin' : 'MapPinOff'} 
            size={16} 
          />
          <span>
            {isLocationValid 
              ? 'Location verified - Ready to capture' 
              : 'Location verification required'
            }
          </span>
        </div>
      </div>

      {/* Camera View */}
      <div className="flex-1 relative overflow-hidden">
        {error ? (
          <div className="flex flex-col items-center justify-center h-full text-white p-8">
            <Icon name="AlertCircle" size={48} className="text-error mb-4" />
            <p className="text-center text-lg mb-4">{error}</p>
            <Button
              variant="outline"
              onClick={startCamera}
              className="text-white border-white hover:bg-white/10"
            >
              Try Again
            </Button>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            <canvas
              ref={canvasRef}
              className="hidden"
            />
            
            {/* Camera overlay guide */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-64 h-64 border-2 border-white/50 rounded-full flex items-center justify-center">
                <div className="w-56 h-56 border border-white/30 rounded-full"></div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Controls */}
      <div className="p-6 bg-black/50 backdrop-blur-sm">
        <div className="flex items-center justify-center space-x-8">
          <Button
            variant="ghost"
            size="lg"
            onClick={handleClose}
            className="text-white hover:bg-white/10"
          >
            <Icon name="ArrowLeft" size={24} className="mr-2" />
            Cancel
          </Button>
          
          <Button
            data-capture-button
            variant="default"
            size="lg"
            onClick={capturePhoto}
            disabled={!isLocationValid || isCapturing || error}
            loading={isCapturing}
            className={`bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full ${
              !isLocationValid ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isCapturing ? (
              <>
                <Icon name="Loader2" size={24} className="mr-2 animate-spin" />
                Capturing...
              </>
            ) : (
              <>
                <Icon name="Camera" size={24} className="mr-2" />
                Capture
              </>
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="lg"
            onClick={startCamera}
            disabled={!isLocationValid}
            className="text-white hover:bg-white/10"
          >
            <Icon name="RotateCcw" size={24} className="mr-2" />
            Retry
          </Button>
        </div>
        
        {!isLocationValid && (
          <p className="text-center text-warning text-sm mt-4">
            Please ensure you are within the school premises to take attendance photos
          </p>
        )}
      </div>
    </div>
  );
};

export default CameraModal;