import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SuccessConfirmation = ({ applicationData = {} }) => {
  const handlePrintConfirmation = () => {
    window.print();
  };

  const handleGoToDashboard = () => {
    window.location.href = '/student-dashboard';
  };

  const handleGoToLogin = () => {
    window.location.href = '/login-authentication';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="CheckCircle" size={40} color="white" />
        </div>
        <h1 className="text-2xl font-heading font-bold text-foreground mb-2">
          Application Submitted Successfully!
        </h1>
        <p className="text-muted-foreground font-body">
          Thank you for applying to GOSHEN PRINATH ACADEMY. Your application has been received and is being processed.
        </p>
      </div>
      {/* Application Details Card */}
      <div className="bg-card border border-border rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-heading font-semibold text-foreground">Application Details</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrintConfirmation}
            iconName="Printer"
            iconPosition="left"
          >
            Print
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-3">
            <div>
              <span className="font-medium text-foreground">Application ID:</span>
              <p className="text-primary font-mono font-medium">
                {applicationData?.applicationId || 'GOSHEN-2025081210405321'}
              </p>
            </div>
            <div>
              <span className="font-medium text-foreground">Submitted On:</span>
              <p className="text-muted-foreground">
                {formatDate(applicationData?.submittedAt || new Date()?.toISOString())}
              </p>
            </div>
            <div>
              <span className="font-medium text-foreground">Applicant Name:</span>
              <p className="text-muted-foreground">
                {applicationData?.personal?.firstName} {applicationData?.personal?.lastName}
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <span className="font-medium text-foreground">Email:</span>
              <p className="text-muted-foreground">
                {applicationData?.personal?.email || 'Not provided'}
              </p>
            </div>
            <div>
              <span className="font-medium text-foreground">Phone:</span>
              <p className="text-muted-foreground">
                {applicationData?.personal?.phoneNumber || 'Not provided'}
              </p>
            </div>
            <div>
              <span className="font-medium text-foreground">Intended Class:</span>
              <p className="text-muted-foreground uppercase">
                {applicationData?.academic?.intendedClass || 'Not specified'}
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Next Steps */}
      <div className="bg-muted rounded-lg p-6 mb-6">
        <h3 className="text-lg font-heading font-medium text-foreground mb-4 flex items-center">
          <Icon name="Clock" size={20} className="mr-2" />
          What Happens Next?
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-bold text-primary-foreground">1</span>
            </div>
            <div>
              <h4 className="font-medium text-foreground">Application Review</h4>
              <p className="text-sm text-muted-foreground">
                Our admissions team will review your application within 5-7 business days.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-bold text-primary-foreground">2</span>
            </div>
            <div>
              <h4 className="font-medium text-foreground">Email Confirmation</h4>
              <p className="text-sm text-muted-foreground">
                You will receive an email with the review outcome and next steps.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-bold text-primary-foreground">3</span>
            </div>
            <div>
              <h4 className="font-medium text-foreground">Interview/Assessment</h4>
              <p className="text-sm text-muted-foreground">
                If selected, you may be invited for an interview or assessment.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-xs font-bold text-primary-foreground">4</span>
            </div>
            <div>
              <h4 className="font-medium text-foreground">Final Decision</h4>
              <p className="text-sm text-muted-foreground">
                You will receive the final admission decision and enrollment instructions.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Important Information */}
      <div className="bg-warning/10 border border-warning rounded-lg p-4 mb-6">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={20} className="text-warning mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-2">Important Information</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Keep your Application ID safe for future reference</li>
              <li>• Check your email regularly for updates</li>
              <li>• Ensure your phone is reachable for any urgent communication</li>
              <li>• Additional documents may be requested during review</li>
              <li>• Contact our admissions office if you need to update any information</li>
            </ul>
          </div>
        </div>
      </div>
      {/* Contact Information */}
      <div className="bg-card border border-border rounded-lg p-6 mb-8">
        <h3 className="text-lg font-heading font-medium text-foreground mb-4 flex items-center">
          <Icon name="Phone" size={20} className="mr-2" />
          Need Help?
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-foreground">Admissions Office:</span>
            <p className="text-muted-foreground">+234 803 123 4567</p>
          </div>
          <div>
            <span className="font-medium text-foreground">Email Support:</span>
            <p className="text-muted-foreground">admissions@goshenacademy.edu.ng</p>
          </div>
          <div>
            <span className="font-medium text-foreground">Office Hours:</span>
            <p className="text-muted-foreground">Monday - Friday, 8:00 AM - 5:00 PM</p>
          </div>
          <div>
            <span className="font-medium text-foreground">Location:</span>
            <p className="text-muted-foreground">GOSHEN PRINATH ACADEMY Campus</p>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
        <Button
          variant="outline"
          onClick={handleGoToLogin}
          iconName="LogIn"
          iconPosition="left"
        >
          Go to Login
        </Button>
        
        <Button
          variant="default"
          onClick={handleGoToDashboard}
          iconName="LayoutDashboard"
          iconPosition="left"
        >
          Student Dashboard
        </Button>
      </div>
    </div>
  );
};

export default SuccessConfirmation;