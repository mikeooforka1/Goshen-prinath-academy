import React, { useState, useEffect } from 'react';
import RoleBasedHeader from '../../components/ui/RoleBasedHeader';
import AcademicTabNavigation from '../../components/ui/AcademicTabNavigation';
import ContextualBreadcrumbs from '../../components/ui/ContextualBreadcrumbs';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ExamConfigurationPanel from './components/ExamConfigurationPanel';
import QuestionBuilder from './components/QuestionBuilder';
import ExamPreview from './components/ExamPreview';
import QuestionBankModal from './components/QuestionBankModal';

const ExamCreationManagement = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeView, setActiveView] = useState('configuration'); // configuration, questions, preview
  const [showPreview, setShowPreview] = useState(false);
  const [showQuestionBank, setShowQuestionBank] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Get teacher data from localStorage
  const [teacherData, setTeacherData] = useState(null);
  useEffect(() => {
    const storedData = localStorage.getItem('teacherData');
    if (storedData) {
      setTeacherData(JSON.parse(storedData));
    }
  }, []);

  // Exam data state
  const [examData, setExamData] = useState({
    title: '',
    subject: '',
    class: '',
    duration: '',
    difficulty: '',
    instructions: '',
    totalMarks: '',
    passMarks: '',
    maxAttempts: 1,
    questionOrder: 'sequential',
    showResultsImmediately: false,
    allowReview: true,
    startDate: '',
    endDate: '',
    preventTabSwitching: true,
    disableCopyPaste: true,
    fullscreenMode: false,
    maxTabSwitchWarnings: 3
  });

  const [questions, setQuestions] = useState([]);

  // Mock existing exams data
  const existingExams = [
    {
      id: 1,
      title: "Mathematics Mid-Term Exam",
      subject: "Mathematics",
      class: "SS2",
      status: "published",
      questions: 25,
      duration: 90,
      createdAt: "2025-01-10",
      studentsAttempted: 45
    },
    {
      id: 2,
      title: "Physics Chapter 1 Quiz",
      subject: "Physics",
      class: "SS1",
      status: "draft",
      questions: 15,
      duration: 45,
      createdAt: "2025-01-08",
      studentsAttempted: 0
    },
    {
      id: 3,
      title: "English Literature Assessment",
      subject: "English",
      class: "SS3",
      status: "scheduled",
      questions: 30,
      duration: 120,
      createdAt: "2025-01-05",
      studentsAttempted: 0
    }
  ];

  const breadcrumbItems = [
    { label: 'Exam Management', path: '/exam-creation-management' }
  ];

  const handleExamDataChange = (newData) => {
    setExamData(newData);
  };

  const handleAddQuestion = (question) => {
    setQuestions(prev => [...prev, question]);
  };

  const handleDeleteQuestion = (questionId) => {
    setQuestions(prev => prev?.filter(q => q?.id !== questionId));
  };

  const handleImportQuestions = (importedQuestions) => {
    const questionsWithNewIds = importedQuestions?.map(q => ({
      ...q,
      id: Date.now() + Math.random()
    }));
    setQuestions(prev => [...prev, ...questionsWithNewIds]);
  };

  const handleSaveExam = async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      console.log('Exam saved as draft:', { examData, questions });
      setIsLoading(false);
    }, 1000);
  };

  const handlePublishExam = async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      console.log('Exam published:', { examData, questions });
      setIsLoading(false);
    }, 1000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'published': return 'text-success bg-success/10';
      case 'draft': return 'text-warning bg-warning/10';
      case 'scheduled': return 'text-primary bg-primary/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'published': return 'CheckCircle';
      case 'draft': return 'Edit3';
      case 'scheduled': return 'Clock';
      default: return 'Circle';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <RoleBasedHeader
        userRole="teacher"
        userName={teacherData?.name || teacherData?.fullName || 'Teacher'}
        isCollapsed={sidebarCollapsed}
        onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        notifications={teacherData?.notifications || 0}
      />
      {/* Navigation */}
      <AcademicTabNavigation
        userRole="teacher"
        activeTab="create-exam"
        isCollapsed={sidebarCollapsed}
      />
      {/* Main Content */}
      <div className={`pt-16 pb-20 lg:pb-0 transition-all duration-300 ${
        sidebarCollapsed ? 'lg:pl-16' : 'lg:pl-64'
      }`}>
        <div className="p-4 lg:p-6">
          {/* Breadcrumbs */}
          <ContextualBreadcrumbs items={breadcrumbItems} className="mb-6" />

          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h1 className="font-heading font-bold text-2xl lg:text-3xl text-foreground mb-2">
                Exam Creation & Management
              </h1>
              <p className="font-body text-muted-foreground">
                Create comprehensive CBT assessments with multiple question types and scheduling capabilities
              </p>
            </div>
            
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              <Button
                variant="outline"
                onClick={() => setShowQuestionBank(true)}
                iconName="Database"
                iconPosition="left"
              >
                Question Bank
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowPreview(true)}
                iconName="Eye"
                iconPosition="left"
                disabled={questions?.length === 0}
              >
                Preview
              </Button>
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex border-b border-border mb-6">
            <button
              onClick={() => setActiveView('configuration')}
              className={`flex items-center px-4 py-3 text-sm font-body border-b-2 transition-colors ${
                activeView === 'configuration' ?'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name="Settings" size={16} className="mr-2" />
              Configuration
            </button>
            <button
              onClick={() => setActiveView('questions')}
              className={`flex items-center px-4 py-3 text-sm font-body border-b-2 transition-colors ${
                activeView === 'questions' ?'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name="HelpCircle" size={16} className="mr-2" />
              Questions ({questions?.length})
            </button>
            <button
              onClick={() => setActiveView('existing')}
              className={`flex items-center px-4 py-3 text-sm font-body border-b-2 transition-colors ${
                activeView === 'existing' ?'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name="FileText" size={16} className="mr-2" />
              My Exams
            </button>
          </div>

          {/* Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {activeView === 'configuration' && (
              <>
                {/* Configuration Panel */}
                <div className="lg:col-span-2">
                  <ExamConfigurationPanel
                    examData={examData}
                    onExamDataChange={handleExamDataChange}
                    onSaveExam={handleSaveExam}
                    onPublishExam={handlePublishExam}
                    isLoading={isLoading}
                  />
                </div>

                {/* Quick Stats */}
                <div className="space-y-6">
                  <div className="bg-card border border-border rounded-lg p-4">
                    <h3 className="font-heading font-semibold text-lg text-foreground mb-4">
                      Exam Summary
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Questions Added:</span>
                        <span className="text-sm font-medium text-foreground">{questions?.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Total Points:</span>
                        <span className="text-sm font-medium text-foreground">
                          {questions?.reduce((sum, q) => sum + (q?.points || 0), 0)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Duration:</span>
                        <span className="text-sm font-medium text-foreground">
                          {examData?.duration ? `${examData?.duration} min` : 'Not set'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Status:</span>
                        <span className="text-sm font-medium text-warning">Draft</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card border border-border rounded-lg p-4">
                    <h3 className="font-heading font-semibold text-lg text-foreground mb-4">
                      Quick Actions
                    </h3>
                    <div className="space-y-2">
                      <Button
                        variant="outline"
                        fullWidth
                        onClick={() => setActiveView('questions')}
                        iconName="Plus"
                        iconPosition="left"
                      >
                        Add Questions
                      </Button>
                      <Button
                        variant="outline"
                        fullWidth
                        onClick={() => setShowQuestionBank(true)}
                        iconName="Database"
                        iconPosition="left"
                      >
                        Import from Bank
                      </Button>
                      <Button
                        variant="outline"
                        fullWidth
                        onClick={() => setShowPreview(true)}
                        disabled={questions?.length === 0}
                        iconName="Eye"
                        iconPosition="left"
                      >
                        Preview Exam
                      </Button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeView === 'questions' && (
              <div className="lg:col-span-3">
                <QuestionBuilder
                  questions={questions}
                  onQuestionsChange={setQuestions}
                  onAddQuestion={handleAddQuestion}
                  onDeleteQuestion={handleDeleteQuestion}
                  onImportQuestions={() => setShowQuestionBank(true)}
                />
              </div>
            )}

            {activeView === 'existing' && (
              <div className="lg:col-span-3">
                <div className="bg-card border border-border rounded-lg">
                  <div className="p-4 border-b border-border">
                    <div className="flex items-center justify-between">
                      <h2 className="font-heading font-semibold text-lg text-foreground">
                        My Exams
                      </h2>
                      <Button
                        variant="default"
                        iconName="Plus"
                        iconPosition="left"
                        onClick={() => setActiveView('configuration')}
                      >
                        Create New Exam
                      </Button>
                    </div>
                  </div>

                  <div className="divide-y divide-border">
                    {existingExams?.map((exam) => (
                      <div key={exam?.id} className="p-4 hover:bg-muted transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="font-body font-medium text-foreground">
                                {exam?.title}
                              </h3>
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-caption ${getStatusColor(exam?.status)}`}>
                                <Icon name={getStatusIcon(exam?.status)} size={12} className="mr-1" />
                                {exam?.status?.charAt(0)?.toUpperCase() + exam?.status?.slice(1)}
                              </span>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <span>{exam?.subject} • {exam?.class}</span>
                              <span>{exam?.questions} questions</span>
                              <span>{exam?.duration} minutes</span>
                              <span>{exam?.studentsAttempted} attempts</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              Created on {new Date(exam.createdAt)?.toLocaleDateString()}
                            </p>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm" iconName="Eye">
                              View
                            </Button>
                            <Button variant="ghost" size="sm" iconName="Edit3">
                              Edit
                            </Button>
                            <Button variant="ghost" size="sm" iconName="Copy">
                              Duplicate
                            </Button>
                            <Button variant="ghost" size="sm" iconName="MoreVertical">
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Modals */}
      {showPreview && (
        <ExamPreview
          examData={examData}
          questions={questions}
          onClose={() => setShowPreview(false)}
        />
      )}
      {showQuestionBank && (
        <QuestionBankModal
          isOpen={showQuestionBank}
          onClose={() => setShowQuestionBank(false)}
          onImportQuestions={handleImportQuestions}
        />
      )}
    </div>
  );
};

export default ExamCreationManagement;