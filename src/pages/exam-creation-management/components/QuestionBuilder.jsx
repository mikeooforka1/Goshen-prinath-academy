import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';


const QuestionBuilder = ({ 
  questions = [], 
  onQuestionsChange, 
  onAddQuestion, 
  onDeleteQuestion,
  onImportQuestions 
}) => {
  const [activeQuestionType, setActiveQuestionType] = useState('multiple-choice');
  const [currentQuestion, setCurrentQuestion] = useState({
    type: 'multiple-choice',
    question: '',
    options: ['', '', '', ''],
    correctAnswer: '',
    points: 1,
    explanation: ''
  });

  const questionTypes = [
    { value: 'multiple-choice', label: 'Multiple Choice', icon: 'CheckCircle' },
    { value: 'true-false', label: 'True/False', icon: 'ToggleLeft' },
    { value: 'short-answer', label: 'Short Answer', icon: 'Edit3' },
    { value: 'essay', label: 'Essay', icon: 'FileText' }
  ];

  const handleQuestionChange = (field, value) => {
    setCurrentQuestion(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...currentQuestion?.options];
    newOptions[index] = value;
    setCurrentQuestion(prev => ({
      ...prev,
      options: newOptions
    }));
  };

  const addOption = () => {
    if (currentQuestion?.options?.length < 6) {
      setCurrentQuestion(prev => ({
        ...prev,
        options: [...prev?.options, '']
      }));
    }
  };

  const removeOption = (index) => {
    if (currentQuestion?.options?.length > 2) {
      const newOptions = currentQuestion?.options?.filter((_, i) => i !== index);
      setCurrentQuestion(prev => ({
        ...prev,
        options: newOptions
      }));
    }
  };

  const saveQuestion = () => {
    if (currentQuestion?.question?.trim()) {
      const questionToSave = {
        ...currentQuestion,
        id: Date.now(),
        type: activeQuestionType
      };
      onAddQuestion(questionToSave);
      
      // Reset form
      setCurrentQuestion({
        type: activeQuestionType,
        question: '',
        options: activeQuestionType === 'multiple-choice' ? ['', '', '', ''] : [],
        correctAnswer: '',
        points: 1,
        explanation: ''
      });
    }
  };

  const renderQuestionForm = () => {
    switch (activeQuestionType) {
      case 'multiple-choice':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-body font-medium text-foreground mb-2">
                Question Text
              </label>
              <textarea
                className="w-full h-24 px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                placeholder="Enter your question here..."
                value={currentQuestion?.question}
                onChange={(e) => handleQuestionChange('question', e?.target?.value)}
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-body font-medium text-foreground">
                  Answer Options
                </label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addOption}
                  iconName="Plus"
                  iconPosition="left"
                  disabled={currentQuestion?.options?.length >= 6}
                >
                  Add Option
                </Button>
              </div>
              
              <div className="space-y-2">
                {currentQuestion?.options?.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="correctAnswer"
                        value={index}
                        checked={currentQuestion?.correctAnswer === index?.toString()}
                        onChange={(e) => handleQuestionChange('correctAnswer', e?.target?.value)}
                        className="w-4 h-4 text-primary bg-input border-border focus:ring-ring focus:ring-2"
                      />
                    </div>
                    <div className="flex-1">
                      <Input
                        type="text"
                        placeholder={`Option ${String.fromCharCode(65 + index)}`}
                        value={option}
                        onChange={(e) => handleOptionChange(index, e?.target?.value)}
                      />
                    </div>
                    {currentQuestion?.options?.length > 2 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeOption(index)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Icon name="Trash2" size={16} />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'true-false':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-body font-medium text-foreground mb-2">
                Question Text
              </label>
              <textarea
                className="w-full h-24 px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                placeholder="Enter your true/false statement..."
                value={currentQuestion?.question}
                onChange={(e) => handleQuestionChange('question', e?.target?.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-body font-medium text-foreground mb-3">
                Correct Answer
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="trueFalseAnswer"
                    value="true"
                    checked={currentQuestion?.correctAnswer === 'true'}
                    onChange={(e) => handleQuestionChange('correctAnswer', e?.target?.value)}
                    className="w-4 h-4 text-primary bg-input border-border focus:ring-ring focus:ring-2"
                  />
                  <span className="text-sm font-body text-foreground">True</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="trueFalseAnswer"
                    value="false"
                    checked={currentQuestion?.correctAnswer === 'false'}
                    onChange={(e) => handleQuestionChange('correctAnswer', e?.target?.value)}
                    className="w-4 h-4 text-primary bg-input border-border focus:ring-ring focus:ring-2"
                  />
                  <span className="text-sm font-body text-foreground">False</span>
                </label>
              </div>
            </div>
          </div>
        );

      case 'short-answer':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-body font-medium text-foreground mb-2">
                Question Text
              </label>
              <textarea
                className="w-full h-24 px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                placeholder="Enter your question here..."
                value={currentQuestion?.question}
                onChange={(e) => handleQuestionChange('question', e?.target?.value)}
              />
            </div>
            <Input
              label="Sample Answer (for reference)"
              type="text"
              placeholder="Enter a sample correct answer..."
              value={currentQuestion?.correctAnswer}
              onChange={(e) => handleQuestionChange('correctAnswer', e?.target?.value)}
              description="This will help with manual grading"
            />
          </div>
        );

      case 'essay':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-body font-medium text-foreground mb-2">
                Question Text
              </label>
              <textarea
                className="w-full h-32 px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                placeholder="Enter your essay question here..."
                value={currentQuestion?.question}
                onChange={(e) => handleQuestionChange('question', e?.target?.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-body font-medium text-foreground mb-2">
                Grading Rubric (Optional)
              </label>
              <textarea
                className="w-full h-24 px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                placeholder="Enter grading criteria and expectations..."
                value={currentQuestion?.explanation}
                onChange={(e) => handleQuestionChange('explanation', e?.target?.value)}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="font-heading font-semibold text-lg text-foreground">
            Question Builder
          </h2>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onImportQuestions}
              iconName="Upload"
              iconPosition="left"
            >
              Import
            </Button>
            <span className="text-sm text-muted-foreground">
              {questions?.length} questions
            </span>
          </div>
        </div>
      </div>
      {/* Question Type Tabs */}
      <div className="flex border-b border-border overflow-x-auto">
        {questionTypes?.map((type) => (
          <button
            key={type?.value}
            onClick={() => {
              setActiveQuestionType(type?.value);
              setCurrentQuestion(prev => ({ ...prev, type: type?.value }));
            }}
            className={`flex items-center px-4 py-3 text-sm font-body border-b-2 transition-colors whitespace-nowrap ${
              activeQuestionType === type?.value
                ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <Icon name={type?.icon} size={16} className="mr-2" />
            {type?.label}
          </button>
        ))}
      </div>
      {/* Question Form */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-6">
          {renderQuestionForm()}

          {/* Common Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Points"
              type="number"
              placeholder="1"
              value={currentQuestion?.points}
              onChange={(e) => handleQuestionChange('points', parseInt(e?.target?.value) || 1)}
              min="1"
              max="100"
            />

            {activeQuestionType !== 'essay' && (
              <div>
                <label className="block text-sm font-body font-medium text-foreground mb-2">
                  Explanation (Optional)
                </label>
                <textarea
                  className="w-full h-20 px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                  placeholder="Explain the correct answer..."
                  value={currentQuestion?.explanation}
                  onChange={(e) => handleQuestionChange('explanation', e?.target?.value)}
                />
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-border">
            <Button
              variant="outline"
              onClick={() => setCurrentQuestion({
                type: activeQuestionType,
                question: '',
                options: activeQuestionType === 'multiple-choice' ? ['', '', '', ''] : [],
                correctAnswer: '',
                points: 1,
                explanation: ''
              })}
            >
              Clear
            </Button>
            <Button
              variant="default"
              onClick={saveQuestion}
              iconName="Plus"
              iconPosition="left"
              disabled={!currentQuestion?.question?.trim()}
            >
              Add Question
            </Button>
          </div>
        </div>
      </div>
      {/* Questions List */}
      {questions?.length > 0 && (
        <div className="border-t border-border p-4">
          <h3 className="font-body font-medium text-foreground mb-3">
            Added Questions ({questions?.length})
          </h3>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {questions?.map((question, index) => (
              <div key={question?.id} className="flex items-center justify-between p-2 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-mono text-muted-foreground">
                    Q{index + 1}
                  </span>
                  <span className="text-sm font-body text-foreground truncate max-w-xs">
                    {question?.question}
                  </span>
                  <span className="text-xs text-muted-foreground bg-background px-2 py-1 rounded">
                    {question?.points} pts
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDeleteQuestion(question?.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Icon name="Trash2" size={14} />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionBuilder;