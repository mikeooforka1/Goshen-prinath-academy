import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ExamConfigurationPanel = ({ 
  examData, 
  onExamDataChange, 
  onSaveExam,
  onPublishExam,
  isLoading = false 
}) => {
  const [activeSection, setActiveSection] = useState('basic');

  const subjectOptions = [
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'english', label: 'English Language' },
    { value: 'physics', label: 'Physics' },
    { value: 'chemistry', label: 'Chemistry' },
    { value: 'biology', label: 'Biology' },
    { value: 'geography', label: 'Geography' },
    { value: 'history', label: 'History' },
    { value: 'economics', label: 'Economics' }
  ];

  const classOptions = [
    { value: 'ss1', label: 'SS1 (Grade 10)' },
    { value: 'ss2', label: 'SS2 (Grade 11)' },
    { value: 'ss3', label: 'SS3 (Grade 12)' },
    { value: 'js1', label: 'JS1 (Grade 7)' },
    { value: 'js2', label: 'JS2 (Grade 8)' },
    { value: 'js3', label: 'JS3 (Grade 9)' }
  ];

  const difficultyOptions = [
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' }
  ];

  const handleInputChange = (field, value) => {
    onExamDataChange({
      ...examData,
      [field]: value
    });
  };

  const sections = [
    { id: 'basic', label: 'Basic Info', icon: 'FileText' },
    { id: 'settings', label: 'Settings', icon: 'Settings' },
    { id: 'schedule', label: 'Schedule', icon: 'Calendar' },
    { id: 'security', label: 'Security', icon: 'Shield' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="font-heading font-semibold text-lg text-foreground">
            Exam Configuration
          </h2>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onSaveExam}
              loading={isLoading}
              iconName="Save"
              iconPosition="left"
            >
              Save Draft
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={onPublishExam}
              loading={isLoading}
              iconName="Send"
              iconPosition="left"
            >
              Publish
            </Button>
          </div>
        </div>
      </div>
      {/* Section Tabs */}
      <div className="flex border-b border-border">
        {sections?.map((section) => (
          <button
            key={section?.id}
            onClick={() => setActiveSection(section?.id)}
            className={`flex items-center px-4 py-3 text-sm font-body border-b-2 transition-colors ${
              activeSection === section?.id
                ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <Icon name={section?.icon} size={16} className="mr-2" />
            <span className="hidden sm:inline">{section?.label}</span>
          </button>
        ))}
      </div>
      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {activeSection === 'basic' && (
          <div className="space-y-4">
            <Input
              label="Exam Title"
              type="text"
              placeholder="Enter exam title"
              value={examData?.title || ''}
              onChange={(e) => handleInputChange('title', e?.target?.value)}
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Subject"
                options={subjectOptions}
                value={examData?.subject || ''}
                onChange={(value) => handleInputChange('subject', value)}
                placeholder="Select subject"
                required
              />

              <Select
                label="Class"
                options={classOptions}
                value={examData?.class || ''}
                onChange={(value) => handleInputChange('class', value)}
                placeholder="Select class"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Duration (minutes)"
                type="number"
                placeholder="90"
                value={examData?.duration || ''}
                onChange={(e) => handleInputChange('duration', e?.target?.value)}
                min="1"
                max="300"
                required
              />

              <Select
                label="Difficulty Level"
                options={difficultyOptions}
                value={examData?.difficulty || ''}
                onChange={(value) => handleInputChange('difficulty', value)}
                placeholder="Select difficulty"
              />
            </div>

            <div>
              <label className="block text-sm font-body font-medium text-foreground mb-2">
                Instructions
              </label>
              <textarea
                className="w-full h-32 px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                placeholder="Enter exam instructions for students..."
                value={examData?.instructions || ''}
                onChange={(e) => handleInputChange('instructions', e?.target?.value)}
              />
            </div>
          </div>
        )}

        {activeSection === 'settings' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Total Marks"
                type="number"
                placeholder="100"
                value={examData?.totalMarks || ''}
                onChange={(e) => handleInputChange('totalMarks', e?.target?.value)}
                min="1"
                required
              />

              <Input
                label="Pass Marks"
                type="number"
                placeholder="40"
                value={examData?.passMarks || ''}
                onChange={(e) => handleInputChange('passMarks', e?.target?.value)}
                min="1"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Max Attempts"
                type="number"
                placeholder="1"
                value={examData?.maxAttempts || ''}
                onChange={(e) => handleInputChange('maxAttempts', e?.target?.value)}
                min="1"
                max="5"
              />

              <Select
                label="Question Order"
                options={[
                  { value: 'sequential', label: 'Sequential' },
                  { value: 'random', label: 'Random' }
                ]}
                value={examData?.questionOrder || 'sequential'}
                onChange={(value) => handleInputChange('questionOrder', value)}
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="font-body font-medium text-foreground">Show Results Immediately</p>
                  <p className="text-sm text-muted-foreground">Students can see results after submission</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={examData?.showResultsImmediately || false}
                    onChange={(e) => handleInputChange('showResultsImmediately', e?.target?.checked)}
                  />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-ring rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="font-body font-medium text-foreground">Allow Review</p>
                  <p className="text-sm text-muted-foreground">Students can review answers before submission</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={examData?.allowReview || false}
                    onChange={(e) => handleInputChange('allowReview', e?.target?.checked)}
                  />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-ring rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'schedule' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Start Date"
                type="datetime-local"
                value={examData?.startDate || ''}
                onChange={(e) => handleInputChange('startDate', e?.target?.value)}
                required
              />

              <Input
                label="End Date"
                type="datetime-local"
                value={examData?.endDate || ''}
                onChange={(e) => handleInputChange('endDate', e?.target?.value)}
                required
              />
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Info" size={16} className="text-primary" />
                <p className="font-body font-medium text-foreground">Schedule Information</p>
              </div>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Students will be able to access the exam during the specified time window</li>
                <li>• Exam will automatically become unavailable after the end date</li>
                <li>• Students will receive notifications 24 hours before the exam starts</li>
              </ul>
            </div>
          </div>
        )}

        {activeSection === 'security' && (
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="font-body font-medium text-foreground">Prevent Tab Switching</p>
                  <p className="text-sm text-muted-foreground">Warn students when they switch tabs</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={examData?.preventTabSwitching || false}
                    onChange={(e) => handleInputChange('preventTabSwitching', e?.target?.checked)}
                  />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-ring rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="font-body font-medium text-foreground">Disable Copy/Paste</p>
                  <p className="text-sm text-muted-foreground">Prevent copying exam content</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={examData?.disableCopyPaste || false}
                    onChange={(e) => handleInputChange('disableCopyPaste', e?.target?.checked)}
                  />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-ring rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="font-body font-medium text-foreground">Fullscreen Mode</p>
                  <p className="text-sm text-muted-foreground">Force fullscreen during exam</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={examData?.fullscreenMode || false}
                    onChange={(e) => handleInputChange('fullscreenMode', e?.target?.checked)}
                  />
                  <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-ring rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>

            <Input
              label="Maximum Tab Switch Warnings"
              type="number"
              placeholder="3"
              value={examData?.maxTabSwitchWarnings || ''}
              onChange={(e) => handleInputChange('maxTabSwitchWarnings', e?.target?.value)}
              min="1"
              max="10"
              description="Number of warnings before auto-submission"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ExamConfigurationPanel;