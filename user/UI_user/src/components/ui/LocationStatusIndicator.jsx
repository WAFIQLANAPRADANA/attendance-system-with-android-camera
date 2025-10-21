import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const LocationStatusIndicator = ({ 
  onLocationChange,
  schoolCoordinates = { lat: -6.2088, lng: 106.8456 }, // Default Jakarta coordinates
  radiusMeters = 10,
  className = '' 
}) => {
  const [locationStatus, setLocationStatus] = useState('checking');
  const [currentLocation, setCurrentLocation] = useState(null);
  const [error, setError] = useState(null);

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371e3; // Earth's radius in meters
    const φ1 = lat1 * Math.PI/180;
    const φ2 = lat2 * Math.PI/180;
    const Δφ = (lat2-lat1) * Math.PI/180;
    const Δλ = (lon2-lon1) * Math.PI/180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c; // Distance in meters
  };

  const checkLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      setLocationStatus('unavailable');
      if (onLocationChange) onLocationChange('unavailable');
      return;
    }

    setLocationStatus('checking');
    setError(null);

    navigator.geolocation?.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position?.coords;
        setCurrentLocation({ lat: latitude, lng: longitude });

        const distance = calculateDistance(
          latitude,
          longitude,
          schoolCoordinates?.lat,
          schoolCoordinates?.lng
        );

        const isValid = distance <= radiusMeters;
        let status = isValid ? 'valid' : 'invalid';
        
        setLocationStatus(status);
        if (onLocationChange) {
          onLocationChange(status, {
            distance: Math.round(distance),
            coordinates: { lat: latitude, lng: longitude }
          });
        }
      },
      (error) => {
        let errorMessage = 'Location access denied';
        let status = 'denied';
        
        switch (error?.code) {
          case error?.PERMISSION_DENIED:
            errorMessage = 'Location access denied';
            status = 'denied';
            break;
          case error?.POSITION_UNAVAILABLE:
            errorMessage = 'Location unavailable';
            status = 'unavailable';
            break;
          case error?.TIMEOUT:
            errorMessage = 'Location request timeout';
            status = 'timeout';
            break;
          default:
            errorMessage = 'Unknown location error';
            status = 'error';
            break;
        }
        
        setError(errorMessage);
        setLocationStatus(status);
        if (onLocationChange) onLocationChange(status);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  };

  useEffect(() => {
    checkLocation();
    
    // Set up periodic location checking every 30 seconds
    const interval = setInterval(checkLocation, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const getStatusConfig = () => {
    switch (locationStatus) {
      case 'checking':
        return {
          icon: 'Loader2',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          text: 'Checking location...',
          animate: 'animate-spin'
        };
      case 'valid':
        return {
          icon: 'MapPin',
          color: 'text-success',
          bgColor: 'bg-success/10',
          text: 'Location verified',
          animate: ''
        };
      case 'invalid':
        return {
          icon: 'MapPinOff',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          text: 'Outside school area',
          animate: ''
        };
      case 'denied':
        return {
          icon: 'ShieldX',
          color: 'text-error',
          bgColor: 'bg-error/10',
          text: 'Location access denied',
          animate: ''
        };
      case 'unavailable':
        return {
          icon: 'WifiOff',
          color: 'text-error',
          bgColor: 'bg-error/10',
          text: 'Location unavailable',
          animate: ''
        };
      default:
        return {
          icon: 'AlertCircle',
          color: 'text-error',
          bgColor: 'bg-error/10',
          text: 'Location error',
          animate: ''
        };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <div className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium transition-smooth ${statusConfig?.bgColor} ${className}`}>
      <Icon 
        name={statusConfig?.icon} 
        size={16} 
        className={`${statusConfig?.color} ${statusConfig?.animate}`}
      />
      <span className={statusConfig?.color}>
        {statusConfig?.text}
      </span>
      {locationStatus === 'invalid' && currentLocation && (
        <button
          onClick={checkLocation}
          className="ml-1 p-0.5 rounded hover:bg-black/5 transition-smooth"
          title="Refresh location"
        >
          <Icon name="RefreshCw" size={12} className={statusConfig?.color} />
        </button>
      )}
    </div>
  );
};

export default LocationStatusIndicator;