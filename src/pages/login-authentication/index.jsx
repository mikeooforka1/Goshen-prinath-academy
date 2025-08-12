import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthHeader from './components/AuthHeader';
import LoginForm from './components/LoginForm';
import AuthFooter from './components/AuthFooter';
import SecurityBadges from './components/SecurityBadges';

const LoginAuthentication = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (credentials) => {
    setIsLoading(true);
    
    // Simulate authentication process
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Store user data in localStorage
      localStorage.setItem('user', JSON.stringify({
        email: credentials.email,
        role: credentials.role,
        isAuthenticated: true,
        loginTime: new Date().toISOString()
      }));

      // Navigate to appropriate dashboard based on role
      const dashboardRoutes = {
        student: '/student-dashboard',
        teacher: '/student-dashboard',
        administrator: '/student-dashboard',
        parent: '/student-dashboard'
      };

      navigate(dashboardRoutes[credentials.role] || '/student-dashboard');
    } catch (error) {
      console.error('Login error:', error);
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
                <LoginForm 
                  onLogin={handleLogin}
                  isLoading={isLoading}
                />
                
                <AuthFooter 
                  onForgotPassword={handleForgotPassword}
                  onNewRegistration={handleNewRegistration}
                />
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