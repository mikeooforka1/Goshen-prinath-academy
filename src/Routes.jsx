import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NetworkStatusBanner from "components/NetworkStatusBanner";
import { useNavigate } from "react-router-dom";
import NotFound from "pages/NotFound";
import LandingPage from './pages/landing-page';
import AboutPage from './pages/about-page';
import Admissions from './pages/Admissions'; // Add this import
import ExamCreationManagement from './pages/exam-creation-management';
import ComputerBasedTestingPlatform from './pages/computer-based-testing-cbt-platform';
import LoginAuthentication from './pages/login-authentication';
import StudentDashboard from './pages/student-dashboard';
import ResultsAnalyticsPortal from './pages/results-analytics-portal';
import ProfilePage from './pages/profile';
import AccountSettingsPage from './pages/account-settings';
import TeacherPortal from './pages/teacher-portal';
import ContactPage from './pages/contact'; // Add this import
import ResultPortal from './pages/exam-creation-management/components/ResultPortal'; // Add this import
import PostAnnouncement from './pages/teacher-portal/components/post-announcement'; // Add this import

const AppWrapper = ({ children }) => {
  const navigate = useNavigate();

  React.useEffect(() => {
    // Only activate inactivity logout if user is authenticated and on dashboard
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const isAuthenticated = user && user.isAuthenticated;
    const isDashboard =
      window.location.pathname.startsWith("/teacher-portal") ||
      window.location.pathname.startsWith("/student-dashboard") ||
      window.location.pathname.startsWith("/admin-dashboard") ||
      window.location.pathname.startsWith("/parent-dashboard");

    if (!isAuthenticated || !isDashboard) return;

    let timer;
    const resetTimer = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        localStorage.removeItem("user");
        alert("You have been logged out due to inactivity.");
        navigate("/login-authentication");
      }, 20 * 60 * 1000); // 20 minutes
    };

    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keydown", resetTimer);
    window.addEventListener("click", resetTimer);

    resetTimer();

    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keydown", resetTimer);
      window.removeEventListener("click", resetTimer);
    };
  }, [navigate]);

  return (
    <>
      <NetworkStatusBanner />
      {children}
    </>
  );
};

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <AppWrapper>
          <RouterRoutes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/landing-page" element={<LandingPage />} />
            <Route path="/about-page" element={<AboutPage />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/exam-creation-management" element={<ExamCreationManagement />} />
            <Route path="/exam-creation-management/result-portal" element={<ResultPortal />} /> {/* Teacher Result Portal route */}
            <Route path="/computer-based-testing-cbt-platform" element={<ComputerBasedTestingPlatform />} />
            <Route path="/login-authentication" element={<LoginAuthentication />} />
            <Route path="/student-dashboard" element={<StudentDashboard />} />
            <Route path="/results-analytics-portal" element={<ResultsAnalyticsPortal />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/account-settings" element={<AccountSettingsPage />} />
            <Route path="/teacher-portal" element={<TeacherPortal />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/post-announcement" element={<PostAnnouncement />} /> {/* Add this route */}
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </AppWrapper>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;