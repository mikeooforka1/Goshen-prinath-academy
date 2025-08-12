import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const DocumentUploadForm = ({ data = {}, onUpdate, onNext, onPrevious, onSaveDraft }) => {
  const [formData, setFormData] = useState({
    passportPhoto: data?.passportPhoto || null,
    birthCertificate: data?.birthCertificate || null,
    previousSchoolCertificate: data?.previousSchoolCertificate || null,
    waecCertificate: data?.waecCertificate || null,
    necoCertificate: data?.necoCertificate || null,
    jambResult: data?.jambResult || null,
    medicalReport: data?.medicalReport || null,
    parentGuardianId: data?.parentGuardianId || null
  });

  const [uploadProgress, setUploadProgress] = useState({});
  const [errors, setErrors] = useState({});

  const documentTypes = [
    {
      key: 'passportPhoto',
      label: 'Passport Photograph',
      description: 'Recent passport-sized photograph (JPEG/PNG, max 2MB)',
      required: true,
      accept: 'image/*',
      maxSize: 2 * 1024 * 1024, // 2MB
      preview: true
    },
    {
      key: 'birthCertificate',
      label: 'Birth Certificate',
      description: 'Official birth certificate or age declaration (PDF/Image, max 5MB)',
      required: true,
      accept: '.pdf,image/*',
      maxSize: 5 * 1024 * 1024 // 5MB
    },
    {
      key: 'previousSchoolCertificate',
      label: 'Previous School Certificate',
      description: 'Certificate or testimonial from last school attended (PDF/Image, max 5MB)',
      required: true,
      accept: '.pdf,image/*',
      maxSize: 5 * 1024 * 1024
    },
    {
      key: 'waecCertificate',
      label: 'WAEC Certificate',
      description: 'WAEC certificate or result slip (PDF/Image, max 5MB)',
      required: false,
      accept: '.pdf,image/*',
      maxSize: 5 * 1024 * 1024
    },
    {
      key: 'necoCertificate',
      label: 'NECO Certificate',
      description: 'NECO certificate or result slip (PDF/Image, max 5MB)',
      required: false,
      accept: '.pdf,image/*',
      maxSize: 5 * 1024 * 1024
    },
    {
      key: 'jambResult',
      label: 'JAMB Result',
      description: 'JAMB UTME result slip (PDF/Image, max 5MB)',
      required: false,
      accept: '.pdf,image/*',
      maxSize: 5 * 1024 * 1024
    },
    {
      key: 'medicalReport',
      label: 'Medical Report',
      description: 'Recent medical fitness report (PDF/Image, max 5MB)',
      required: false,
      accept: '.pdf,image/*',
      maxSize: 5 * 1024 * 1024
    },
    {
      key: 'parentGuardianId',
      label: 'Parent/Guardian ID',
      description: 'Valid ID of parent or guardian (PDF/Image, max 5MB)',
      required: true,
      accept: '.pdf,image/*',
      maxSize: 5 * 1024 * 1024
    }
  ];

  const handleFileUpload = (documentKey, file) => {
    const documentType = documentTypes?.find(doc => doc?.key === documentKey);
    
    // Validate file size
    if (file?.size > documentType?.maxSize) {
      setErrors(prev => ({
        ...prev,
        [documentKey]: `File size must be less than ${Math.round(documentType?.maxSize / (1024 * 1024))}MB`
      }));
      return;
    }

    // Clear any existing errors
    setErrors(prev => ({ ...prev, [documentKey]: '' }));

    // Simulate upload progress
    setUploadProgress(prev => ({ ...prev, [documentKey]: 0 }));
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        const currentProgress = prev?.[documentKey] || 0;
        if (currentProgress >= 100) {
          clearInterval(interval);
          return prev;
        }
        return { ...prev, [documentKey]: currentProgress + 10 };
      });
    }, 100);

    // Simulate successful upload after 1 second
    setTimeout(() => {
      const fileData = {
        name: file?.name,
        size: file?.size,
        type: file?.type,
        url: URL.createObjectURL(file),
        uploadedAt: new Date()?.toISOString()
      };

      setFormData(prev => ({ ...prev, [documentKey]: fileData }));
      setUploadProgress(prev => ({ ...prev, [documentKey]: 100 }));
      onUpdate({ ...formData, [documentKey]: fileData });
    }, 1000);
  };

  const handleFileRemove = (documentKey) => {
    setFormData(prev => ({ ...prev, [documentKey]: null }));
    setUploadProgress(prev => ({ ...prev, [documentKey]: 0 }));
    onUpdate({ ...formData, [documentKey]: null });
  };

  const validateForm = () => {
    const newErrors = {};
    
    documentTypes?.forEach(docType => {
      if (docType?.required && !formData?.[docType?.key]) {
        newErrors[docType.key] = `${docType?.label} is required`;
      }
    });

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

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-2">Document Upload</h2>
        <p className="text-sm font-body text-muted-foreground">
          Upload all required documents. Ensure files are clear and readable. Supported formats: PDF, JPEG, PNG.
        </p>
      </div>
      <div className="space-y-6">
        {documentTypes?.map((docType) => {
          const file = formData?.[docType?.key];
          const progress = uploadProgress?.[docType?.key] || 0;
          const error = errors?.[docType?.key];
          const isUploading = progress > 0 && progress < 100;

          return (
            <div key={docType?.key} className="border border-border rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-foreground flex items-center">
                    {docType?.label}
                    {docType?.required && <span className="text-destructive ml-1">*</span>}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">{docType?.description}</p>
                </div>
              </div>
              {!file && !isUploading && (
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                  <Icon name="Upload" size={32} className="mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm font-body text-muted-foreground mb-3">
                    Drag and drop your file here, or click to browse
                  </p>
                  <input
                    type="file"
                    accept={docType?.accept}
                    onChange={(e) => {
                      const selectedFile = e?.target?.files?.[0];
                      if (selectedFile) {
                        handleFileUpload(docType?.key, selectedFile);
                      }
                    }}
                    className="hidden"
                    id={`file-${docType?.key}`}
                  />
                  <label htmlFor={`file-${docType?.key}`}>
                    <Button variant="outline" size="sm" asChild>
                      <span className="cursor-pointer">
                        <Icon name="FolderOpen" size={16} className="mr-2" />
                        Choose File
                      </span>
                    </Button>
                  </label>
                </div>
              )}
              {isUploading && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-body text-foreground">Uploading...</span>
                    <span className="text-sm font-mono text-muted-foreground">{progress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}
              {file && !isUploading && (
                <div className="flex items-center justify-between bg-muted rounded-lg p-3">
                  <div className="flex items-center space-x-3">
                    {docType?.preview && file?.type?.startsWith('image/') ? (
                      <Image
                        src={file?.url}
                        alt="Document preview"
                        className="w-12 h-12 object-cover rounded"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-primary rounded flex items-center justify-center">
                        <Icon name="FileText" size={20} color="white" />
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-body text-foreground">{file?.name}</p>
                      <p className="text-xs text-muted-foreground">{formatFileSize(file?.size)}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="CheckCircle" size={16} className="text-success" />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleFileRemove(docType?.key)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Icon name="Trash2" size={16} />
                    </Button>
                  </div>
                </div>
              )}
              {error && (
                <p className="text-sm text-destructive mt-2 flex items-center">
                  <Icon name="AlertCircle" size={14} className="mr-1" />
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>
      {/* Upload Guidelines */}
      <div className="mt-6 bg-muted rounded-lg p-4">
        <h3 className="text-sm font-medium text-foreground mb-2 flex items-center">
          <Icon name="Info" size={16} className="mr-2" />
          Upload Guidelines
        </h3>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• Ensure all documents are clear and readable</li>
          <li>• Maximum file size: 5MB for documents, 2MB for photos</li>
          <li>• Supported formats: PDF, JPEG, PNG</li>
          <li>• Scan documents in color when possible</li>
          <li>• Avoid blurry or rotated images</li>
        </ul>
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
          Next: Review
        </Button>
      </div>
    </div>
  );
};

export default DocumentUploadForm;