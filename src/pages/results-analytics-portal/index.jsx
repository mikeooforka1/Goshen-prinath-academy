import React, { useState, useEffect } from 'react';
import RoleBasedHeader from '../../components/ui/RoleBasedHeader';
import AcademicTabNavigation from '../../components/ui/AcademicTabNavigation';
import ContextualBreadcrumbs from '../../components/ui/ContextualBreadcrumbs';
import PerformanceSummaryCard from './components/PerformanceSummaryCard';
import GradeTrendChart from './components/GradeTrendChart';
import ResultsTable from './components/ResultsTable';
import ExamBreakdownModal from './components/ExamBreakdownModal';
import AchievementBadges from './components/AchievementBadges';
import FilterControls from './components/FilterControls';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ResultsAnalyticsPortal = () => {
  const [userRole] = useState('student');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    subject: '',
    examType: '',
    performance: '',
    dateFrom: '',
    dateTo: '',
    dateRange: ''
  });

  // Get user name from studentData in localStorage (like dashboard)
  const [userName, setUserName] = useState('');
  useEffect(() => {
    const storedData = localStorage.getItem('studentData');
    if (storedData) {
      const studentData = JSON.parse(storedData);
      const name = studentData.name || `${studentData.firstName || studentData.personal?.firstName || ''} ${studentData.lastName || studentData.personal?.lastName || ''}`.trim();
      setUserName(name);
    } else {
      setUserName('John Doe');
    }
  }, []);

  // Mock data for performance summary
  const performanceSummary = [
    {
      title: "Overall GPA",
      value: "3.85",
      subtitle: "Out of 4.0",
      icon: "GraduationCap",
      trend: "up",
      trendValue: "+0.12",
      color: "primary"
    },
    {
      title: "Recent Average",
      value: "87%",
      subtitle: "Last 5 exams",
      icon: "TrendingUp",
      trend: "up",
      trendValue: "+5%",
      color: "success"
    },
    {
      title: "Class Rank",
      value: "8th",
      subtitle: "Out of 45 students",
      icon: "Trophy",
      trend: "up",
      trendValue: "+2",
      color: "warning"
    },
    {
      title: "Completed Exams",
      value: "24",
      subtitle: "This semester",
      icon: "FileCheck",
      trend: null,
      trendValue: null,
      color: "secondary"
    }
  ];

  // Mock data for grade trends
  const gradeTrendData = [
    { month: 'Aug 2024', myScore: 78, classAverage: 75 },
    { month: 'Sep 2024', myScore: 82, classAverage: 77 },
    { month: 'Oct 2024', myScore: 85, classAverage: 79 },
    { month: 'Nov 2024', myScore: 88, classAverage: 81 },
    { month: 'Dec 2024', myScore: 87, classAverage: 82 },
    { month: 'Jan 2025', myScore: 91, classAverage: 84 }
  ];

  // Mock data for exam results
  const examResults = [
    {
      id: 1,
      date: '2025-01-10',
      subject: 'Mathematics',
      subjectIcon: 'Calculator',
      examType: 'Mid-term',
      score: 45,
      totalMarks: 50,
      percentage: 90,
      duration: 120
    },
    {
      id: 2,
      date: '2025-01-08',
      subject: 'Physics',
      subjectIcon: 'Atom',
      examType: 'Quiz',
      score: 18,
      totalMarks: 20,
      percentage: 90,
      duration: 45
    },
    {
      id: 3,
      date: '2025-01-05',
      subject: 'Chemistry',
      subjectIcon: 'FlaskConical',
      examType: 'Assignment',
      score: 42,
      totalMarks: 50,
      percentage: 84,
      duration: 90
    },
    {
      id: 4,
      date: '2025-01-03',
      subject: 'English',
      subjectIcon: 'BookOpen',
      examType: 'Essay',
      score: 38,
      totalMarks: 50,
      percentage: 76,
      duration: 120
    },
    {
      id: 5,
      date: '2024-12-20',
      subject: 'Biology',
      subjectIcon: 'Microscope',
      examType: 'Final',
      score: 47,
      totalMarks: 50,
      percentage: 94,
      duration: 180
    }
  ];

  // Mock data for achievements
  const achievements = [
    {
      id: 1,
      title: 'Perfect Score',
      description: 'Achieved 100% in Mathematics Quiz',
      subject: 'Mathematics',
      type: 'gold',
      earnedDate: '2024-12-15'
    },
    {
      id: 2,
      title: 'Improvement Star',
      description: 'Improved by 15% over last semester',
      subject: 'Physics',
      type: 'improvement',
      earnedDate: '2024-12-10'
    },
    {
      id: 3,
      title: 'Consistent Performer',
      description: 'Scored above 80% in 5 consecutive exams',
      subject: 'All Subjects',
      type: 'consistency',
      earnedDate: '2024-12-05'
    },
    {
      id: 4,
      title: 'Subject Excellence',
      description: 'Top performer in Biology this semester',
      subject: 'Biology',
      type: 'excellence',
      earnedDate: '2024-11-28'
    }
  ];

  // Mock detailed exam data
  const detailedExamData = {
    1: {
      id: 1,
      title: 'Mathematics Mid-term Exam',
      subject: 'Mathematics',
      date: '2025-01-10',
      score: 45,
      totalMarks: 50,
      percentage: 90,
      correctAnswers: 45,
      incorrectAnswers: 5,
      questions: [
        {
          text: 'What is the derivative of x²?',
          userAnswer: '2x',
          correctAnswer: '2x',
          isCorrect: true,
          explanation: 'The power rule states that d/dx(xⁿ) = nxⁿ⁻¹'
        },
        {
          text: 'Solve for x: 2x + 5 = 15',
          userAnswer: '6',
          correctAnswer: '5',
          isCorrect: false,
          explanation: 'Subtract 5 from both sides: 2x = 10, then divide by 2: x = 5'
        },
        {
          text: 'What is the area of a circle with radius 3?',
          userAnswer: '9π',
          correctAnswer: '9π',
          isCorrect: true,
          explanation: 'Area = πr² = π(3)² = 9π'
        }
      ]
    }
  };

  // State for real subjects and exam types
  const [subjects, setSubjects] = useState([]);
  const [examTypes, setExamTypes] = useState([]);

  // Fetch real student subjects and exam types from backend
  useEffect(() => {
    async function fetchStudentMeta() {
      try {
        // Replace with your actual API endpoints
        const subjectsRes = await fetch('/api/student/subjects');
        const examTypesRes = await fetch('/api/student/exam-types');
        const subjectsData = await subjectsRes.json();
        const examTypesData = await examTypesRes.json();
        setSubjects(subjectsData || []);
        setExamTypes(examTypesData || []);
      } catch (err) {
        setSubjects([]);
        setExamTypes([]);
      }
    }
    fetchStudentMeta();
  }, []);

  const breadcrumbItems = [
    { label: 'Results & Analytics', path: '/results-analytics-portal' }
  ];

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      subject: '',
      examType: '',
      performance: '',
      dateFrom: '',
      dateTo: '',
      dateRange: ''
    });
  };

  const handleExamDetails = (examId) => {
    setSelectedExam(detailedExamData?.[examId]);
    setIsModalOpen(true);
  };

  const handleExportReport = () => {
    console.log('Exporting comprehensive report...');
    // Mock export functionality
  };

  const handleShareWithParent = () => {
    console.log('Sharing results with parent...');
    // Mock sharing functionality
  };

  // Get user name from localStorage (like dashboard)
  // Already declared above, no need to redeclare

  return (
    <>
      {/* Get user name from localStorage (like dashboard)
          Already declared above, no need to redeclare */}
      <RoleBasedHeader
        userRole={userRole}
        userName={userName}
        isCollapsed={isSidebarCollapsed}
        onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        notifications={3}
      />
      {/* Navigation */}
      <AcademicTabNavigation
        userRole={userRole}
        activeTab="results"
        isCollapsed={isSidebarCollapsed}
      />
      {/* Main Content */}
      <main className={`pt-16 pb-20 lg:pb-8 transition-all duration-300 ${
        isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumbs */}
          <ContextualBreadcrumbs items={breadcrumbItems} className="mb-6" />

          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="font-heading text-3xl font-bold text-foreground">Results & Analytics</h1>
              <p className="font-body text-lg text-muted-foreground mt-2">
                Track your academic performance and progress over time
              </p>
            </div>
            
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              <Button variant="outline" onClick={handleShareWithParent}>
                <Icon name="Share" size={16} className="mr-2" />
                Share with Parent
              </Button>
              <Button variant="default" onClick={handleExportReport}>
                <Icon name="Download" size={16} className="mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          {/* Performance Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {performanceSummary?.map((item, index) => (
              <PerformanceSummaryCard
                key={index}
                title={item?.title}
                value={item?.value}
                subtitle={item?.subtitle}
                icon={item?.icon}
                trend={item?.trend}
                trendValue={item?.trendValue}
                color={item?.color}
              />
            ))}
          </div>

          {/* Grade Trend Chart */}
          <div className="mb-8">
            <GradeTrendChart data={gradeTrendData} />
          </div>

          {/* Filter Controls */}
          <FilterControls
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            subjects={subjects}
            examTypes={examTypes}
            className="mb-8"
          />

          {/* Results Table and Achievements */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2">
              <ResultsTable 
                results={examResults}
                onViewDetails={handleExamDetails}
              />
            </div>
            <div>
              <AchievementBadges achievements={achievements} />
            </div>
          </div>

          {/* Additional Analytics Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Subject Performance */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Subject Performance</h3>
              <div className="space-y-4">
                {subjects?.map((subject) => {
                  const avgScore = Math.floor(Math.random() * 20) + 75; // Mock average
                  return (
                    <div key={subject} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                          <Icon name="BookOpen" size={14} color="white" />
                        </div>
                        <span className="font-body text-sm text-foreground">{subject}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary rounded-full transition-all duration-300"
                            style={{ width: `${avgScore}%` }}
                          />
                        </div>
                        <span className="font-mono text-sm text-foreground w-12 text-right">{avgScore}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Study Recommendations */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Study Recommendations</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-3 bg-warning/10 border border-warning/20 rounded-lg">
                  <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
                  <div>
                    <p className="font-body text-sm font-medium text-foreground">Focus on English</p>
                    <p className="font-caption text-xs text-muted-foreground">
                      Your English scores have dropped by 8% this month
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-3 bg-success/10 border border-success/20 rounded-lg">
                  <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
                  <div>
                    <p className="font-body text-sm font-medium text-foreground">Excellent in Mathematics</p>
                    <p className="font-caption text-xs text-muted-foreground">
                      Keep up the great work! You're in the top 10%
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-3 bg-primary/10 border border-primary/20 rounded-lg">
                  <Icon name="Target" size={16} className="text-primary mt-0.5" />
                  <div>
                    <p className="font-body text-sm font-medium text-foreground">Goal: 90% Average</p>
                    <p className="font-caption text-xs text-muted-foreground">
                      You need 3 more points to reach your semester goal
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Exam Breakdown Modal */}
      <ExamBreakdownModal
        exam={selectedExam}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedExam(null);
        }}
      />
    </>
  );
};

export default ResultsAnalyticsPortal;