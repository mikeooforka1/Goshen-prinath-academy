import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthHeader from './components/AuthHeader';
import LoginForm from './components/LoginForm';
import SecurityBadges from './components/SecurityBadges';

const LoginAuthentication = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

  const handleLogin = async (credentials) => {
    setIsLoading(true);
    setErrorMsg('');

    try {
      const cleanRole = String(credentials.role || '').trim().toLowerCase();
      const cleanClassName = cleanRole === 'admin' ? '' : String(credentials.className || '').trim();
      const cleanToken = String(credentials.token || '').trim();

      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest'
        },
        credentials: 'include',
        body: JSON.stringify({
          className: cleanClassName,
          role: cleanRole,
          token: cleanToken
        })
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMsg(result.error || 'Login failed. Please try again.');
        setIsLoading(false);
        return;
      }

      if (!result.user || !result.user._id) {
        setErrorMsg('Login failed: Missing user ID.');
        setIsLoading(false);
        return;
      }

      const sanitizedUser = {
        name: String(result.user.name || ''),
        role: String(result.user.role || ''),
        className: String(result.user.className || ''),
        term: String(result.user.term || ''),
        _id: String(result.user._id || ''),
        isAuthenticated: true,
        loginTime: new Date().toISOString()
      };

      localStorage.setItem('user', JSON.stringify(sanitizedUser));
      localStorage.setItem('userName', sanitizedUser.name);

      if (result.user.role === 'teacher') {
        localStorage.setItem('teacherData', JSON.stringify({
          ...result.user,
          _id: result.user._id
        }));
        window.location.replace('/teacher-portal');
        setIsLoading(false);
        return;
      }

      if (result.user.role === 'student') {
        localStorage.setItem('studentData', JSON.stringify({
          ...result.user,
          _id: result.user._id,
          gradeLevel: result.user.gradeLevel || result.user.className || "",
          personal: result.user.personal || {},
          academic: result.user.academic || {},
          className: result.user.className || "",
          term: result.user.term || ""
        }));
        window.location.replace('/student-dashboard');
        setIsLoading(false);
        return;
      }

      if (result.user.role === 'admin') {
        localStorage.setItem('adminData', JSON.stringify({
          ...result.user,
          _id: result.user._id
        }));
        window.location.replace('/admin');
        setIsLoading(false);
        return;
      }

      navigate('/');
    } catch (error) {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000000%22%20fill-opacity%3D%220.02%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>

      <div className="relative z-10 min-h-screen flex">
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

                <div className="border-t border-border pt-4 text-center">
                  <p className="text-xs leading-5 text-muted-foreground">
                    By signing in, you agree to our{' '}
                    <Link
                      to="/terms-of-service"
                      className="font-medium text-primary transition-colors hover:text-primary/80 hover:underline focus:outline-none focus:ring-2 focus:ring-primary/30 rounded-sm"
                    >
                      Terms of Service
                    </Link>{' '}
                    and acknowledge our{' '}
                    <Link
                      to="/privacy-policy"
                      className="font-medium text-primary transition-colors hover:text-primary/80 hover:underline focus:outline-none focus:ring-2 focus:ring-primary/30 rounded-sm"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Please also review our{' '}
                    <Link to="/terms-of-use" className="font-medium text-primary hover:underline">Terms of Use</Link>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex lg:w-96 lg:items-center lg:justify-center lg:p-8">
          <div className="w-full max-w-sm">
            <SecurityBadges />
          </div>
        </div>
      </div>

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