import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const LoginForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);

  // Mock credentials for authentication
  const mockCredentials = {
    admin: { username: 'admin@school.id', password: 'admin123' },
    hr: { username: 'hr@school.id', password: 'hr123' },
    principal: { username: 'principal@school.id', password: 'principal123' }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.username?.trim()) {
      newErrors.username = 'Username atau email harus diisi';
    } else if (!formData?.username?.includes('@') && formData?.username?.length < 3) {
      newErrors.username = 'Format username atau email tidak valid';
    }
    
    if (!formData?.password) {
      newErrors.password = 'Password harus diisi';
    } else if (formData?.password?.length < 6) {
      newErrors.password = 'Password minimal 6 karakter';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (loginAttempts >= 3) {
      setErrors({ general: 'Akun terkunci karena terlalu banyak percobaan login. Silakan coba lagi dalam 15 menit.' });
      return;
    }

    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});

    // Simulate API call delay
    setTimeout(() => {
      const isValidCredential = Object.values(mockCredentials)?.some(
        cred => cred?.username === formData?.username && cred?.password === formData?.password
      );

      if (isValidCredential) {
        // Store authentication state
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userEmail', formData?.username);
        if (formData?.rememberMe) {
          localStorage.setItem('rememberMe', 'true');
        }
        
        // Redirect to dashboard
        navigate('/dashboard-overview');
      } else {
        setLoginAttempts(prev => prev + 1);
        setErrors({ 
          general: `Username atau password salah. Sisa percobaan: ${2 - loginAttempts}` 
        });
      }
      
      setIsLoading(false);
    }, 1500);
  };

  const handleForgotPassword = () => {
    alert('Fitur reset password akan segera tersedia. Hubungi administrator sistem untuk bantuan.');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* General Error Message */}
      {errors?.general && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center">
            <Icon name="AlertCircle" size={20} className="text-red-500 mr-2" />
            <span className="text-sm text-red-700">{errors?.general}</span>
          </div>
        </div>
      )}
      {/* Username/Email Field */}
      <Input
        label="Username atau Email"
        type="email"
        name="username"
        placeholder="Masukkan username atau email"
        value={formData?.username}
        onChange={handleInputChange}
        error={errors?.username}
        required
        disabled={isLoading}
        className="w-full"
      />
      {/* Password Field */}
      <div className="relative">
        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          name="password"
          placeholder="Masukkan password"
          value={formData?.password}
          onChange={handleInputChange}
          error={errors?.password}
          required
          disabled={isLoading}
          className="w-full pr-12"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-9 text-gray-500 hover:text-gray-700 transition-colors"
          disabled={isLoading}
        >
          <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={20} />
        </button>
      </div>
      {/* Remember Me Checkbox */}
      <div className="flex items-center justify-between">
        <Checkbox
          label="Ingat saya"
          name="rememberMe"
          checked={formData?.rememberMe}
          onChange={handleInputChange}
          disabled={isLoading}
        />
        
        <button
          type="button"
          onClick={handleForgotPassword}
          className="text-sm text-primary hover:text-primary/80 transition-colors"
          disabled={isLoading}
        >
          Lupa Password?
        </button>
      </div>
      {/* Submit Button */}
      <Button
        type="submit"
        variant="default"
        size="lg"
        loading={isLoading}
        disabled={loginAttempts >= 3}
        className="w-full"
      >
        {isLoading ? 'Memproses...' : 'Masuk'}
      </Button>
      {/* Mock Credentials Helper */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="text-sm font-medium text-blue-800 mb-2">Demo Credentials:</h4>
        <div className="text-xs text-blue-700 space-y-1">
          <div>Admin: admin@school.id / admin123</div>
          <div>HR: hr@school.id / hr123</div>
          <div>Principal: principal@school.id / principal123</div>
        </div>
      </div>
    </form>
  );
};

export default LoginForm;