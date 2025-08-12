import React, { useState } from 'react';
import RoleBasedHeader from '../../components/ui/RoleBasedHeader';
import AcademicTabNavigation from '../../components/ui/AcademicTabNavigation';
import ContextualBreadcrumbs from '../../components/ui/ContextualBreadcrumbs';
import WelcomeBanner from './components/WelcomeBanner';
import UpcomingExamsWidget from './components/UpcomingExamsWidget';
import RecentGradesDisplay from './components/RecentGradesDisplay';
import AnnouncementsCarousel from './components/AnnouncementsCarousel';
import QuickActionButtons from './components/QuickActionButtons';
import AcademicCalendarWidget from './components/AcademicCalendarWidget';
import ResourceLibrarySection from './components/ResourceLibrarySection';

const StudentDashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const breadcrumbItems = [
    { label: 'Student Portal', path: '/student-dashboard' }
  ];

  const studentData = {
    name: 'Amara Okafor',
    photo: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=400',
    grade: 'Grade 11',
    academicYear: '2024/2025',
    gpa: 3.8,
    notifications: 3
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <RoleBasedHeader
        userRole="student"
        userName={studentData?.name}
        isCollapsed={sidebarCollapsed}
        onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        notifications={studentData?.notifications}
      />
      {/* Navigation */}
      <AcademicTabNavigation
        userRole="student"
        activeTab="dashboard"
        isCollapsed={sidebarCollapsed}
      />
      {/* Main Content */}
      <main className={`pt-16 pb-20 lg:pb-8 transition-all duration-300 ${
        sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Breadcrumbs */}
          <ContextualBreadcrumbs 
            items={breadcrumbItems}
            className="mb-6"
          />

          {/* Welcome Banner */}
          <WelcomeBanner
            studentName={studentData?.name}
            studentPhoto={studentData?.photo}
            currentGrade={studentData?.grade}
            academicYear={studentData?.academicYear}
            overallGPA={studentData?.gpa}
            className="mb-8"
          />

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Left Column - Primary Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quick Actions */}
              <QuickActionButtons />

              {/* Upcoming Exams */}
              <UpcomingExamsWidget />

              {/* Recent Grades */}
              <RecentGradesDisplay />

              {/* Announcements */}
              <AnnouncementsCarousel />
            </div>

            {/* Right Column - Secondary Content */}
            <div className="space-y-6">
              {/* Academic Calendar */}
              <AcademicCalendarWidget />

              {/* Additional Stats Card */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-success rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">Academic Progress</h3>
                    <p className="text-sm font-body text-muted-foreground">This semester</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-body text-muted-foreground">Attendance</span>
                    <span className="text-sm font-mono font-medium text-success">94%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-success h-2 rounded-full" style={{ width: '94%' }}></div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-body text-muted-foreground">Assignments</span>
                    <span className="text-sm font-mono font-medium text-primary">12/15</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '80%' }}></div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-body text-muted-foreground">Exams Completed</span>
                    <span className="text-sm font-mono font-medium text-secondary">8/10</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-secondary h-2 rounded-full" style={{ width: '80%' }}></div>
                  </div>
                </div>
              </div>

              {/* Achievement Badges */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-heading font-semibold text-foreground mb-4">Recent Achievements</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-body font-medium text-foreground">Perfect Attendance</p>
                      <p className="text-xs font-caption text-muted-foreground">January 2025</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-body font-medium text-foreground">Top Performer</p>
                      <p className="text-xs font-caption text-muted-foreground">Mathematics</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-body font-medium text-foreground">Early Submitter</p>
                      <p className="text-xs font-caption text-muted-foreground">All assignments</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Resource Library Section */}
          <ResourceLibrarySection />
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;