import React from 'react';
import Icon from '../../../components/AppIcon';

const RegistrationProgress = ({ currentStep = 1, totalSteps = 4 }) => {
  const steps = [
    { id: 1, label: 'Personal Info', icon: 'User' },
    { id: 2, label: 'Academic History', icon: 'GraduationCap' },
    { id: 3, label: 'Documents', icon: 'FileText' },
    { id: 4, label: 'Review', icon: 'CheckCircle' }
  ];

  const getStepStatus = (stepId) => {
    if (stepId < currentStep) return 'completed';
    if (stepId === currentStep) return 'active';
    return 'pending';
  };

  return (
    <div className="w-full bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between">
        {steps?.map((step, index) => {
          const status = getStepStatus(step?.id);
          const isLast = index === steps?.length - 1;

          return (
            <div key={step?.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                  status === 'completed' 
                    ? 'bg-success border-success text-success-foreground' 
                    : status === 'active' ?'bg-primary border-primary text-primary-foreground' :'bg-muted border-border text-muted-foreground'
                }`}>
                  {status === 'completed' ? (
                    <Icon name="Check" size={16} />
                  ) : (
                    <Icon name={step?.icon} size={16} />
                  )}
                </div>
                <span className={`mt-2 text-xs font-caption text-center ${
                  status === 'active' ? 'text-primary font-medium' : 'text-muted-foreground'
                }`}>
                  {step?.label}
                </span>
              </div>
              {!isLast && (
                <div className={`flex-1 h-0.5 mx-4 ${
                  status === 'completed' ? 'bg-success' : 'bg-border'
                }`} />
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-4 text-center">
        <p className="text-sm font-body text-muted-foreground">
          Step {currentStep} of {totalSteps}
        </p>
      </div>
    </div>
  );
};

export default RegistrationProgress;