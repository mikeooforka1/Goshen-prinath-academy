import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import ExamHeader from './components/ExamHeader';
import QuestionDisplay from './components/QuestionDisplay';
import QuestionNavigation from './components/QuestionNavigation';
import ExamControls from './components/ExamControls';
import BrowserLockdown from './components/BrowserLockdown';

const ComputerBasedTestingPlatform = () => {
  const navigate = useNavigate();
  
  // Mock exam data
  const mockExam = {
    id: 'exam_001',
    title: 'Mathematics Final Examination',
    subject: 'Advanced Mathematics',
    duration: 7200, // 2 hours in seconds
    totalQuestions: 25,
    instructions: `Read all questions carefully before answering.\nYou can navigate between questions using the question grid.\nFlag questions you want to review later.\nEnsure all answers are submitted before time expires.`,
    questions: [
      {
        id: 'q1',
        number: 1,
        type: 'multiple_choice',
        text: 'What is the derivative of f(x) = 3x² + 2x - 5?',
        points: 2,
        options: [
          { id: 'a', text: '6x + 2' },
          { id: 'b', text: '6x - 2' },
          { id: 'c', text: '3x + 2' },
          { id: 'd', text: '6x² + 2x' }
        ],
        correctAnswer: 'a'
      },
      {
        id: 'q2',
        number: 2,
        type: 'true_false',
        text: 'The integral of sin(x) is -cos(x) + C.',
        points: 1,
        correctAnswer: 'true'
      },
      {
        id: 'q3',
        number: 3,
        type: 'multiple_choice',
        text: 'Which of the following is the correct formula for the area of a circle?',
        points: 2,
        image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400',
        options: [
          { id: 'a', text: 'πr²' },
          { id: 'b', text: '2πr' },
          { id: 'c', text: 'πd' },
          { id: 'd', text: 'r²' }
        ],
        correctAnswer: 'a'
      },
      {
        id: 'q4',
        number: 4,
        type: 'short_answer',
        text: 'Explain the concept of limits in calculus and provide an example.',
        points: 5,
        instructions: 'Write your answer in 100-150 words.'
      },
      {
        id: 'q5',
        number: 5,
        type: 'multiple_choice',
        text: 'What is the value of log₁₀(100)?',
        points: 2,
        options: [
          { id: 'a', text: '1' },
          { id: 'b', text: '2' },
          { id: 'c', text: '10' },
          { id: 'd', text: '100' }
        ],
        correctAnswer: 'b'
      }
    ]
  };

  const mockStudent = {
    id: 'student_001',
    name: 'Amara Okafor',
    email: 'amara.okafor@goshenschool.edu',
    class: 'Grade 12A',
    rollNumber: 'GS2024001'
  };

  // State management
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [answers, setAnswers] = useState({});
  const [flaggedQuestions, setFlaggedQuestions] = useState([]);
  const [timeRemaining, setTimeRemaining] = useState(mockExam?.duration);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [examStarted, setExamStarted] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [violations, setViolations] = useState([]);

  // Timer effect
  useEffect(() => {
    if (!examStarted || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [examStarted, timeRemaining]);

  // Auto-save effect
  useEffect(() => {
    if (examStarted) {
      // Simulate auto-save every 30 seconds
      const autoSave = setInterval(() => {
        console.log('Auto-saving answers...', answers);
      }, 30000);

      return () => clearInterval(autoSave);
    }
  }, [answers, examStarted]);

  // Fullscreen management
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Start exam
  const handleStartExam = () => {
    setExamStarted(true);
    // Request fullscreen
    if (document.documentElement?.requestFullscreen) {
      document.documentElement?.requestFullscreen()?.catch(console.error);
    }
  };

  // Navigation handlers
  const handleQuestionSelect = useCallback((questionNumber) => {
    setCurrentQuestion(questionNumber);
  }, []);

  const handlePrevious = useCallback(() => {
    if (currentQuestion > 1) {
      setCurrentQuestion(prev => prev - 1);
    }
  }, [currentQuestion]);

  const handleNext = useCallback(() => {
    if (currentQuestion < mockExam?.totalQuestions) {
      setCurrentQuestion(prev => prev + 1);
    }
  }, [currentQuestion, mockExam?.totalQuestions]);

  // Answer handling
  const handleAnswerSelect = useCallback((answer) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion]: answer
    }));
  }, [currentQuestion]);

  const handleFlagQuestion = useCallback(() => {
    setFlaggedQuestions(prev => {
      if (prev?.includes(currentQuestion)) {
        return prev?.filter(q => q !== currentQuestion);
      } else {
        return [...prev, currentQuestion];
      }
    });
  }, [currentQuestion]);

  // Exam submission
  const handleSubmitExam = useCallback(() => {
    const examResults = {
      examId: mockExam?.id,
      studentId: mockStudent?.id,
      answers,
      flaggedQuestions,
      timeSpent: mockExam?.duration - timeRemaining,
      violations,
      submittedAt: new Date()?.toISOString()
    };

    console.log('Exam submitted:', examResults);
    
    // Exit fullscreen
    if (document.fullscreenElement) {
      document.exitFullscreen()?.catch(console.error);
    }

    // Navigate to results
    navigate('/results-analytics-portal', { 
      state: { examResults, examData: mockExam } 
    });
  }, [answers, flaggedQuestions, timeRemaining, violations, navigate, mockExam, mockStudent]);

  const handleAutoSubmit = useCallback(() => {
    console.log('Time expired - auto-submitting exam');
    handleSubmitExam();
  }, [handleSubmitExam]);

  // Exit handling
  const handleExitExam = useCallback(() => {
    setShowExitConfirm(true);
  }, []);

  const confirmExit = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen()?.catch(console.error);
    }
    navigate('/student-dashboard');
  }, [navigate]);

  // Fullscreen toggle
  const handleToggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen()?.catch(console.error);
    } else {
      document.documentElement?.requestFullscreen()?.catch(console.error);
    }
  }, []);

  // Violation handling
  const handleViolation = useCallback((violation) => {
    setViolations(prev => [...prev, violation]);
  }, []);

  // Get current question data
  const getCurrentQuestion = () => {
    return mockExam?.questions?.find(q => q?.number === currentQuestion);
  };

  const getAnsweredQuestions = () => {
    return Object.keys(answers)?.map(Number);
  };

  // Time warning calculations
  const isWarningTime = timeRemaining <= 600 && timeRemaining > 300; // Last 10-5 minutes
  const isCriticalTime = timeRemaining <= 300; // Last 5 minutes

  // Pre-exam screen
  if (!examStarted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-10 h-10 bg-yellow-400 rounded-sm flex items-center justify-center">
                <span className="text-green-700 font-bold text-lg">G</span>
              </div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">GOSHEN Academy</h1>
            <p className="text-gray-600">Computer-Based Testing Platform</p>
          </div>

          {/* Exam Info */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">{mockExam?.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Subject:</span>
                <span className="font-medium text-gray-900 ml-2">{mockExam?.subject}</span>
              </div>
              <div>
                <span className="text-gray-600">Duration:</span>
                <span className="font-medium text-gray-900 ml-2">{mockExam?.duration / 60} minutes</span>
              </div>
              <div>
                <span className="text-gray-600">Questions:</span>
                <span className="font-medium text-gray-900 ml-2">{mockExam?.totalQuestions}</span>
              </div>
            </div>
          </div>

          {/* Student Info */}
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <h3 className="font-medium text-gray-900 mb-2">Student Information</h3>
            <div className="text-sm text-gray-700">
              <p><strong>Name:</strong> {mockStudent?.name}</p>
              <p><strong>Class:</strong> {mockStudent?.class}</p>
              <p><strong>Roll Number:</strong> {mockStudent?.rollNumber}</p>
            </div>
          </div>

          {/* Instructions */}
          <div className="mb-8">
            <h3 className="font-medium text-gray-900 mb-3">Exam Instructions</h3>
            <div className="text-sm text-gray-700 space-y-2">
              {mockExam?.instructions?.split('\n')?.map((instruction, index) => (
                <p key={index}>• {instruction}</p>
              ))}
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={handleStartExam}
            className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Start Exam
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 exam-content">
      {/* Browser Lockdown */}
      <BrowserLockdown 
        isActive={examStarted} 
        onViolation={handleViolation}
      />
      {/* Exam Header */}
      <ExamHeader
        examTitle={mockExam?.title}
        subject={mockExam?.subject}
        timeRemaining={timeRemaining}
        studentName={mockStudent?.name}
        onExitExam={handleExitExam}
        isWarningTime={isWarningTime}
        isCriticalTime={isCriticalTime}
      />
      {/* Main Content */}
      <div className="pt-20 pb-24 px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Question Display */}
            <div className="lg:col-span-3">
              <QuestionDisplay
                question={getCurrentQuestion()}
                selectedAnswer={answers?.[currentQuestion]}
                onAnswerSelect={handleAnswerSelect}
                onFlagQuestion={handleFlagQuestion}
                isFlagged={flaggedQuestions?.includes(currentQuestion)}
              />
            </div>

            {/* Question Navigation */}
            <div className="lg:col-span-1">
              <QuestionNavigation
                questions={mockExam?.questions}
                currentQuestion={currentQuestion}
                answeredQuestions={getAnsweredQuestions()}
                flaggedQuestions={flaggedQuestions}
                onQuestionSelect={handleQuestionSelect}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Exam Controls */}
      <ExamControls
        currentQuestion={currentQuestion}
        totalQuestions={mockExam?.totalQuestions}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onSubmitExam={handleSubmitExam}
        hasAnswered={!!answers?.[currentQuestion]}
        canGoNext={currentQuestion < mockExam?.totalQuestions}
        canGoPrevious={currentQuestion > 1}
      />
      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-red-600 text-2xl">⚠️</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Exit Exam?</h3>
              <p className="text-gray-600">
                Are you sure you want to exit? Your progress will be saved, but you may not be able to resume.
              </p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowExitConfirm(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Continue Exam
              </button>
              <button
                onClick={confirmExit}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Exit Exam
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComputerBasedTestingPlatform;