import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';


const ReviewSubmissionForm = ({ 
  personalData = {}, 
  academicData = {}, 
  documentsData = {}, 
  onSubmit, 
  onPrevious, 
  onEdit 
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [agreements, setAgreements] = useState({
    termsAccepted: false,
    dataProcessingConsent: false,
    informationAccuracy: false
  });
  const [errors, setErrors] = useState({});

  const handleAgreementChange = (field, checked) => {
    setAgreements(prev => ({ ...prev, [field]: checked }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateAgreements = () => {
    const newErrors = {};
    
    if (!agreements?.termsAccepted) {
      newErrors.termsAccepted = 'You must accept the terms and conditions';
    }
    if (!agreements?.dataProcessingConsent) {
      newErrors.dataProcessingConsent = 'Data processing consent is required';
    }
    if (!agreements?.informationAccuracy) {
      newErrors.informationAccuracy = 'You must confirm information accuracy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async () => {
    if (!validateAgreements()) return;

    setIsSubmitting(true);
    
    // Simulate submission process
    setTimeout(() => {
      const applicationData = {
        personal: personalData,
        academic: academicData,
        documents: documentsData,
        agreements: agreements,
        submittedAt: new Date()?.toISOString(),
        applicationId: `GOSHEN-${Date.now()}`
      };
      
      onSubmit(applicationData);
      setIsSubmitting(false);
    }, 2000);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not provided';
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getDocumentCount = () => {
    return Object.values(documentsData)?.filter(doc => doc !== null)?.length;
  };

  const getTotalDocuments = () => {
    return Object.keys(documentsData)?.length;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-2">Review & Submit Application</h2>
        <p className="text-sm font-body text-muted-foreground">
          Please review all information carefully before submitting your application. You can edit any section if needed.
        </p>
      </div>
      <div className="space-y-6">
        {/* Personal Information Summary */}
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-heading font-medium text-foreground flex items-center">
              <Icon name="User" size={20} className="mr-2" />
              Personal Information
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(1)}
              iconName="Edit"
              iconPosition="left"
            >
              Edit
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-foreground">Full Name:</span>
              <p className="text-muted-foreground">
                {personalData?.firstName} {personalData?.middleName} {personalData?.lastName}
              </p>
            </div>
            <div>
              <span className="font-medium text-foreground">Date of Birth:</span>
              <p className="text-muted-foreground">{formatDate(personalData?.dateOfBirth)}</p>
            </div>
            <div>
              <span className="font-medium text-foreground">Gender:</span>
              <p className="text-muted-foreground capitalize">{personalData?.gender || 'Not specified'}</p>
            </div>
            <div>
              <span className="font-medium text-foreground">Nationality:</span>
              <p className="text-muted-foreground capitalize">{personalData?.nationality || 'Not specified'}</p>
            </div>
            <div>
              <span className="font-medium text-foreground">Phone:</span>
              <p className="text-muted-foreground">{personalData?.phoneNumber || 'Not provided'}</p>
            </div>
            <div>
              <span className="font-medium text-foreground">Email:</span>
              <p className="text-muted-foreground">{personalData?.email || 'Not provided'}</p>
            </div>
            <div className="md:col-span-2">
              <span className="font-medium text-foreground">Emergency Contact:</span>
              <p className="text-muted-foreground">
                {personalData?.emergencyContactName} ({personalData?.emergencyContactRelationship}) - {personalData?.emergencyContactPhone}
              </p>
            </div>
          </div>
        </div>

        {/* Academic History Summary */}
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-heading font-medium text-foreground flex items-center">
              <Icon name="GraduationCap" size={20} className="mr-2" />
              Academic History
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(2)}
              iconName="Edit"
              iconPosition="left"
            >
              Edit
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-foreground">Previous School:</span>
              <p className="text-muted-foreground">{academicData?.previousSchoolName || 'Not provided'}</p>
            </div>
            <div>
              <span className="font-medium text-foreground">School Type:</span>
              <p className="text-muted-foreground capitalize">{academicData?.previousSchoolType || 'Not specified'}</p>
            </div>
            <div>
              <span className="font-medium text-foreground">Last Class:</span>
              <p className="text-muted-foreground uppercase">{academicData?.lastClassCompleted || 'Not specified'}</p>
            </div>
            <div>
              <span className="font-medium text-foreground">Year Completed:</span>
              <p className="text-muted-foreground">{academicData?.yearCompleted || 'Not provided'}</p>
            </div>
            <div>
              <span className="font-medium text-foreground">Intended Class:</span>
              <p className="text-muted-foreground uppercase">{academicData?.intendedClass || 'Not specified'}</p>
            </div>
            <div>
              <span className="font-medium text-foreground">JAMB Score:</span>
              <p className="text-muted-foreground">{academicData?.jambScore || 'Not provided'}</p>
            </div>
            {academicData?.subjects && academicData?.subjects?.length > 0 && (
              <div className="md:col-span-2">
                <span className="font-medium text-foreground">Preferred Subjects:</span>
                <p className="text-muted-foreground capitalize">
                  {academicData?.subjects?.join(', ')}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Documents Summary */}
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-heading font-medium text-foreground flex items-center">
              <Icon name="FileText" size={20} className="mr-2" />
              Documents ({getDocumentCount()}/{getTotalDocuments()})
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(3)}
              iconName="Edit"
              iconPosition="left"
            >
              Edit
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Object.entries(documentsData)?.map(([key, document]) => {
              const labels = {
                passportPhoto: 'Passport Photo',
                birthCertificate: 'Birth Certificate',
                previousSchoolCertificate: 'Previous School Certificate',
                waecCertificate: 'WAEC Certificate',
                necoCertificate: 'NECO Certificate',
                jambResult: 'JAMB Result',
                medicalReport: 'Medical Report',
                parentGuardianId: 'Parent/Guardian ID'
              };

              return (
                <div key={key} className="flex items-center justify-between p-2 bg-card rounded border">
                  <div className="flex items-center space-x-2">
                    {document ? (
                      <>
                        <Icon name="CheckCircle" size={16} className="text-success" />
                        <span className="text-sm font-body text-foreground">{labels?.[key]}</span>
                      </>
                    ) : (
                      <>
                        <Icon name="Circle" size={16} className="text-muted-foreground" />
                        <span className="text-sm font-body text-muted-foreground">{labels?.[key]}</span>
                      </>
                    )}
                  </div>
                  {document && (
                    <span className="text-xs text-muted-foreground">
                      {Math.round(document?.size / 1024)}KB
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Terms and Agreements */}
        <div className="bg-muted rounded-lg p-4">
          <h3 className="text-lg font-heading font-medium text-foreground mb-4 flex items-center">
            <Icon name="Shield" size={20} className="mr-2" />
            Terms & Agreements
          </h3>
          
          <div className="space-y-4">
            <Checkbox
              label="I accept the Terms and Conditions of GOSHEN PRINATH ACADEMY"
              description="I have read and agree to abide by the school's rules, regulations, and policies."
              checked={agreements?.termsAccepted}
              onChange={(e) => handleAgreementChange('termsAccepted', e?.target?.checked)}
              error={errors?.termsAccepted}
              required
            />

            <Checkbox
              label="I consent to data processing and storage"
              description="I agree to the collection, processing, and storage of my personal data for educational purposes."
              checked={agreements?.dataProcessingConsent}
              onChange={(e) => handleAgreementChange('dataProcessingConsent', e?.target?.checked)}
              error={errors?.dataProcessingConsent}
              required
            />

            <Checkbox
              label="I confirm the accuracy of all information provided"
              description="I certify that all information provided in this application is true and accurate to the best of my knowledge."
              checked={agreements?.informationAccuracy}
              onChange={(e) => handleAgreementChange('informationAccuracy', e?.target?.checked)}
              error={errors?.informationAccuracy}
              required
            />
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-warning/10 border border-warning rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="AlertTriangle" size={20} className="text-warning mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground mb-2">Important Notice</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Your application will be reviewed within 5-7 business days</li>
                <li>• You will receive an email confirmation with your application reference number</li>
                <li>• Ensure all contact information is accurate for communication</li>
                <li>• Additional documents may be requested during the review process</li>
                <li>• Application fees (if applicable) will be communicated separately</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-between items-center mt-8 pt-6 border-t border-border gap-4">
        <Button
          variant="outline"
          onClick={onPrevious}
          iconName="ChevronLeft"
          iconPosition="left"
          disabled={isSubmitting}
        >
          Previous
        </Button>

        <Button
          variant="default"
          onClick={handleSubmit}
          loading={isSubmitting}
          iconName="Send"
          iconPosition="right"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
        </Button>
      </div>
    </div>
  );
};

export default ReviewSubmissionForm;