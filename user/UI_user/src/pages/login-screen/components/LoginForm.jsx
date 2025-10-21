import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const LoginForm = ({ onSubmit, loading = false, error = null }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    pin: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

  const validateForm = () => {
    const errors = {};
    
    if (!formData?.pin?.trim()) {
      errors.pin = 'PIN wajib diisi';
    } else if (!/^\d{4,6}$/?.test(formData?.pin)) {
      errors.pin = 'PIN harus berupa 4-6 digit angka';
    }
    
    if (!formData?.password?.trim()) {
      errors.password = 'Kata sandi wajib diisi';
    } else if (formData?.password?.length < 6) {
      errors.password = 'Kata sandi minimal 6 karakter';
    }
    
    setValidationErrors(errors);
    return Object.keys(errors)?.length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear validation error when user starts typing
    if (validationErrors?.[field]) {
      setValidationErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  const handleForgotPassword = () => {
    // Mock forgot password functionality
    alert('Silakan hubungi administrator sekolah untuk reset kata sandi');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* PIN Input */}
      <div>
        <Input
          label="PIN Karyawan"
          type="text"
          placeholder="Masukkan PIN 4-6 digit"
          value={formData?.pin}
          onChange={(e) => handleInputChange('pin', e?.target?.value)}
          error={validationErrors?.pin}
          required
          maxLength={6}
          className="text-center text-lg font-mono tracking-wider"
        />
      </div>
      {/* Password Input */}
      <div className="relative">
        <Input
          label="Kata Sandi"
          type={showPassword ? 'text' : 'password'}
          placeholder="Masukkan kata sandi"
          value={formData?.password}
          onChange={(e) => handleInputChange('password', e?.target?.value)}
          error={validationErrors?.password}
          required
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-smooth"
          tabIndex={-1}
        >
          <Icon 
            name={showPassword ? 'EyeOff' : 'Eye'} 
            size={20} 
          />
        </button>
      </div>
      {/* Remember Me Checkbox */}
      <div className="flex items-center justify-between">
        <Checkbox
          label="Ingat saya"
          checked={formData?.rememberMe}
          onChange={(e) => handleInputChange('rememberMe', e?.target?.checked)}
          size="sm"
        />
        
        <button
          type="button"
          onClick={handleForgotPassword}
          className="text-sm text-primary hover:text-primary/80 transition-smooth"
        >
          Lupa kata sandi?
        </button>
      </div>
      {/* Error Message */}
      {error && (
        <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="AlertCircle" size={16} className="text-error" />
            <p className="text-sm text-error font-medium">{error}</p>
          </div>
        </div>
      )}
      {/* Login Button */}
      <Button
        type="submit"
        variant="default"
        size="lg"
        fullWidth
        loading={loading}
        disabled={loading}
        className="mt-8"
      >
        {loading ? 'Memverifikasi...' : 'Masuk'}
      </Button>
      {/* Demo Credentials Info */}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-primary mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground mb-2">Kredensial Demo:</p>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p><span className="font-medium">PIN:</span> 123456</p>
              <p><span className="font-medium">Kata Sandi:</span> password123</p>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default LoginForm;