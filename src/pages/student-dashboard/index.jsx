import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedHeader from '../../components/ui/RoleBasedHeader';
import ContextualBreadcrumbs from '../../components/ui/ContextualBreadcrumbs';
import WelcomeBanner from './components/WelcomeBanner';
import AnnouncementsCarousel from './components/AnnouncementsCarousel';
import QuickActionButtons from './components/QuickActionButtons';
import AcademicCalendarWidget from './components/AcademicCalendarWidget';
import ResourceLibrarySection from './components/ResourceLibrarySection';

const StudentDashboard = () => {
  const [studentData, setStudentData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Get student data from localStorage
    const storedData = localStorage.getItem('studentData');
    let parsedData = {};
    if (storedData) {
      parsedData = JSON.parse(storedData);
      setStudentData(parsedData);
    }
    // Best practice: Check for valid _id before proceeding
    if (!parsedData._id) {
      alert('Session expired or invalid. Please log in again.');
      navigate('/login-authentication');
    }
  }, [navigate]);

  useEffect(() => {
    // Example: Fetch pending exams using API base URL from .env
    if (studentData?.className && studentData?.term && studentData?._id) {
      const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;
      fetch(
        `${API_BASE_URL}/api/exams/categorized-exams?class=${encodeURIComponent(studentData.className)}&term=${encodeURIComponent(studentData.term)}&studentId=${studentData._id}`,
        {
          credentials: 'include', // <-- Send cookies/session with request
        }
      )
        .then(res => res.json())
        .then(data => {
          // handle data (e.g., setPendingExamsCount(data.pending.length))
        })
        .catch(() => {
          // handle error
        });
    }
  }, [studentData]);

  // Map backend fields to dashboard fields
  const data = studentData
    ? {
        name:
          studentData.name ||
          `${studentData.firstName || studentData.personal?.firstName || ''} ${studentData.lastName || studentData.personal?.lastName || ''}`.trim(),
        photo:
          studentData.photo ||
          studentData.personal?.photo ||
          '',
        grade:
          studentData.gradeLevel ||
          studentData.personal?.gradeLevel ||
          studentData.academic?.intendedClass ||
          '',
        academicYear:
          studentData.academicYear ||
          studentData.academic?.academicYear ||
          '',
        gpa:
          studentData.gpa ||
          studentData.academic?.gpa ||
          null,
        notifications: studentData.notifications || 0,
        email:
          studentData.email ||
          studentData.legal?.email ||
          studentData.parentGuardian?.email ||
          '',
        phone:
          studentData.phoneNumber ||
          studentData.personal?.phoneNumber ||
          '',
        dob:
          studentData.dob ||
          studentData.personal?.dob ||
          '',
        gender:
          studentData.gender ||
          studentData.personal?.gender ||
          '',
        address:
          studentData.address ||
          studentData.personal?.address ||
          '',
      }
    : {
        name: '',
        photo: '',
        grade: '',
        academicYear: '',
        gpa: null,
        notifications: 0,
        email: '',
        phone: '',
        dob: '',
        gender: '',
        address: '',
      };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <RoleBasedHeader
        userRole="student"
        userName={data.name}
        notifications={data.notifications}
      />
      {/* Main Content */}
      <main className="pt-16 pb-20 lg:pb-8 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-6">
          {/* Breadcrumbs */}
          <ContextualBreadcrumbs
            items={[{ label: 'Student Portal', path: '/student-dashboard' }]}
            className="mb-6"
          />

          {/* Welcome Banner */}
          <WelcomeBanner
            studentName={studentData?.name}
            studentPhoto={data.photo}
            currentGrade={data.grade}
            academicYear={data.academicYear}
            overallGPA={data.gpa}
            selectedTerm={studentData?.term}
            className="mb-8"
          />

          {/* Main Dashboard Content */}
          <section
            aria-label="Student dashboard actions and announcements"
            className="mb-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8"
          >
            <div className="min-w-0 h-full">
              <div className="h-full overflow-hidden rounded-2xl">
                <QuickActionButtons />
              </div>
            </div>

            <div className="min-w-0 h-full">
              <div className="h-full overflow-hidden rounded-2xl">
                <AnnouncementsCarousel />
              </div>
            </div>
          </section>

          {/* Resource Library Section */}
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;