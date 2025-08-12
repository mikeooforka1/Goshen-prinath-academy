import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const AcademicHistoryForm = ({ data = {}, onUpdate, onNext, onPrevious, onSaveDraft }) => {
  const [formData, setFormData] = useState({
    previousSchoolName: data?.previousSchoolName || '',
    previousSchoolAddress: data?.previousSchoolAddress || '',
    previousSchoolType: data?.previousSchoolType || '',
    lastClassCompleted: data?.lastClassCompleted || '',
    yearCompleted: data?.yearCompleted || '',
    examsTaken: data?.examsTaken || [],
    waecResults: data?.waecResults || '',
    necoResults: data?.necoResults || '',
    jambScore: data?.jambScore || '',
    intendedClass: data?.intendedClass || '',
    subjects: data?.subjects || [],
    previousGPA: data?.previousGPA || '',
    academicAchievements: data?.academicAchievements || ''
  });

  const [errors, setErrors] = useState({});

  const schoolTypeOptions = [
    { value: 'public', label: 'Public School' },
    { value: 'private', label: 'Private School' },
    { value: 'federal', label: 'Federal Government School' },
    { value: 'state', label: 'State Government School' },
    { value: 'missionary', label: 'Missionary School' }
  ];

  const classOptions = [
    { value: 'jss1', label: 'JSS 1' },
    { value: 'jss2', label: 'JSS 2' },
    { value: 'jss3', label: 'JSS 3' },
    { value: 'ss1', label: 'SS 1' },
    { value: 'ss2', label: 'SS 2' },
    { value: 'ss3', label: 'SS 3' }
  ];

  const examOptions = [
    { value: 'waec', label: 'WAEC' },
    { value: 'neco', label: 'NECO' },
    { value: 'jamb', label: 'JAMB' },
    { value: 'bece', label: 'BECE' }
  ];

  const subjectOptions = [
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'english', label: 'English Language' },
    { value: 'physics', label: 'Physics' },
    { value: 'chemistry', label: 'Chemistry' },
    { value: 'biology', label: 'Biology' },
    { value: 'economics', label: 'Economics' },
    { value: 'government', label: 'Government' },
    { value: 'literature', label: 'Literature in English' },
    { value: 'geography', label: 'Geography' },
    { value: 'history', label: 'History' },
    { value: 'commerce', label: 'Commerce' },
    { value: 'accounting', label: 'Accounting' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
    onUpdate({ ...formData, [field]: value });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.previousSchoolName?.trim()) newErrors.previousSchoolName = 'Previous school name is required';
    if (!formData?.previousSchoolAddress?.trim()) newErrors.previousSchoolAddress = 'School address is required';
    if (!formData?.previousSchoolType) newErrors.previousSchoolType = 'School type is required';
    if (!formData?.lastClassCompleted) newErrors.lastClassCompleted = 'Last class completed is required';
    if (!formData?.yearCompleted) newErrors.yearCompleted = 'Year completed is required';
    if (!formData?.intendedClass) newErrors.intendedClass = 'Intended class is required';

    // Year validation
    const currentYear = new Date()?.getFullYear();
    if (formData?.yearCompleted && (formData?.yearCompleted < 2010 || formData?.yearCompleted > currentYear)) {
      newErrors.yearCompleted = `Year must be between 2010 and ${currentYear}`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      onNext();
    }
  };

  const handleSaveDraft = () => {
    onSaveDraft(formData);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-2">Academic History</h2>
        <p className="text-sm font-body text-muted-foreground">
          Provide details about your previous educational background and academic achievements.
        </p>
      </div>
      <div className="space-y-6">
        {/* Previous School Information */}
        <div className="bg-muted rounded-lg p-4">
          <h3 className="text-lg font-heading font-medium text-foreground mb-4 flex items-center">
            <Icon name="School" size={20} className="mr-2" />
            Previous School Details
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="School Name"
              type="text"
              placeholder="Enter your previous school name"
              value={formData?.previousSchoolName}
              onChange={(e) => handleInputChange('previousSchoolName', e?.target?.value)}
              error={errors?.previousSchoolName}
              required
            />

            <Select
              label="School Type"
              options={schoolTypeOptions}
              value={formData?.previousSchoolType}
              onChange={(value) => handleInputChange('previousSchoolType', value)}
              error={errors?.previousSchoolType}
              placeholder="Select school type"
              required
            />

            <div className="md:col-span-2">
              <Input
                label="School Address"
                type="text"
                placeholder="Enter complete school address"
                value={formData?.previousSchoolAddress}
                onChange={(e) => handleInputChange('previousSchoolAddress', e?.target?.value)}
                error={errors?.previousSchoolAddress}
                required
              />
            </div>
          </div>
        </div>

        {/* Academic Progress */}
        <div className="bg-muted rounded-lg p-4">
          <h3 className="text-lg font-heading font-medium text-foreground mb-4 flex items-center">
            <Icon name="GraduationCap" size={20} className="mr-2" />
            Academic Progress
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              label="Last Class Completed"
              options={classOptions}
              value={formData?.lastClassCompleted}
              onChange={(value) => handleInputChange('lastClassCompleted', value)}
              error={errors?.lastClassCompleted}
              placeholder="Select class"
              required
            />

            <Input
              label="Year Completed"
              type="number"
              placeholder="2023"
              min="2010"
              max={new Date()?.getFullYear()}
              value={formData?.yearCompleted}
              onChange={(e) => handleInputChange('yearCompleted', e?.target?.value)}
              error={errors?.yearCompleted}
              required
            />

            <Select
              label="Intended Class"
              options={classOptions}
              value={formData?.intendedClass}
              onChange={(value) => handleInputChange('intendedClass', value)}
              error={errors?.intendedClass}
              placeholder="Select intended class"
              required
            />
          </div>

          <div className="mt-4">
            <Select
              label="Preferred Subjects"
              options={subjectOptions}
              value={formData?.subjects}
              onChange={(value) => handleInputChange('subjects', value)}
              placeholder="Select your preferred subjects"
              multiple
              searchable
              description="Choose subjects you wish to study (you can select multiple)"
            />
          </div>
        </div>

        {/* Examination Records */}
        <div className="bg-muted rounded-lg p-4">
          <h3 className="text-lg font-heading font-medium text-foreground mb-4 flex items-center">
            <Icon name="FileText" size={20} className="mr-2" />
            Examination Records
          </h3>
          
          <div className="space-y-4">
            <Select
              label="Examinations Taken"
              options={examOptions}
              value={formData?.examsTaken}
              onChange={(value) => handleInputChange('examsTaken', value)}
              placeholder="Select examinations you have taken"
              multiple
              description="Select all examinations you have attempted"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="WAEC Results"
                type="text"
                placeholder="e.g., 5 credits including Maths & English"
                value={formData?.waecResults}
                onChange={(e) => handleInputChange('waecResults', e?.target?.value)}
                description="Brief summary of WAEC performance"
              />

              <Input
                label="NECO Results"
                type="text"
                placeholder="e.g., 6 credits"
                value={formData?.necoResults}
                onChange={(e) => handleInputChange('necoResults', e?.target?.value)}
                description="Brief summary of NECO performance"
              />

              <Input
                label="JAMB Score"
                type="number"
                placeholder="280"
                min="0"
                max="400"
                value={formData?.jambScore}
                onChange={(e) => handleInputChange('jambScore', e?.target?.value)}
                description="JAMB UTME score (if applicable)"
              />
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="space-y-4">
          <Input
            label="Previous GPA/Average"
            type="text"
            placeholder="e.g., 3.5/4.0 or 85%"
            value={formData?.previousGPA}
            onChange={(e) => handleInputChange('previousGPA', e?.target?.value)}
            description="Your academic average from previous school"
          />

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Academic Achievements
            </label>
            <textarea
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
              rows="4"
              placeholder="List any academic awards, competitions won, or notable achievements..."
              value={formData?.academicAchievements}
              onChange={(e) => handleInputChange('academicAchievements', e?.target?.value)}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Include any awards, scholarships, or recognition received
            </p>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-between items-center mt-8 pt-6 border-t border-border gap-4">
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={onPrevious}
            iconName="ChevronLeft"
            iconPosition="left"
          >
            Previous
          </Button>
          
          <Button
            variant="outline"
            onClick={handleSaveDraft}
            iconName="Save"
            iconPosition="left"
          >
            Save Draft
          </Button>
        </div>

        <Button
          variant="default"
          onClick={handleNext}
          iconName="ChevronRight"
          iconPosition="right"
        >
          Next: Documents
        </Button>
      </div>
    </div>
  );
};

export default AcademicHistoryForm;