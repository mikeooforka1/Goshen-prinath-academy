import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const QuestionBankModal = ({ isOpen, onClose, onImportQuestions }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');
  const [selectedQuestions, setSelectedQuestions] = useState([]);

  // Mock question bank data
  const questionBank = [
    {
      id: 1,
      question: "What is the derivative of x²?",
      subject: "mathematics",
      difficulty: "easy",
      type: "multiple-choice",
      options: ["2x", "x", "2", "x²"],
      correctAnswer: "0",
      points: 2,
      usageCount: 15
    },
    {
      id: 2,
      question: "Solve for x: 2x + 5 = 15",
      subject: "mathematics",
      difficulty: "medium",
      type: "short-answer",
      correctAnswer: "5",
      points: 3,
      usageCount: 8
    },
    {
      id: 3,
      question: "The mitochondria is the powerhouse of the cell.",
      subject: "biology",
      difficulty: "easy",
      type: "true-false",
      correctAnswer: "true",
      points: 1,
      usageCount: 22
    },
    {
      id: 4,
      question: "Explain the process of photosynthesis in plants.",
      subject: "biology",
      difficulty: "hard",
      type: "essay",
      points: 10,
      usageCount: 5
    },
    {
      id: 5,
      question: "What is the capital of Nigeria?",
      subject: "geography",
      difficulty: "easy",
      type: "multiple-choice",
      options: ["Lagos", "Abuja", "Kano", "Port Harcourt"],
      correctAnswer: "1",
      points: 1,
      usageCount: 18
    }
  ];

  const subjectOptions = [
    { value: '', label: 'All Subjects' },
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'english', label: 'English Language' },
    { value: 'physics', label: 'Physics' },
    { value: 'chemistry', label: 'Chemistry' },
    { value: 'biology', label: 'Biology' },
    { value: 'geography', label: 'Geography' },
    { value: 'history', label: 'History' }
  ];

  const difficultyOptions = [
    { value: '', label: 'All Levels' },
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' }
  ];

  const filteredQuestions = questionBank?.filter(question => {
    const matchesSearch = question?.question?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesSubject = !selectedSubject || question?.subject === selectedSubject;
    const matchesDifficulty = !selectedDifficulty || question?.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesSubject && matchesDifficulty;
  });

  const handleQuestionSelect = (questionId) => {
    setSelectedQuestions(prev => {
      if (prev?.includes(questionId)) {
        return prev?.filter(id => id !== questionId);
      } else {
        return [...prev, questionId];
      }
    });
  };

  const handleSelectAll = () => {
    if (selectedQuestions?.length === filteredQuestions?.length) {
      setSelectedQuestions([]);
    } else {
      setSelectedQuestions(filteredQuestions?.map(q => q?.id));
    }
  };

  const handleImport = () => {
    const questionsToImport = questionBank?.filter(q => selectedQuestions?.includes(q?.id));
    onImportQuestions(questionsToImport);
    onClose();
    setSelectedQuestions([]);
  };

  const getQuestionTypeIcon = (type) => {
    switch (type) {
      case 'multiple-choice': return 'CheckCircle';
      case 'true-false': return 'ToggleLeft';
      case 'short-answer': return 'Edit3';
      case 'essay': return 'FileText';
      default: return 'HelpCircle';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-success';
      case 'medium': return 'text-warning';
      case 'hard': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-1050 p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-4xl h-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading font-semibold text-lg text-foreground">
                Question Bank
              </h2>
              <p className="text-sm text-muted-foreground">
                Import questions from your existing question bank
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="p-4 border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
            />
            
            <Select
              options={subjectOptions}
              value={selectedSubject}
              onChange={setSelectedSubject}
              placeholder="Filter by subject"
            />
            
            <Select
              options={difficultyOptions}
              value={selectedDifficulty}
              onChange={setSelectedDifficulty}
              placeholder="Filter by difficulty"
            />
          </div>
        </div>

        {/* Results Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <p className="text-sm text-muted-foreground">
                {filteredQuestions?.length} questions found
              </p>
              {selectedQuestions?.length > 0 && (
                <p className="text-sm text-primary">
                  {selectedQuestions?.length} selected
                </p>
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleSelectAll}
              >
                {selectedQuestions?.length === filteredQuestions?.length ? 'Deselect All' : 'Select All'}
              </Button>
              
              {selectedQuestions?.length > 0 && (
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleImport}
                  iconName="Download"
                  iconPosition="left"
                >
                  Import Selected ({selectedQuestions?.length})
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Questions List */}
        <div className="flex-1 overflow-y-auto">
          {filteredQuestions?.length > 0 ? (
            <div className="divide-y divide-border">
              {filteredQuestions?.map((question) => (
                <div
                  key={question?.id}
                  className={`p-4 hover:bg-muted transition-colors ${
                    selectedQuestions?.includes(question?.id) ? 'bg-primary/5 border-l-4 border-l-primary' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      checked={selectedQuestions?.includes(question?.id)}
                      onChange={() => handleQuestionSelect(question?.id)}
                      className="mt-1 w-4 h-4 text-primary bg-input border-border rounded focus:ring-ring focus:ring-2"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon 
                          name={getQuestionTypeIcon(question?.type)} 
                          size={16} 
                          className="text-muted-foreground" 
                        />
                        <span className="text-xs font-caption text-muted-foreground uppercase">
                          {question?.type?.replace('-', ' ')}
                        </span>
                        <span className={`text-xs font-caption uppercase ${getDifficultyColor(question?.difficulty)}`}>
                          {question?.difficulty}
                        </span>
                        <span className="text-xs font-caption text-muted-foreground">
                          {question?.points} pts
                        </span>
                      </div>
                      
                      <p className="font-body text-foreground mb-2 line-clamp-2">
                        {question?.question}
                      </p>
                      
                      {question?.type === 'multiple-choice' && question?.options && (
                        <div className="grid grid-cols-2 gap-2 mb-2">
                          {question?.options?.slice(0, 2)?.map((option, index) => (
                            <p key={index} className="text-sm text-muted-foreground truncate">
                              {String.fromCharCode(65 + index)}. {option}
                            </p>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <span className="text-xs text-muted-foreground capitalize">
                            {question?.subject}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            Used {question?.usageCount} times
                          </span>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs"
                        >
                          Preview
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64">
              <Icon name="Search" size={48} className="text-muted-foreground mb-4" />
              <h3 className="font-heading font-medium text-lg text-foreground mb-2">
                No Questions Found
              </h3>
              <p className="text-sm text-muted-foreground text-center">
                Try adjusting your search criteria or filters to find questions.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">
              Select questions to import into your exam
            </p>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                variant="default"
                onClick={handleImport}
                disabled={selectedQuestions?.length === 0}
                iconName="Download"
                iconPosition="left"
              >
                Import {selectedQuestions?.length > 0 ? `(${selectedQuestions?.length})` : ''}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionBankModal;