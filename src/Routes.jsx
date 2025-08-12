import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import LandingPage from './pages/landing-page';
import AboutPage from './pages/about-page';
import ExamCreationManagement from './pages/exam-creation-management';
import ComputerBasedTestingPlatform from './pages/computer-based-testing-cbt-platform';
import LoginAuthentication from './pages/login-authentication';
import StudentRegistrationPortal from './pages/student-registration-portal';
import StudentDashboard from './pages/student-dashboard';
import ResultsAnalyticsPortal from './pages/results-analytics-portal';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/landing-page" element={<LandingPage />} />
        <Route path="/about-page" element={<AboutPage />} />
        <Route path="/exam-creation-management" element={<ExamCreationManagement />} />
        <Route path="/computer-based-testing-cbt-platform" element={<ComputerBasedTestingPlatform />} />
        <Route path="/login-authentication" element={<LoginAuthentication />} />
        <Route path="/student-registration-portal" element={<StudentRegistrationPortal />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/results-analytics-portal" element={<ResultsAnalyticsPortal />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;