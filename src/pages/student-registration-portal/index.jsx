import React, { useState, useEffect } from 'react';
import RoleBasedHeader from '../../components/ui/RoleBasedHeader';






import SuccessConfirmation from './components/SuccessConfirmation';



const StudentRegistrationPortal = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [applicationData, setApplicationData] = useState(null);
  const [formData, setFormData] = useState({
    personal: {},
    academic: {},
    documents: {}
  });
  const [savedDraft, setSavedDraft] = useState(null);

  // Load saved draft on component mount
  useEffect(() => {
    const draft = localStorage.getItem('goshen-registration-draft');
    if (draft) {
      try {
        const parsedDraft = JSON.parse(draft);
        setSavedDraft(parsedDraft);
        setFormData(parsedDraft?.formData || { personal: {}, academic: {}, documents: {} });
        setCurrentStep(parsedDraft?.currentStep || 1);
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  }, []);

  const breadcrumbItems = [
    { label: 'Registration Portal', path: '/student-registration-portal' }
  ];

  const handleStepUpdate = (step, data) => {
    const updatedFormData = { ...formData, [step]: { ...formData?.[step], ...data } };
    setFormData(updatedFormData);
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleEditStep = (step) => {
    setCurrentStep(step);
  };

  const handleSaveDraft = (stepData = null) => {
    const draftData = {
      formData: stepData ? { ...formData, [getCurrentStepKey()]: stepData } : formData,
      currentStep,
      savedAt: new Date()?.toISOString()
    };

    localStorage.setItem('goshen-registration-draft', JSON.stringify(draftData));
    setSavedDraft(draftData);
    
    // Show success message (you could implement a toast notification here)
    alert('Draft saved successfully!');
  };

  const handleSubmitApplication = (applicationData) => {
    // Clear saved draft
    localStorage.removeItem('goshen-registration-draft');
    setSavedDraft(null);
    
    setApplicationData(applicationData);
    setIsSubmitted(true);
  };

  const getCurrentStepKey = () => {
    const stepKeys = { 1: 'personal', 2: 'academic', 3: 'documents', 4: 'review' };
    return stepKeys?.[currentStep];
  };

  const handleStartNewApplication = () => {
    setCurrentStep(1);
    setIsSubmitted(false);
    setApplicationData(null);
    setFormData({ personal: {}, academic: {}, documents: {} });
    localStorage.removeItem('goshen-registration-draft');
    setSavedDraft(null);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <RoleBasedHeader 
          userRole="student" 
          userName="Applicant"
          notifications={0}
        />
        
        <main className="pt-16 pb-20 lg:pb-8">
          <div className="container mx-auto px-4 py-8">
            <SuccessConfirmation applicationData={applicationData} />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedHeader 
        userRole="student" 
        userName="Applicant"
        notifications={0}
        onToggleSidebar={() => {}}
      />
      <main className="pt-16 pb-20 lg:pb-8">
        <div className="container mx-auto px-4 py-8">
          <SuccessConfirmation applicationData={applicationData} />
        </div>
      </main>
    </div>
  );
};

export default StudentRegistrationPortal;