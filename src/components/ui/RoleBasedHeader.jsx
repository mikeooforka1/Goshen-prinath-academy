import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';
import Image from '../AppImage';


const RoleBasedHeader = ({ 
  userRole = 'student', 
  userName = 'John Doe',
  isCollapsed = false,
  onToggleSidebar,
  notifications = 0
}) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const profileRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const moreMenuRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef?.current && !profileRef?.current?.contains(event?.target)) {
        setIsProfileOpen(false);
      }
      if (mobileMenuRef?.current && !mobileMenuRef?.current?.contains(event?.target)) {
        setIsMobileMenuOpen(false);
      }
      if (moreMenuRef?.current && !moreMenuRef?.current?.contains(event?.target)) {
        setIsMoreMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getNavigationItems = () => {
    const dashboardPath = userRole === 'teacher' ? '/teacher-portal' : '/student-dashboard';
    const baseItems = [
      { label: 'Dashboard', path: dashboardPath, icon: 'LayoutDashboard', roles: ['student', 'teacher'] },
      { label: 'Exams', path: '/computer-based-testing-cbt-platform', icon: 'FileText', roles: ['student'] },
      { label: 'Create Exam', path: '/exam-creation-management', icon: 'Plus', roles: ['teacher'] },
      { label: 'Results', path: '/results-analytics-portal', icon: 'BarChart3', roles: ['student', 'teacher'] },
    ];

    return baseItems?.filter(item => item?.roles?.includes(userRole));
  };

  const getMoreMenuItems = () => {
    return [
      { label: 'Settings', icon: 'Settings', action: () => console.log('Settings') },
      { label: 'Help & Support', icon: 'HelpCircle', action: () => console.log('Help') },
      { label: 'Feedback', icon: 'MessageSquare', action: () => console.log('Feedback') },
    ];
  };

  const handleNavigation = (path) => {
    window.location.href = path;
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    console.log('Logout');
    window.location.href = '/login-authentication';
  };

  const navigationItems = getNavigationItems();
  const visibleItems = navigationItems?.slice(0, 4);
  const moreItems = getMoreMenuItems();

  return (
    <header className="fixed top-0 left-0 right-0 bg-card border-b border-border z-1000">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Left Section - Logo and Navigation */}
        <div className="flex items-center space-x-6">
          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Icon name="Menu" size={20} />
          </Button>

          {/* Sidebar Toggle (Desktop) */}
          {onToggleSidebar && (
            <Button
              variant="ghost"
              size="icon"
              className="hidden lg:flex"
              onClick={onToggleSidebar}
            >
              <Icon name={isCollapsed ? "PanelLeftOpen" : "PanelLeftClose"} size={20} />
            </Button>
          )}

          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <Image 
                src="/assets/images/school_logo-1754996036714.jpg"
                alt="GOSHEN PRINATH ACADEMY Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-heading font-semibold text-lg text-foreground">GOSHEN PRINATH ACADEMY</h1>
              <p className="font-caption text-xs text-muted-foreground">Educational Portal</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {visibleItems?.map((item) => (
              <Button
                key={item?.path}
                variant="ghost"
                className="text-sm font-body"
                onClick={() => handleNavigation(item?.path)}
              >
                <Icon name={item?.icon} size={16} className="mr-2" />
                {item?.label}
              </Button>
            ))}
            
            {moreItems?.length > 0 && (
              <div className="relative" ref={moreMenuRef}>
                <Button
                  variant="ghost"
                  className="text-sm font-body"
                  onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                >
                  <Icon name="MoreHorizontal" size={16} className="mr-2" />
                  More
                </Button>
                
                {isMoreMenuOpen && (
                  <div className="absolute top-full left-0 mt-1 w-48 bg-popover border border-border rounded-md shadow-elevation z-1010">
                    <div className="py-1">
                      {moreItems?.map((item) => (
                        <button
                          key={item?.label}
                          className="w-full px-3 py-2 text-left text-sm font-body text-popover-foreground hover:bg-muted flex items-center"
                          onClick={item?.action}
                        >
                          <Icon name={item?.icon} size={16} className="mr-2" />
                          {item?.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </nav>
        </div>

        {/* Right Section - Notifications and Profile */}
        <div className="flex items-center space-x-3">
          {/* Notifications */}
          <div className="relative">
            <Button variant="ghost" size="icon">
              <Icon name="Bell" size={20} />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-error-foreground text-xs rounded-full flex items-center justify-center font-caption">
                  {notifications > 9 ? '9+' : notifications}
                </span>
              )}
            </Button>
          </div>

          {/* User Profile */}
          <div className="relative" ref={profileRef}>
            <Button
              variant="ghost"
              className="flex items-center space-x-2 px-3"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Icon name="User" size={16} color="white" />
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-body font-medium text-foreground">{userName}</p>
                <p className="text-xs font-caption text-muted-foreground capitalize">{userRole}</p>
              </div>
              <Icon name="ChevronDown" size={16} />
            </Button>

            {isProfileOpen && (
              <div className="absolute top-full right-0 mt-1 w-48 bg-popover border border-border rounded-md shadow-elevation z-1010">
                <div className="py-1">
                  <button
                    className="w-full px-3 py-2 text-left text-sm font-body text-popover-foreground hover:bg-muted flex items-center"
                    onClick={() => {
                      if (userRole === 'student') {
                        handleNavigation('/profile');
                      } else if (userRole === 'teacher') {
                        handleNavigation('/teacher-portal');
                      } else {
                        handleNavigation('/');
                      }
                    }}
                  >
                    <Icon name="User" size={16} className="mr-2" />
                    Profile
                  </button>
                  <button
                    className="w-full px-3 py-2 text-left text-sm font-body text-popover-foreground hover:bg-muted flex items-center"
                    onClick={() => handleNavigation('/account-settings')}
                  >
                    <Icon name="Settings" size={16} className="mr-2" />
                    Account Settings
                  </button>
                  <div className="border-t border-border my-1"></div>
                  <button 
                    className="w-full px-3 py-2 text-left text-sm font-body text-destructive hover:bg-muted flex items-center"
                    onClick={handleLogout}
                  >
                    <Icon name="LogOut" size={16} className="mr-2" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-card" ref={mobileMenuRef}>
          <nav className="px-4 py-2 space-y-1">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                className="w-full flex items-center px-3 py-2 text-left text-sm font-body text-foreground hover:bg-muted rounded-md"
                onClick={() => handleNavigation(item?.path)}
              >
                <Icon name={item?.icon} size={16} className="mr-3" />
                {item?.label}
              </button>
            ))}
            <div className="border-t border-border my-2"></div>
            {moreItems?.map((item) => (
              <button
                key={item?.label}
                className="w-full flex items-center px-3 py-2 text-left text-sm font-body text-foreground hover:bg-muted rounded-md"
                onClick={item?.action}
              >
                <Icon name={item?.icon} size={16} className="mr-3" />
                {item?.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default RoleBasedHeader;