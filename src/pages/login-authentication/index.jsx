import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthHeader from './components/AuthHeader';
import LoginForm from './components/LoginForm';
import AuthFooter from './components/AuthFooter';
import SecurityBadges from './components/SecurityBadges';

const LoginAuthentication = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (credentials) => {
    setIsLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: credentials.email.trim().toLowerCase(),
          password: credentials.password,
          role: String(credentials.role).trim().toLowerCase()
        })
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMsg(result.error || 'Login failed. Please try again.');
        setIsLoading(false);
        return;
      }

      // Store user data in localStorage for global access
      localStorage.setItem('user', JSON.stringify({
        email: result.user.email,
        role: result.user.role,
        isAuthenticated: true,
        loginTime: new Date().toISOString(),
        token: result.token
      }));
      // Store userName for header dropdown
      const userName = result.user.name || `${result.user.firstName || ''} ${result.user.lastName || ''}`.trim();
      localStorage.setItem('userName', userName);

      // Teacher-specific navigation
      if (result.user.role === 'teacher') {
        localStorage.setItem('teacherData', JSON.stringify(result.user));
        navigate('/teacher-portal'); // <-- Change to teacher-portal
        setIsLoading(false);
        return;
      }

      // Student-specific navigation
      if (result.user.role === 'student') {
        localStorage.setItem('studentData', JSON.stringify(result.user));
        localStorage.setItem('studentProfile', JSON.stringify({
          name: result.user.name || `${result.user.firstName || ''} ${result.user.lastName || ''}`.trim(),
          email: result.user.email,
          photo: result.user.photo || '',
          gradeLevel: result.user.gradeLevel || '',
          dob: result.user.dob || '',
          gender: result.user.gender || ''
        }));
        if (result.registrationData) {
          localStorage.setItem('goshen-registration-data', JSON.stringify(result.registrationData));
        }
        navigate('/student-dashboard');
        setIsLoading(false);
        return;
      }

      // Other roles
      const dashboardRoutes = {
        administrator: '/admin-dashboard',
        parent: '/parent-dashboard'
      };
      navigate(dashboardRoutes[result.user.role] || '/student-dashboard');
    } catch (error) {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    // In a real app, this would navigate to forgot password page
    alert('Forgot password functionality will be implemented. Please contact administrator for password reset.');
  };

  const handleNewRegistration = () => {
    navigate('/student-registration-portal');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000000%22%20fill-opacity%3D%220.02%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>

      <div className="relative z-10 min-h-screen flex">
        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center p-4 lg:p-8">
          <div className="w-full max-w-md">
            <div className="bg-card border border-border rounded-xl shadow-elevation p-6 lg:p-8">
              <AuthHeader />
              
              <div className="space-y-6">
                {errorMsg && (
                  <div className="bg-error/10 border border-error text-error rounded-md px-4 py-2 mb-2 text-sm">
                    {errorMsg}
                  </div>
                )}
                <LoginForm 
                  onLogin={handleLogin}
                  isLoading={isLoading}
                />
                {/* Removed AuthFooter (forgot password and registration buttons) */}
              </div>
            </div>
          </div>
        </div>

        {/* Security Information Sidebar - Desktop Only */}
        <div className="hidden lg:flex lg:w-96 lg:items-center lg:justify-center lg:p-8">
          <div className="w-full max-w-sm">
            <SecurityBadges />
          </div>
        </div>
      </div>

      {/* Mobile Security Info */}
      <div className="lg:hidden bg-muted/30 border-t border-border p-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-center space-x-6 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span>Secure Platform</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Data Protected</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>SSL Encrypted</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginAuthentication;