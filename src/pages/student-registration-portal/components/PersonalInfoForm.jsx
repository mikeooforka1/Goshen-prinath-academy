import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const PersonalInfoForm = ({ data = {}, onUpdate, onNext, onSaveDraft }) => {
  const [formData, setFormData] = useState({
    firstName: data?.firstName || '',
    lastName: data?.lastName || '',
    middleName: data?.middleName || '',
    dateOfBirth: data?.dateOfBirth || '',
    gender: data?.gender || '',
    nationality: data?.nationality || '',
    stateOfOrigin: data?.stateOfOrigin || '',
    localGovernment: data?.localGovernment || '',
    phoneNumber: data?.phoneNumber || '',
    email: data?.email || '',
    address: data?.address || '',
    emergencyContactName: data?.emergencyContactName || '',
    emergencyContactPhone: data?.emergencyContactPhone || '',
    emergencyContactRelationship: data?.emergencyContactRelationship || ''
  });

  const [errors, setErrors] = useState({});

  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' }
  ];

  const nationalityOptions = [
    { value: 'nigerian', label: 'Nigerian' },
    { value: 'ghanaian', label: 'Ghanaian' },
    { value: 'kenyan', label: 'Kenyan' },
    { value: 'south_african', label: 'South African' },
    { value: 'other', label: 'Other' }
  ];

  const relationshipOptions = [
    { value: 'parent', label: 'Parent' },
    { value: 'guardian', label: 'Guardian' },
    { value: 'sibling', label: 'Sibling' },
    { value: 'relative', label: 'Relative' },
    { value: 'family_friend', label: 'Family Friend' }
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

    if (!formData?.firstName?.trim()) newErrors.firstName = 'First name is required';
    if (!formData?.lastName?.trim()) newErrors.lastName = 'Last name is required';
    if (!formData?.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData?.gender) newErrors.gender = 'Gender is required';
    if (!formData?.nationality) newErrors.nationality = 'Nationality is required';
    if (!formData?.phoneNumber?.trim()) newErrors.phoneNumber = 'Phone number is required';
    if (!formData?.email?.trim()) newErrors.email = 'Email is required';
    if (!formData?.address?.trim()) newErrors.address = 'Address is required';
    if (!formData?.emergencyContactName?.trim()) newErrors.emergencyContactName = 'Emergency contact name is required';
    if (!formData?.emergencyContactPhone?.trim()) newErrors.emergencyContactPhone = 'Emergency contact phone is required';
    if (!formData?.emergencyContactRelationship) newErrors.emergencyContactRelationship = 'Relationship is required';

    // Email validation
    if (formData?.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation
    if (formData?.phoneNumber && !/^\+?[\d\s-()]{10,}$/?.test(formData?.phoneNumber)) {
      newErrors.phoneNumber = 'Please enter a valid phone number';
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
        <h2 className="text-xl font-heading font-semibold text-foreground mb-2">Personal Information</h2>
        <p className="text-sm font-body text-muted-foreground">
          Please provide your personal details accurately as they will appear on your student records.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Basic Information */}
        <div className="space-y-4">
          <Input
            label="First Name"
            type="text"
            placeholder="Enter your first name"
            value={formData?.firstName}
            onChange={(e) => handleInputChange('firstName', e?.target?.value)}
            error={errors?.firstName}
            required
          />

          <Input
            label="Last Name"
            type="text"
            placeholder="Enter your last name"
            value={formData?.lastName}
            onChange={(e) => handleInputChange('lastName', e?.target?.value)}
            error={errors?.lastName}
            required
          />

          <Input
            label="Middle Name"
            type="text"
            placeholder="Enter your middle name (optional)"
            value={formData?.middleName}
            onChange={(e) => handleInputChange('middleName', e?.target?.value)}
          />

          <Input
            label="Date of Birth"
            type="date"
            value={formData?.dateOfBirth}
            onChange={(e) => handleInputChange('dateOfBirth', e?.target?.value)}
            error={errors?.dateOfBirth}
            required
          />

          <Select
            label="Gender"
            options={genderOptions}
            value={formData?.gender}
            onChange={(value) => handleInputChange('gender', value)}
            error={errors?.gender}
            placeholder="Select your gender"
            required
          />

          <Select
            label="Nationality"
            options={nationalityOptions}
            value={formData?.nationality}
            onChange={(value) => handleInputChange('nationality', value)}
            error={errors?.nationality}
            placeholder="Select your nationality"
            searchable
            required
          />
        </div>

        {/* Contact Information */}
        <div className="space-y-4">
          <Input
            label="State of Origin"
            type="text"
            placeholder="Enter your state of origin"
            value={formData?.stateOfOrigin}
            onChange={(e) => handleInputChange('stateOfOrigin', e?.target?.value)}
          />

          <Input
            label="Local Government Area"
            type="text"
            placeholder="Enter your LGA"
            value={formData?.localGovernment}
            onChange={(e) => handleInputChange('localGovernment', e?.target?.value)}
          />

          <Input
            label="Phone Number"
            type="tel"
            placeholder="+234 800 123 4567"
            value={formData?.phoneNumber}
            onChange={(e) => handleInputChange('phoneNumber', e?.target?.value)}
            error={errors?.phoneNumber}
            required
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="your.email@example.com"
            value={formData?.email}
            onChange={(e) => handleInputChange('email', e?.target?.value)}
            error={errors?.email}
            required
          />

          <Input
            label="Home Address"
            type="text"
            placeholder="Enter your full address"
            value={formData?.address}
            onChange={(e) => handleInputChange('address', e?.target?.value)}
            error={errors?.address}
            required
          />
        </div>
      </div>
      {/* Emergency Contact */}
      <div className="mt-8">
        <h3 className="text-lg font-heading font-medium text-foreground mb-4">Emergency Contact</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Contact Name"
            type="text"
            placeholder="Full name of emergency contact"
            value={formData?.emergencyContactName}
            onChange={(e) => handleInputChange('emergencyContactName', e?.target?.value)}
            error={errors?.emergencyContactName}
            required
          />

          <Input
            label="Contact Phone"
            type="tel"
            placeholder="+234 800 123 4567"
            value={formData?.emergencyContactPhone}
            onChange={(e) => handleInputChange('emergencyContactPhone', e?.target?.value)}
            error={errors?.emergencyContactPhone}
            required
          />

          <Select
            label="Relationship"
            options={relationshipOptions}
            value={formData?.emergencyContactRelationship}
            onChange={(value) => handleInputChange('emergencyContactRelationship', value)}
            error={errors?.emergencyContactRelationship}
            placeholder="Select relationship"
            required
          />
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-between items-center mt-8 pt-6 border-t border-border gap-4">
        <Button
          variant="outline"
          onClick={handleSaveDraft}
          iconName="Save"
          iconPosition="left"
        >
          Save Draft
        </Button>

        <Button
          variant="default"
          onClick={handleNext}
          iconName="ChevronRight"
          iconPosition="right"
        >
          Next: Academic History
        </Button>
      </div>
    </div>
  );
};

export default PersonalInfoForm;