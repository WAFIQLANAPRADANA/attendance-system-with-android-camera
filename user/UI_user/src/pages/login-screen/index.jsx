import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import LoginForm from './components/LoginForm';
import SchoolBranding from './components/SchoolBranding';
import BackgroundPattern from './components/BackgroundPattern';
import SecurityBadge from './components/SecurityBadge';

const LoginScreen = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Mock credentials for demo
  const MOCK_CREDENTIALS = {
    pin: '123456',
    password: 'password123'
  };

  useEffect(() => {
    // Check if user is already logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
      navigate('/dashboard-screen', { replace: true });
    }
  }, [navigate]);

  const handleLogin = async (formData) => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Validate credentials
      if (formData?.pin === MOCK_CREDENTIALS?.pin && formData?.password === MOCK_CREDENTIALS?.password) {
        // Mock user data
        const userData = {
          pin: formData?.pin,
          fullName: 'Ahmad Wijaya',
          nickname: 'Ahmad',
          unit: 'Guru Matematika',
          position: 'Guru Senior',
          gender: 'Laki-laki',
          workStatus: 'Aktif',
          loginTime: new Date()?.toISOString(),
          rememberMe: formData?.rememberMe
        };

        // Store authentication data
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userData', JSON.stringify(userData));
        
        if (formData?.rememberMe) {
          localStorage.setItem('rememberMe', 'true');
          localStorage.setItem('savedPin', formData?.pin);
        } else {
          localStorage.removeItem('rememberMe');
          localStorage.removeItem('savedPin');
        }

        // Navigate to dashboard with smooth transition
        setTimeout(() => {
          navigate('/dashboard-screen', { replace: true });
        }, 500);

      } else {
        // Show error for invalid credentials
        if (formData?.pin !== MOCK_CREDENTIALS?.pin && formData?.password !== MOCK_CREDENTIALS?.password) {
          setError('PIN dan kata sandi tidak valid. Gunakan PIN: 123456 dan kata sandi: password123');
        } else if (formData?.pin !== MOCK_CREDENTIALS?.pin) {
          setError('PIN tidak valid. Gunakan PIN: 123456');
        } else {
          setError('Kata sandi tidak valid. Gunakan kata sandi: password123');
        }
      }
    } catch (err) {
      setError('Terjadi kesalahan sistem. Silakan coba lagi.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Masuk - SchoolAttend Pro</title>
        <meta name="description" content="Masuk ke sistem absensi karyawan sekolah SchoolAttend Pro" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>

      <div className="min-h-screen bg-background relative overflow-hidden">
        {/* Background Pattern */}
        <BackgroundPattern />

        {/* Main Content */}
        <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            {/* Login Card */}
            <div className="bg-card/95 backdrop-blur-sm border border-border rounded-2xl shadow-elevated p-6 sm:p-8">
              {/* School Branding */}
              <SchoolBranding />

              {/* Login Form */}
              <LoginForm 
                onSubmit={handleLogin}
                loading={loading}
                error={error}
              />

              {/* Security Badge */}
              <SecurityBadge />
            </div>

            {/* Additional Info */}
            <div className="mt-6 text-center">
              <p className="text-xs text-muted-foreground">
                Dengan masuk, Anda menyetujui{' '}
                <button className="text-primary hover:text-primary/80 transition-smooth">
                  Syarat & Ketentuan
                </button>
                {' '}dan{' '}
                <button className="text-primary hover:text-primary/80 transition-smooth">
                  Kebijakan Privasi
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Loading Overlay */}
        {loading && (
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="bg-card rounded-lg p-6 shadow-elevated">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span className="text-foreground font-medium">Memverifikasi kredensial...</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default LoginScreen;