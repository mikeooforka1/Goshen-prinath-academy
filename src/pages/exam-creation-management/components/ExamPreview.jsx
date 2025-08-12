import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ExamPreview = ({ examData, questions = [], onClose }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [viewMode, setViewMode] = useState('desktop'); // desktop, tablet, mobile

  const handleAnswerSelect = (questionId, answer) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions?.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const currentQuestion = questions?.[currentQuestionIndex];

  const renderQuestion = (question) => {
    if (!question) return null;

    switch (question?.type) {
      case 'multiple-choice':
        return (
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="font-body text-foreground">{question?.question}</p>
            </div>
            <div className="space-y-2">
              {question?.options?.map((option, index) => (
                <label
                  key={index}
                  className="flex items-center space-x-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted transition-colors"
                >
                  <input
                    type="radio"
                    name={`question-${question?.id}`}
                    value={index}
                    checked={selectedAnswers?.[question?.id] === index?.toString()}
                    onChange={() => handleAnswerSelect(question?.id, index?.toString())}
                    className="w-4 h-4 text-primary bg-input border-border focus:ring-ring focus:ring-2"
                  />
                  <span className="font-body text-foreground">
                    {String.fromCharCode(65 + index)}. {option}
                  </span>
                </label>
              ))}
            </div>
          </div>
        );

      case 'true-false':
        return (
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="font-body text-foreground">{question?.question}</p>
            </div>
            <div className="flex space-x-4">
              <label className="flex items-center space-x-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted transition-colors flex-1">
                <input
                  type="radio"
                  name={`question-${question?.id}`}
                  value="true"
                  checked={selectedAnswers?.[question?.id] === 'true'}
                  onChange={() => handleAnswerSelect(question?.id, 'true')}
                  className="w-4 h-4 text-primary bg-input border-border focus:ring-ring focus:ring-2"
                />
                <span className="font-body text-foreground">True</span>
              </label>
              <label className="flex items-center space-x-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted transition-colors flex-1">
                <input
                  type="radio"
                  name={`question-${question?.id}`}
                  value="false"
                  checked={selectedAnswers?.[question?.id] === 'false'}
                  onChange={() => handleAnswerSelect(question?.id, 'false')}
                  className="w-4 h-4 text-primary bg-input border-border focus:ring-ring focus:ring-2"
                />
                <span className="font-body text-foreground">False</span>
              </label>
            </div>
          </div>
        );

      case 'short-answer':
        return (
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="font-body text-foreground">{question?.question}</p>
            </div>
            <textarea
              className="w-full h-24 px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
              placeholder="Enter your answer here..."
              value={selectedAnswers?.[question?.id] || ''}
              onChange={(e) => handleAnswerSelect(question?.id, e?.target?.value)}
            />
          </div>
        );

      case 'essay':
        return (
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="font-body text-foreground">{question?.question}</p>
            </div>
            <textarea
              className="w-full h-40 px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
              placeholder="Write your essay here..."
              value={selectedAnswers?.[question?.id] || ''}
              onChange={(e) => handleAnswerSelect(question?.id, e?.target?.value)}
            />
          </div>
        );

      default:
        return null;
    }
  };

  const getViewModeClass = () => {
    switch (viewMode) {
      case 'mobile':
        return 'max-w-sm mx-auto';
      case 'tablet':
        return 'max-w-2xl mx-auto';
      default:
        return 'max-w-4xl mx-auto';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-1040 p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-6xl h-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading font-semibold text-lg text-foreground">
                Exam Preview
              </h2>
              <p className="text-sm text-muted-foreground">
                {examData?.title || 'Untitled Exam'}
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* View Mode Selector */}
              <div className="flex border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('desktop')}
                  className={`px-3 py-1 text-sm font-body ${
                    viewMode === 'desktop' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name="Monitor" size={16} />
                </button>
                <button
                  onClick={() => setViewMode('tablet')}
                  className={`px-3 py-1 text-sm font-body ${
                    viewMode === 'tablet' 
                      ? 'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name="Tablet" size={16} />
                </button>
                <button
                  onClick={() => setViewMode('mobile')}
                  className={`px-3 py-1 text-sm font-body ${
                    viewMode === 'mobile' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name="Smartphone" size={16} />
                </button>
              </div>

              <Button variant="ghost" size="icon" onClick={onClose}>
                <Icon name="X" size={20} />
              </Button>
            </div>
          </div>
        </div>

        {/* Preview Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className={getViewModeClass()}>
            {/* Exam Header */}
            <div className="bg-primary text-primary-foreground p-4 rounded-t-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="font-heading font-semibold text-xl">
                    {examData?.title || 'Sample Exam'}
                  </h1>
                  <p className="text-sm opacity-90">
                    {examData?.subject} • {examData?.duration} minutes • {examData?.totalMarks} marks
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-mono">01:30:00</div>
                  <div className="text-sm opacity-90">Time Remaining</div>
                </div>
              </div>
            </div>

            {/* Instructions */}
            {examData?.instructions && (
              <div className="bg-muted p-4 border-x border-border">
                <h3 className="font-body font-medium text-foreground mb-2">Instructions:</h3>
                <p className="text-sm text-muted-foreground">{examData?.instructions}</p>
              </div>
            )}

            {/* Question Navigation */}
            {questions?.length > 0 && (
              <div className="bg-card border-x border-border p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-body font-medium text-foreground">
                    Question {currentQuestionIndex + 1} of {questions?.length}
                  </h3>
                  <div className="text-sm text-muted-foreground">
                    {currentQuestion?.points || 1} point{(currentQuestion?.points || 1) !== 1 ? 's' : ''}
                  </div>
                </div>

                {/* Question Grid */}
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 mb-4">
                  {questions?.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentQuestionIndex(index)}
                      className={`w-8 h-8 text-xs font-mono rounded ${
                        index === currentQuestionIndex
                          ? 'bg-primary text-primary-foreground'
                          : selectedAnswers?.[questions?.[index]?.id]
                          ? 'bg-success text-success-foreground'
                          : 'bg-muted text-muted-foreground hover:bg-muted-foreground hover:text-muted'
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                {/* Current Question */}
                {currentQuestion && renderQuestion(currentQuestion)}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-6">
                  <Button
                    variant="outline"
                    onClick={prevQuestion}
                    disabled={currentQuestionIndex === 0}
                    iconName="ChevronLeft"
                    iconPosition="left"
                  >
                    Previous
                  </Button>
                  
                  <div className="flex space-x-2">
                    <Button variant="outline">
                      Mark for Review
                    </Button>
                    
                    {currentQuestionIndex === questions?.length - 1 ? (
                      <Button variant="default" iconName="Send" iconPosition="left">
                        Submit Exam
                      </Button>
                    ) : (
                      <Button
                        variant="default"
                        onClick={nextQuestion}
                        iconName="ChevronRight"
                        iconPosition="right"
                      >
                        Next
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {questions?.length === 0 && (
              <div className="bg-card border-x border-border p-8 text-center">
                <Icon name="FileQuestion" size={48} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="font-heading font-medium text-lg text-foreground mb-2">
                  No Questions Added
                </h3>
                <p className="text-sm text-muted-foreground">
                  Add questions using the Question Builder to see the exam preview.
                </p>
              </div>
            )}

            <div className="h-4 bg-card border-x border-b border-border rounded-b-lg"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamPreview;