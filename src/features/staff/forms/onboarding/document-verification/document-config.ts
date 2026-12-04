
import {
  type EducationApplicability,
  type DocumentsData,
  type DocumentSection,
  type FieldConfig,
  type DocumentFileMeta,
  type DocumentSlot,
  type DocumentSlotList,
} from './document-types';

import {
  ShieldCheck,
  MapPin,
  GraduationCap,
  BriefcaseBusiness,
} from 'lucide-react';

// --------------------------------------------------
// BUILD DOCUMENT SECTIONS
// --------------------------------------------------

export function buildDocumentSections(
  education: EducationApplicability = {}
): DocumentSection[] {
  const educationalFields: FieldConfig[] = [
    {
      id: 'class10Certificate',
      title: 'Class 10 Certificate / Marksheet',
      description: 'Upload your secondary school certificate or marksheet.',
      requirement: 'required',
    },
  ];

  // Add education documents only when applicable
  if (education.class12) {
    educationalFields.push({
      id: 'class12Certificate',
      title: 'Class 12 Certificate / Marksheet',
      description: 'Upload your higher secondary certificate or marksheet.',
      requirement: 'conditional',
      requirementLabel: 'COMPLETED',
    });
  }

  if (education.diploma) {
    educationalFields.push({
      id: 'diplomaCertificate',
      title: 'Diploma / ITI Certificate',
      description: 'Upload your diploma or ITI trade certificate.',
      requirement: 'conditional',
      requirementLabel: 'IF APPLICABLE',
    });
  }

  if (education.graduation) {
    educationalFields.push({
      id: 'graduationCertificate',
      title: 'Graduation Certificate',
      description: 'Upload your degree certificate or consolidated marksheet.',
      requirement: 'conditional',
      requirementLabel: 'IF COMPLETED',
    });
  }

  if (education.postGraduation) {
    educationalFields.push({
      id: 'postGraduationCertificate',
      title: 'Post-Graduation Certificate',
      description: 'Upload your postgraduate degree certificate or marksheet.',
      requirement: 'conditional',
      requirementLabel: 'IF COMPLETED',
    });
  }

  if (education.professional) {
    educationalFields.push({
      id: 'professionalCertificates',
      title: 'Professional Certificates',
      description: 'Upload certificates for the additional qualifications entered in Step 5.',
      requirement: 'conditional',
      requirementLabel: 'IF AVAILABLE',
      multiple: true,
      maxFiles: 10,
    });
  }

  // --------------------------------------------------
  // FOUR COMMON DOCUMENT SECTIONS
  // --------------------------------------------------

  const sections: DocumentSection[] = [
    {
      id: 'identity',
      title: 'Identity Verification',
      description: 'Upload your photograph and one government-issued identity proof.',
      icon: ShieldCheck,
      note: 'Aadhaar is not mandatory. You may use Voter ID, Passport or another approved government ID. If uploading Aadhaar, provide a masked copy.',
      fields: [
        {
          id: 'profilePhotograph',
          title: 'Recent Passport-size Photograph',
          description: 'Clear, recent photograph with a plain background.',
          requirement: 'required',
          accept: '.jpg,.jpeg,.png',
          imageOnly: true,
          sensitive: true,
        },
        {
          id: 'identityProof',
          title: 'Government-issued Identity Proof',
          description: 'Choose one approved identity document.',
          requirement: 'required',
          sensitive: true,
          typeKey: 'identityProofType',
        },
       
      ],
    },

    {
      id: 'address',
      title: 'Address Verification',
      description: 'Upload one approved document confirming your residential address.',
      icon: MapPin,
      fields: [
        {
          id: 'addressProof',
          title: 'Residential Address Proof',
          description: 'Aadhaar, Voter ID, Passport, utility bill or another approved address proof.',
          requirement: 'required',
          sensitive: true,
          typeKey: 'addressProofType',
        },
      ],
    },

    {
      id: 'education',
      title: 'Educational Documents',
      description: 'Upload documents corresponding to the qualifications entered in Step 5.',
      icon: GraduationCap,
      fields: [
        {
          id: 'class10Certificate',
          title: 'Class 10 Certificate',
          description: 'Upload your Secondary School / Class 10 marksheet or certificate.',
          requirement: 'required',
        },
        {
          id: 'class12Certificate',
          title: 'Class 12 Certificate',
          description: 'Upload your Senior Secondary / Class 12 marksheet or certificate.',
          requirement: 'conditional',
          requirementLabel: 'If completed',
        },
        {
          id: 'diplomaCertificate',
          title: 'Diploma / ITI Certificate',
          description: 'Upload your Diploma or ITI qualification certificate and marksheets.',
          requirement: 'conditional',
          requirementLabel: 'If applicable',
        },
        {
          id: 'graduationCertificate',
          title: 'Graduation Certificate',
          description: 'Upload your undergraduate degree certificate or final marksheet.',
          requirement: 'conditional',
          requirementLabel: 'If applicable',
        },
        {
          id: 'postGraduationCertificate',
          title: 'Post-Graduation Certificate',
          description: 'Upload your postgraduate degree certificate or final marksheet.',
          requirement: 'conditional',
          requirementLabel: 'If applicable',
        },
        {
          id: 'professionalCertificates',
          title: 'Professional Qualifications & Certifications',
          description: 'Upload certificates for additional qualifications, professional courses, or certifications entered in Step 5.',
          requirement: 'conditional',
          requirementLabel: 'If applicable',
          multiple: true,
          maxFiles: 10,
        },
      ]
    },

    {
      id: 'employment',
      title: 'Employment Documents',
      description: 'Upload official employment documents when they become available.',
      icon: BriefcaseBusiness,
      note: 'Appointment letters and employment agreements may be uploaded after registration.',
      fields: [
        {
          id: 'appointmentLetter',
          title: 'Appointment Letter',
          description: 'Signed official appointment letter.',
          requirement: 'optional',
        },
        {
          id: 'employmentAgreement',
          title: 'Employment Agreement',
          description: 'Signed employment agreement, if applicable.',
          requirement: 'optional',
        },
      ],
    },
  ];

  return sections;
}

// --------------------------------------------------
// CHECK WHETHER A DOCUMENT FIELD IS COMPLETE
// --------------------------------------------------

export function isFieldComplete(
  formData: DocumentsData,
  field: FieldConfig
): boolean {
  const value = formData[field.id];

  if (value === undefined || value === null) {
    return false;
  }

  const filled = Array.isArray(value)
    ? value.length > 0
    : Boolean(value);

  if (!filled) {
    return false;
  }

  // A document type must also be selected
  if (field.typeKey && !formData[field.typeKey]) {
    return false;
  }

  return true;
}

// --------------------------------------------------
// DOCUMENT SUMMARY
// --------------------------------------------------

export function getDocumentsSummary(
  formData: DocumentsData,
  education: EducationApplicability = {}
) {
  const sections = buildDocumentSections(education);

  const fields = sections.flatMap(
    (section) => section.fields
  );

  const requiredFields = fields.filter(
    (field) => field.requirement === 'required'
  );

  const missingRequired = requiredFields
    .filter((field) => !isFieldComplete(formData, field))
    .map((field) => field.title);

  // --------------------------------------------------
  // COLLECT UPLOADED DOCUMENTS
  // --------------------------------------------------

  const docs: {
    title: string;
    doc: DocumentFileMeta;
  }[] = [];

  fields.forEach((field) => {
    // Document type selectors are not uploaded files
    if (field.typeKey) return;

    const value = formData[field.id] as
      | DocumentSlot
      | DocumentSlotList;

    if (Array.isArray(value)) {
      value.forEach((doc, index) => {
        if (doc) {
          docs.push({
            title: `${field.title} ${index + 1}`,
            doc,
          });
        }
      });
    } else if (
      value &&
      typeof value === 'object' &&
      'id' in value
    ) {
      docs.push({
        title: field.title,
        doc: value as DocumentFileMeta,
      });
    }
  });

  // --------------------------------------------------
  // VERIFICATION STATUS
  // --------------------------------------------------

  const pending = docs.filter(
    (item) => item.doc.status === 'pending'
  );

  const verified = docs.filter(
    (item) => item.doc.status === 'verified'
  );

  const rejected = docs.filter(
    (item) => item.doc.status === 'rejected'
  );

  // --------------------------------------------------
  // SUMMARY RESULT
  // --------------------------------------------------

  return {
    docs,

    totalUploaded: docs.length,

    requiredTotal: requiredFields.length,

    requiredUploaded:
      requiredFields.length - missingRequired.length,

    missingRequired,

    pending,
    verified,
    rejected,

    isValid:
      missingRequired.length === 0 &&
      rejected.length === 0,
  };
}
