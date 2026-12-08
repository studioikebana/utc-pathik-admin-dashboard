import {
  createStaff,
  getStaffRoles,
  uploadStaffDocument,
  saveStaffApplicationStep,
  type CreateStaffPayload,
  type StaffRoleOption,
  type StaffDocumentType,
  type StaffApplicationResponse,
  type StaffApplicationStep,
  createStaffApplication,
  getStaffApplication,
  type StaffApplicationDetails,
} from '../services/staff.service';
import {
  Navigate,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  UserRound,
} from 'lucide-react';

import { ADDABLE_STAFF_ROLES } from '../data/staff-roles.data';
import type { StaffRole } from '../types/staff.types';

import PersonalInformationForm, {
  type PersonalInformationData,
} from '../forms/onboarding/PersonalInformationForm';

import ContactInformationForm, {
  type ContactInformationData,
  validateContactInformation,
} from '../forms/onboarding/ContactInformationForm';

import AddressInformationForm, {
  type AddressInformationData,
  validateAddressInformation,
} from '../forms/onboarding/AddressInformationForm';

import EmploymentInformationForm, {
  type EmploymentInformationData,
  validateEmploymentInformation,
} from '../forms/onboarding/EmploymentInformationForm';

import EducationalInformationForm, {
  initialEducationalInformation,
  validateEducationalInformation,
  type EducationalInformationData,
} from '../forms/onboarding/EducationalInformationForm';

import {
  createInitialDocumentsData,
  type DocumentsData,
  type DocumentKey,
  type EducationApplicability,
  type DocumentFileMeta,
} from '../forms/onboarding/document-verification/document-types';

import {
  getDocumentsSummary,
} from '../forms/onboarding/document-verification/document-config';

import DocumentsForm from '../forms/onboarding/document-verification/DocumentsVerificationForm';
import ConfirmationForm from '../forms/onboarding/ConfirmationForm';
import { useState, useRef, useEffect } from 'react';


// --------------------------------------------------
// REGISTRATION STEPS
// --------------------------------------------------
const IDENTITY_PROOF_API_MAP: Record<string, string> = {
  'Aadhaar Card (masked)': 'AADHAAR',
  'Voter ID': 'VOTER_ID',
  Passport: 'PASSPORT',
  'Driving Licence': 'DRIVING_LICENCE',
  'Other Approved Government ID': 'OTHER_GOVERNMENT_ID',
};

const ADDRESS_PROOF_API_MAP: Record<string, string> = {
  'Aadhaar Card (masked)': 'AADHAAR',
  'Voter ID': 'VOTER_ID',
  Passport: 'PASSPORT',
  'Utility Bill (Electricity / Water / Gas)': 'UTILITY_BILL',
  'Registered Rent Agreement': 'RENT_AGREEMENT',
  'Other Approved Address Proof': 'OTHER_ADDRESS_PROOF',
};

type UploadableDocument = {
  key: DocumentKey;
  documentType: StaffDocumentType;
  doc: DocumentFileMeta;
  slotKey?: string;
};

function getUploadableDocuments(
  documents: DocumentsData,
): UploadableDocument[] {
  const uploads: UploadableDocument[] = [];

  const addDocument = (
    key: DocumentKey,
    documentType: StaffDocumentType,
    doc: DocumentFileMeta | null,
  ) => {
    if (doc?.file) {
      uploads.push({ key, documentType, doc });
    }
  };

  addDocument('profilePhotograph', 'PROFILE_PHOTOGRAPH', documents.profilePhotograph);
  addDocument('identityProof', 'IDENTITY_PROOF', documents.identityProof);
  addDocument('addressProof', 'ADDRESS_PROOF', documents.addressProof);
  addDocument('class10Certificate', 'CLASS_10_CERTIFICATE', documents.class10Certificate);
  addDocument('class12Certificate', 'CLASS_12_CERTIFICATE', documents.class12Certificate);
  addDocument('diplomaCertificate', 'DIPLOMA_CERTIFICATE', documents.diplomaCertificate);
  addDocument('graduationCertificate', 'GRADUATION_CERTIFICATE', documents.graduationCertificate);
  addDocument('postGraduationCertificate', 'POST_GRADUATION_CERTIFICATE', documents.postGraduationCertificate);
  addDocument('appointmentLetter', 'APPOINTMENT_LETTER', documents.appointmentLetter);
  addDocument('employmentAgreement', 'EMPLOYMENT_AGREEMENT', documents.employmentAgreement);

  documents.professionalCertificates.forEach((doc) => {
    if (doc.file) {
      uploads.push({
        key: 'professionalCertificates',
        documentType: 'PROFESSIONAL_CERTIFICATE',
        doc,
        slotKey: `PROFESSIONAL_CERTIFICATE_${doc.id}`,
      });
    }
  });

  return uploads;
}
const registrationSteps = [
  {
    key: 'personal',
    title: 'Personal Information',
    icon: UserRound,
  },
  {
    key: 'contact',
    title: 'Contact Information',
    icon: UserRound,
  },
  {
    key: 'address',
    title: 'Address Information',
    icon: UserRound,
  },
  {
    key: 'employment',
    title: 'Employment Information',
    icon: UserRound,
  },
  {
    key: 'education',
    title: 'Educational Information',
    icon: UserRound,
  },
  {
    key: 'documents',
    title: "Document Upload",
    icon: UserRound,
  },

  {
    key: 'confirmation',
    title: 'Review & Confirm',
    icon: Check,
  },
] as const;

// --------------------------------------------------
// INITIAL FORM DATA
// --------------------------------------------------

const initialPersonalInformation: PersonalInformationData = {
  staffRole: '',
  firstName: '',
  middleName: '',
  lastName: '',
  fatherName: '',
  motherName: '',
  gender: '',
  dateOfBirth: '',
  bloodGroup: '',
  maritalStatus: '',
  nationality: 'Indian',
};

const initialContactInformation: ContactInformationData = {
  officialEmail: '',
  personalEmail: '',
  mobileNumber: '',
  alternateMobileNumber: '',
  emergencyContactName: '',
  emergencyContactNumber: '',
  emergencyContactRelationship: '',
};

const initialAddressInformation: AddressInformationData = {
  currentHouseFlat: '',
  currentStreet: '',
  currentLandmark: '',
  currentCity: '',
  currentDistrict: '',
  currentState: '',
  currentPincode: '',
  currentCountry: 'India',

  sameAsCurrentAddress: false,

  permanentHouseFlat: '',
  permanentStreet: '',
  permanentLandmark: '',
  permanentCity: '',
  permanentDistrict: '',
  permanentState: '',
  permanentPincode: '',
  permanentCountry: 'India',
};

const initialEmploymentInformation: EmploymentInformationData = {
  employeeId: '',
  staffRole: '',
  designation: '',
  department: '',
  employmentType: '',
  employmentStatus: 'ACTIVE',
  joiningDate: '',
  workLocationType: '',
  assignedLocation: '',
  otherLocationName: '',
};



// --------------------------------------------------
// PAGE
// --------------------------------------------------

function AddStaffPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const applicationId = searchParams.get('applicationId');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registeredStaff, setRegisteredStaff] = useState<{
    id: string;
    employeeId: string;
    officialEmail: string;
    activationEmailSent: boolean;
  } | null>(null);

  const [submissionError, setSubmissionError] = useState('');
  const successfulDocumentUploads = useRef<Set<string>>(new Set());
  const selectedRole = location.state?.role as
    | StaffRole
    | undefined;

  const [currentStep, setCurrentStep] = useState(0);
  const [application, setApplication] =
    useState<StaffApplicationResponse | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');


  const [isCreatingApplication, setIsCreatingApplication] =
    useState(true);

  const [applicationError, setApplicationError] = useState('');
  // --------------------------------------------------
  // PERSONAL INFORMATION
  // --------------------------------------------------

  const [personalData, setPersonalData] =
  useState<PersonalInformationData>({
    ...initialPersonalInformation,
    staffRole: selectedRole ?? '',
  });

  const [personalErrors, setPersonalErrors] = useState<string[]>([]);

  // --------------------------------------------------
  // CONTACT INFORMATION
  // --------------------------------------------------

  const [contactData, setContactData] =
    useState<ContactInformationData>(initialContactInformation);

  const [contactAttempted, setContactAttempted] = useState(false);

  // --------------------------------------------------
  // ADDRESS INFORMATION
  // --------------------------------------------------

  const [addressData, setAddressData] =
    useState<AddressInformationData>(initialAddressInformation);

  const [addressAttempted, setAddressAttempted] = useState(false);

  // --------------------------------------------------
  // EMPLOYMENT INFORMATION
  // --------------------------------------------------

  const [employmentData, setEmploymentData] =
  useState<EmploymentInformationData>(initialEmploymentInformation);
  const [staffRoles, setStaffRoles] = useState<StaffRoleOption[]>([]);
  const [isLoadingStaffRoles, setIsLoadingStaffRoles] = useState(false);
  const [staffRoleLoadError, setStaffRoleLoadError] = useState('');

  useEffect(() => {
    let isMounted = true;
  
    const initializeApplication = async () => {
      if (!applicationId) {
        setApplication(null);
        setApplicationError('');
        setIsCreatingApplication(false);
        return;
      }
  
      try {
        setIsCreatingApplication(true);
        setApplicationError('');
  
        const response = await getStaffApplication(applicationId);
  
        if (response.status !== 'IN_PROGRESS') {
          throw new Error('This application is no longer in progress.');
        }
  
        if (!isMounted) return;
  
        setApplication(response);
        setCurrentStep(response.currentStep - 1);
  
        const draft = response.draftData;
  
        if (draft.personal) {
          setPersonalData({
            ...initialPersonalInformation,
            ...(draft.personal as PersonalInformationData),
          });
        }
  
        if (draft.contact) {
          setContactData({
            ...initialContactInformation,
            ...(draft.contact as ContactInformationData),
          });
        }
  
        if (draft.address) {
          setAddressData({
            ...initialAddressInformation,
            ...(draft.address as AddressInformationData),
          });
        }
  
        if (draft.employment) {
          setEmploymentData({
            ...initialEmploymentInformation,
            ...(draft.employment as EmploymentInformationData),
          });
        }
  
        if (draft.education) {
          setEducationData(
            draft.education as EducationalInformationData,
          );
        }
  
        if (draft.documents) {
          setDocumentsData(draft.documents as DocumentsData);
        }
      } catch (error) {
        console.error('Failed to initialize staff application:', error);
  
        if (isMounted) {
          setApplicationError(
            'Unable to load the staff application. Please try again.',
          );
        }
      } finally {
        if (isMounted) {
          setIsCreatingApplication(false);
        }
      }
    };
  
    void initializeApplication();
  
    return () => {
      isMounted = false;
    };
  }, [applicationId]);
  


  useEffect(() => {
    let isMounted = true;

    const loadStaffRoles = async () => {
      try {
        setIsLoadingStaffRoles(true);
        setStaffRoleLoadError('');

        const roles = await getStaffRoles();

        if (isMounted) {
          setStaffRoles(roles);
        }
      } catch (error) {
        console.error('Failed to load staff roles:', error);

        if (isMounted) {
          setStaffRoleLoadError(
            'Unable to verify the selected staff role. Please try again.'
          );
        }
      } finally {
        if (isMounted) {
          setIsLoadingStaffRoles(false);
        }
      }
    };

    loadStaffRoles();

    return () => {
      isMounted = false;
    };
  }, []);
  const [employmentAttempted, setEmploymentAttempted] = useState(false);

  // --------------------------------------------------
  // EDUCATIONAL INFORMATION
  // --------------------------------------------------

  const [educationData, setEducationData] =
    useState<EducationalInformationData>(
      initialEducationalInformation
    );

  const [educationAttempted, setEducationAttempted] = useState(false);

  // --------------------------------------------------
  // DOCUMENT INFORMATION
  // --------------------------------------------------

  const [documentsData, setDocumentsData] =
    useState<DocumentsData>(createInitialDocumentsData());

  const updateDocumentsForm = (
    field: DocumentKey,
    value: any
  ) => {
    setDocumentsData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };



  // --------------------------------------------------
  // EDUCATION APPLICABILITY
  // Determines which education documents are displayed
  // --------------------------------------------------

  const educationApplicability: EducationApplicability = {
    class12: Boolean(
      educationData.seniorSecondaryEducation?.passingYear
    ),

    diploma: Boolean(
      educationData.diplomaIti?.enabled
    ),

    graduation: Boolean(
      educationData.undergraduate?.enabled
    ),

    postGraduation: Boolean(
      educationData.postgraduate?.enabled
    ),

    professional:
      (educationData.otherQualifications?.length ?? 0) > 0,
  };

  // --------------------------------------------------
  // ROLE VALIDATION
  // --------------------------------------------------
  // --------------------------------------------------
  // ROLE VALIDATION
  // --------------------------------------------------

  const roleToMatch = personalData.staffRole;

  const isValidRole = applicationId
    ? Boolean(roleToMatch)
    : ADDABLE_STAFF_ROLES.some(
      (item) => item.value === selectedRole,
    );

  if (!applicationId && !isValidRole) {
    return <Navigate to="/staff" replace />;
  }

  const activeStep = registrationSteps[currentStep];

  const selectedBackendRole = staffRoles.find((role) => {
    const savedRole = String(roleToMatch ?? '').trim().toLowerCase();

    return (
      role.name.trim().toLowerCase() === savedRole ||
      role.id.trim().toLowerCase() === savedRole ||
      role.code?.trim().toLowerCase() === savedRole
    );
  });

  const ActiveIcon = activeStep.icon;

  // --------------------------------------------------
  // FORM UPDATE HANDLERS
  // --------------------------------------------------

  const updatePersonalForm = (
    field: keyof PersonalInformationData,
    value: string | File | null
  ) => {
    setPersonalData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setPersonalErrors((previous) =>
      previous.filter((error) => error !== field)
    );
  };

  const updateContactForm = (
    field: keyof ContactInformationData,
    value: string
  ) => {
    setContactData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const updateAddressForm = (
    field: keyof AddressInformationData,
    value: string | boolean
  ) => {
    setAddressData((previous) => {
      const updated = {
        ...previous,
        [field]: value,
      };

      if (
        field === 'sameAsCurrentAddress' &&
        value === true
      ) {
        updated.permanentHouseFlat = updated.currentHouseFlat;
        updated.permanentStreet = updated.currentStreet;
        updated.permanentLandmark = updated.currentLandmark;
        updated.permanentCity = updated.currentCity;
        updated.permanentDistrict = updated.currentDistrict;
        updated.permanentState = updated.currentState;
        updated.permanentPincode = updated.currentPincode;
        updated.permanentCountry = updated.currentCountry;
      }

      if (
        updated.sameAsCurrentAddress &&
        typeof field === 'string' &&
        field.startsWith('current')
      ) {
        const permanentField = field.replace(
          'current',
          'permanent'
        ) as keyof AddressInformationData;

        (updated as any)[permanentField] = value;
      }

      return updated;
    });
  };

  const updateEmploymentForm = (
    field: keyof EmploymentInformationData,
    value: string
  ) => {
    setEmploymentData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const updateEducationForm = (
    field: keyof EducationalInformationData,
    value: any
  ) => {
    setEducationData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };


  // --------------------------------------------------
  // PERSONAL INFORMATION VALIDATION
  // --------------------------------------------------

  const validatePersonalInformation = () => {
    const errors: string[] = [];

    if (!personalData.firstName.trim()) {
      errors.push('firstName');
    }

    if (!personalData.fatherName.trim()) {
      errors.push('fatherName');
    }

    if (!personalData.gender) {
      errors.push('gender');
    }

    if (!personalData.dateOfBirth) {
      errors.push('dateOfBirth');
    } else if (
      personalData.dateOfBirth >
      new Date().toLocaleDateString('en-CA')
    ) {
      errors.push('dateOfBirth');
    }

    if (!personalData.nationality) {
      errors.push('nationality');
    }

    setPersonalErrors(errors);

    return errors.length === 0;
  };


  const confirmationData = {
    personalData,
    contactData,
    addressData,
    employmentData,
    educationData,
    documentsData,
  };


  const handleConfirmRegistration = async () => {
    if (isLoadingStaffRoles) return;
  
    if (staffRoleLoadError) {
      setStaffRoleLoadError(
        'Unable to verify the selected staff role. Please refresh and try again.',
      );
      return;
    }
  
    if (!selectedBackendRole) {
      setStaffRoleLoadError(
        `The selected role "${roleToMatch || 'Not selected'}" is not available in the backend. Please contact an administrator.`,
      );
      return;
    }
  
    if (!registeredStaff && !application?.id) {
      setSubmissionError(
        'Your onboarding application could not be found. Please save your application and try again.',
      );
      return;
    }
  
    const optionalText = (value: string) =>
      value.trim() || undefined;
  
    const currentAddress = {
      houseFlat: addressData.currentHouseFlat.trim(),
      street: addressData.currentStreet.trim(),
      landmark: optionalText(addressData.currentLandmark),
      city: addressData.currentCity.trim(),
      district: addressData.currentDistrict.trim(),
      state: addressData.currentState.trim(),
      pincode: addressData.currentPincode.trim(),
      country: addressData.currentCountry.trim(),
    };
  
    const permanentAddress = {
      houseFlat: addressData.permanentHouseFlat.trim(),
      street: addressData.permanentStreet.trim(),
      landmark: optionalText(addressData.permanentLandmark),
      city: addressData.permanentCity.trim(),
      district: addressData.permanentDistrict.trim(),
      state: addressData.permanentState.trim(),
      pincode: addressData.permanentPincode.trim(),
      country: addressData.permanentCountry.trim(),
    };
  
    const education: NonNullable<CreateStaffPayload['education']> = [];
  
    const secondary = educationData.secondaryEducation;
  
    if (
      secondary.boardName.trim() ||
      secondary.schoolName.trim() ||
      secondary.passingYear.trim()
    ) {
      education.push({
        level: 'SECONDARY',
        qualificationName: 'Class 10',
        boardName: optionalText(secondary.boardName),
        institutionName: optionalText(secondary.schoolName),
        passingYear: Number(secondary.passingYear),
        percentageGrade: optionalText(secondary.percentageGrade),
      });
    }
  
    const senior = educationData.seniorSecondaryEducation;
  
    if (
      senior.stream.trim() ||
      senior.boardName.trim() ||
      senior.schoolName.trim() ||
      senior.passingYear.trim()
    ) {
      education.push({
        level: 'SENIOR_SECONDARY',
        qualificationName: 'Class 12',
        stream: optionalText(senior.stream),
        boardName: optionalText(senior.boardName),
        institutionName: optionalText(senior.schoolName),
        passingYear: Number(senior.passingYear),
        percentageGrade: optionalText(senior.percentageGrade),
      });
    }
  
    const diploma = educationData.diplomaIti;
  
    if (diploma.enabled) {
      education.push({
        level: 'DIPLOMA_ITI',
        qualificationName: diploma.qualificationType.trim(),
        specialization: optionalText(diploma.courseSpecialization),
        institutionName: optionalText(diploma.institutionName),
        boardName: optionalText(diploma.universityBoard),
        passingYear: Number(diploma.passingYear),
        percentageGrade: optionalText(diploma.percentageGrade),
      });
    }
  
    const undergraduate = educationData.undergraduate;
  
    if (undergraduate.enabled) {
      education.push({
        level: 'UNDERGRADUATE',
        qualificationName: undergraduate.degree.trim(),
        specialization: optionalText(undergraduate.specialization),
        institutionName: optionalText(undergraduate.collegeName),
        universityName: optionalText(undergraduate.universityName),
        passingYear: Number(undergraduate.passingYear),
        percentageGrade: optionalText(undergraduate.percentageGrade),
      });
    }
  
    const postgraduate = educationData.postgraduate;
  
    if (postgraduate.enabled) {
      education.push({
        level: 'POSTGRADUATE',
        qualificationName: postgraduate.degree.trim(),
        specialization: optionalText(postgraduate.specialization),
        institutionName: optionalText(postgraduate.collegeName),
        universityName: optionalText(postgraduate.universityName),
        passingYear: Number(postgraduate.passingYear),
        percentageGrade: optionalText(postgraduate.percentageGrade),
      });
    }
  
    educationData.otherQualifications.forEach((item) => {
      education.push({
        level: 'OTHER',
        qualificationName: item.qualificationName.trim(),
        specialization: optionalText(item.specialization),
        institutionName: optionalText(item.institutionName),
        issuingOrganization: optionalText(item.issuingOrganization),
        passingYear: Number(item.passingYear),
        percentageGrade: optionalText(item.percentageGrade),
      });
    });
  
    const payload: CreateStaffPayload = {
      applicationId: application?.id ?? '',
  
      personal: {
        firstName: personalData.firstName.trim(),
        middleName: optionalText(personalData.middleName),
        lastName: optionalText(personalData.lastName),
        fatherName: personalData.fatherName.trim(),
        motherName: optionalText(personalData.motherName),
        gender: personalData.gender.toUpperCase().replaceAll(' ', '_'),
        dateOfBirth: personalData.dateOfBirth,
        bloodGroup: optionalText(personalData.bloodGroup),
        maritalStatus: optionalText(
          personalData.maritalStatus.toUpperCase().replaceAll(' ', '_'),
        ),
        nationality: personalData.nationality.trim(),
      },
  
      contact: {
        personalEmail: optionalText(contactData.personalEmail),
        mobileNumber: contactData.mobileNumber.trim(),
        alternateMobileNumber: optionalText(
          contactData.alternateMobileNumber,
        ),
        emergencyContactName: contactData.emergencyContactName.trim(),
        emergencyContactNumber: contactData.emergencyContactNumber.trim(),
        emergencyContactRelationship:
          contactData.emergencyContactRelationship.toUpperCase(),
      },
  
      address: {
        sameAsCurrentAddress: addressData.sameAsCurrentAddress,
        currentAddress,
        ...(!addressData.sameAsCurrentAddress && {
          permanentAddress,
        }),
      },
  
      employment: {
        staffRoleId: selectedBackendRole.id,
        designation: employmentData.designation.trim(),
        department: employmentData.department.trim(),
        employmentType: employmentData.employmentType,
        employmentStatus: employmentData.employmentStatus || undefined,
        joiningDate: employmentData.joiningDate,
        workLocationType: employmentData.workLocationType,
        ...(employmentData.workLocationType === 'DEPOT' && {
          depotId: employmentData.assignedLocation,
        }),
        ...(employmentData.workLocationType === 'OTHER' && {
          otherLocationName: employmentData.otherLocationName.trim(),
        }),
      },
  
      ...(education.length > 0 && { education }),
    };
  
    let staffWasCreated = Boolean(registeredStaff);
    let registrationDetails = registeredStaff;
  
    try {
      setIsSubmitting(true);
      setSubmissionError('');
  
      // Create the staff record only once.
      let staffId = registeredStaff?.id;
  
      if (!registeredStaff) {
        const response = await createStaff(payload);
  
        staffId = response.staff.id;
        staffWasCreated = true;
  
        registrationDetails = {
          id: response.staff.id,
          employeeId: response.staff.employeeId,
          officialEmail: response.staff.user.officialEmail,
          activationEmailSent: response.activationEmailSent,
        };
  
        setRegisteredStaff(registrationDetails);
  
        console.log('Staff registered successfully:', response);
      }
  
      // Upload documents after staff registration.
      const documentsToUpload = getUploadableDocuments(documentsData);
  
      for (const item of documentsToUpload) {
        const options = {
          ...(item.slotKey && { slotKey: item.slotKey }),
          ...(item.key === 'identityProof' && {
            identityProofType:
              IDENTITY_PROOF_API_MAP[documentsData.identityProofType],
          }),
          ...(item.key === 'addressProof' && {
            addressProofType:
              ADDRESS_PROOF_API_MAP[documentsData.addressProofType],
          }),
        };
  
        const uploadKey = [
          item.doc.id,
          item.documentType,
          item.slotKey ?? '',
          options.identityProofType ?? '',
          options.addressProofType ?? '',
        ].join(':');
  
        if (successfulDocumentUploads.current.has(uploadKey)) {
          continue;
        }
  
        await uploadStaffDocument(
          staffId!,
          item.documentType,
          item.doc.file!,
          options,
        );
  
        successfulDocumentUploads.current.add(uploadKey);
      }
  
      console.log('All staff documents uploaded successfully.');
  
      if (!registrationDetails) {
        throw new Error('Registration details are unavailable.');
      }
  
      navigate('/staff', {
        state: {
          registrationSuccess: registrationDetails,
        },
      });
    } catch (error) {
      console.error('Staff registration or document upload failed:', error);
  
      setSubmissionError(
        staffWasCreated
          ? 'Staff was registered, but some documents could not be uploaded. Please try again.'
          : 'Staff registration failed. Please review the information and try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };
  

  // --------------------------------------------------
  // NAVIGATION
  // --------------------------------------------------

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep((previous) => previous - 1);
    } else {
      navigate('/staff');
    }
  };
  const getCurrentStepData = (): object => {
    const stepKey = registrationSteps[currentStep].key;

    switch (stepKey) {
      case 'personal':
        return personalData;

      case 'contact':
        return contactData;

      case 'address':
        return addressData;

      case 'employment':
        return employmentData;

      case 'education':
        return educationData;

      case 'documents':
        return JSON.parse(
          JSON.stringify(documentsData, (_key, value) =>
            value instanceof File ? undefined : value,
          ),
        );

      case 'confirmation':
        return confirmationData;

      default:
        return {};
    }
  };


  const handleSaveStep = async (continueToNext: boolean) => {
    if (isSaving) return;
  
    try {
      setIsSaving(true);
      setSaveError('');
  
      // Create the application only on the first save.
      let activeApplication = application;
  
      if (!activeApplication) {
        activeApplication = await createStaffApplication();
        setApplication(activeApplication);
      }
  
      // Save the current step using the existing application ID.
      const response = await saveStaffApplicationStep(
        activeApplication.id,
        {
          stepKey: registrationSteps[currentStep].key as StaffApplicationStep,
          stepData: getCurrentStepData() as Record<string, unknown>,
          continueToNext,
        },
      );
  
      setApplication((previous) =>
        previous
          ? {
              ...previous,
              currentStep: response.currentStep,
              completedSteps: response.completedSteps,
              status: response.status,
            }
          : previous,
      );
  
      if (continueToNext) {
        setCurrentStep(response.currentStep - 1);
      }
    } catch (error) {
      console.error('Failed to save application step:', error);
      setSaveError('Unable to save this step. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };
  


  const goNext = async () => {
    // Step 1: Personal Information
    if (currentStep === 0) {
      if (!validatePersonalInformation()) return;
    }

    // Step 2: Contact Information
    if (currentStep === 1) {
      setContactAttempted(true);

      const errors = validateContactInformation(contactData);
      if (Object.keys(errors).length > 0) return;
    }

    // Step 3: Address Information
    if (currentStep === 2) {
      setAddressAttempted(true);

      const errors = validateAddressInformation(addressData);
      if (Object.keys(errors).length > 0) return;
    }

    // Step 4: Employment Information
    if (currentStep === 3) {
      setEmploymentAttempted(true);

      const errors = validateEmploymentInformation({
        ...employmentData,
        staffRole: personalData.staffRole,
      });
      if (Object.keys(errors).length > 0) return;
    }

    // Step 5: Educational Information
    if (currentStep === 4) {
      setEducationAttempted(true);

      const errors = validateEducationalInformation(educationData);
      if (Object.keys(errors).length > 0) return;
    }

    // Step 6: Document Verification
    if (currentStep === 5) {
      const summary = getDocumentsSummary(
        documentsData,
        educationApplicability
      );

      if (!summary.isValid) return;
    }

    // Move to the next step
    if (currentStep < registrationSteps.length - 1) {
      await handleSaveStep(true);
    }
  };

  if (isCreatingApplication) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-xs text-[#958AA1]">
          Loading application...
        </p>
      </div>
    );
  }
  
  if (applicationError) {
    return (
      <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3">
        <p className="text-sm text-red-700">
          {applicationError}
        </p>
  
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-2 text-xs font-semibold text-[#6941A5]"
        >
          Try again
        </button>
      </div>
    );
  }
  // --------------------------------------------------
  // PAGE UI
  // --------------------------------------------------

  return (

    <div className="mx-auto w-full space-y-4 pb-5">

      {/* PAGE HEADER */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={goBack}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[#EAE2F3] bg-white text-[#746A80] transition hover:bg-[#F1EBFA] hover:text-[#6941A5]"
          >
            <ArrowLeft size={15} />
          </button>

          <div>
            <h1 className="text-sm font-bold text-[#292333]">
              Staff Registration
            </h1>
            <p className="text-[11px] text-[#958AA1]">
              Register a new company staff member
            </p>
          </div>
        </div>

        <span className="rounded-md border border-[#D9CBE8] bg-[#F1EBFA] px-2.5 py-1 text-[11px] font-semibold text-[#6941A5]">
          {roleToMatch || 'Role not selected'}
        </span>
      </div>

      {/* TICKET STYLE STEP NAVIGATION */}
      <div className="w-full overflow-x-auto">
        <div className="flex w-max min-w-full items-center gap-2 pb-1">
          {registrationSteps.map((step, index) => {
            const Icon = step.icon;

            const isActive = currentStep === index;
            const isCompleted = application?.completedSteps.includes(step.key);
            const isAccessible = index <= currentStep || isCompleted;

            return (
              <button
                key={step.key}
                type="button"
                disabled={!isAccessible || isSaving}
                onClick={() => {
                  if (isAccessible) {
                    setCurrentStep(index);
                  }
                }}
                className={[
                  'relative flex shrink-0 items-center gap-2 overflow-hidden rounded border border-dashed px-3 py-1.5 transition-all',
                  isActive
                    ? 'border-[#BDA6D8] bg-[#F1EBFA] text-[#6941A5]'
                    : isCompleted
                      ? 'border-[#D9CBE8] bg-white text-[#6941A5] hover:bg-[#F8F5FC]'
                      : 'border-[#E8E0EF] bg-white text-[#958AA1]',
                  !isAccessible
                    ? 'cursor-not-allowed opacity-50'
                    : 'cursor-pointer',
                ].join(' ')}
              >
                <div
                  className={[
                    'flex h-6 w-6 shrink-0 items-center justify-center rounded',
                    isActive
                      ? 'bg-[#6941A5] text-white'
                      : isCompleted
                        ? 'bg-[#F1EBFA] text-[#6941A5]'
                        : 'bg-[#F7F4F9] text-[#A69AAF]',
                  ].join(' ')}
                >
                  {isCompleted ? (
                    <Check size={12} strokeWidth={3} />
                  ) : (
                    <Icon size={12} />
                  )}
                </div>

                <div className="flex flex-col items-start">
                  <span className="text-[10px] font-medium opacity-70">
                    STEP {index + 1}
                  </span>
                  <span className="whitespace-nowrap text-xs font-medium">
                    {step.title}
                  </span>
                </div>

                <span className="absolute -left-[5px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border border-[#E8E0EF] bg-[#FBF9FD]" />
                <span className="absolute -right-[5px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border border-[#E8E0EF] bg-[#FBF9FD]" />
              </button>
            );
          })}
        </div>
      </div>

      {/* ACTIVE FORM */}
      <div className="min-w-0">
        {currentStep === 0 ? (
          <PersonalInformationForm
            formData={personalData}
            updateForm={updatePersonalForm}
          />
        ) : currentStep === 1 ? (
          <ContactInformationForm
            formData={contactData}
            updateForm={updateContactForm}
            showErrors={contactAttempted}
          />
        ) : currentStep === 2 ? (
          <AddressInformationForm
            formData={addressData}
            updateForm={updateAddressForm}
            showErrors={addressAttempted}
          />
        ) : currentStep === 3 ? (
          <EmploymentInformationForm
          formData={{
            ...employmentData,
            staffRole: personalData.staffRole,
          }}
          updateForm={updateEmploymentForm}
          showErrors={employmentAttempted}
        />
        ) : currentStep === 4 ? (
          <EducationalInformationForm
            formData={educationData}
            updateForm={updateEducationForm}
            showErrors={educationAttempted}
          />
        ) : currentStep === 5 ? (
          <DocumentsForm
            formData={documentsData}
            updateForm={updateDocumentsForm}
            education={educationApplicability}
          />
        ) : currentStep === 6 ? (
          <ConfirmationForm
            formData={confirmationData}
            onConfirm={handleConfirmRegistration}
            isSubmitting={isSubmitting}
            submissionError={submissionError}
          />
        ) : null}
      </div>

      {/* ROLE VERIFICATION */}
      {currentStep === 3 && isLoadingStaffRoles && (
        <p className="text-xs text-[#746A80]">
          Verifying selected staff role...
        </p>
      )}

      {currentStep === 3 && staffRoleLoadError && (
        <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2">
          <p className="text-xs font-semibold text-red-700">
            Staff role verification failed
          </p>
          <p className="mt-1 text-xs text-red-600">
            {staffRoleLoadError}
          </p>
        </div>
      )}

      {currentStep === 3 &&
        !isLoadingStaffRoles &&
        !staffRoleLoadError &&
        staffRoles.length > 0 &&
        !selectedBackendRole && (
          <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2">
            <p className="text-xs text-red-700">
              The selected role is not available in the backend.
              Please contact an administrator.
            </p>
          </div>
        )}

      {/* PERSONAL VALIDATION */}
      {currentStep === 0 && personalErrors.length > 0 && (
        <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2">
          <p className="text-xs font-semibold text-red-700">
            Please complete the following required fields:
          </p>

          <p className="mt-1 text-xs text-red-600">
            {personalErrors.map((field) => {
              const labels: Record<string, string> = {
                firstName: 'First Name',
                fatherName: "Father's Name",
                gender: 'Gender',
                dateOfBirth: 'Date of Birth',
                nationality: 'Nationality',
              };

              return labels[field];
            }).join(', ')}
          </p>
        </div>
      )}

      {/* NAVIGATION */}
      <div className="flex items-center justify-between border-t border-dashed border-[#EAE2F3] pt-3">
        <button
          type="button"
          onClick={goBack}
          className="flex h-8 items-center gap-1.5 rounded-md border border-[#EAE2F3] bg-white px-3 text-xs font-semibold text-[#746A80] transition hover:bg-[#F1EBFA]"
        >
          <ArrowLeft size={13} />
          Back
        </button>

        <span className="text-[10px] text-[#958AA1]">
          {currentStep + 1} / {registrationSteps.length}
        </span>
        <button
          type="button"
          onClick={() => handleSaveStep(false)}
          disabled={isSaving}
          className="rounded-md border border-[#DCCFE9] bg-white px-4 py-2 text-sm font-semibold text-[#6941A5] transition hover:bg-[#F7F3FB] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSaving ? 'Saving...' : 'Save'}
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={currentStep === registrationSteps.length - 1}
          className="flex h-8 items-center gap-1.5 rounded-md bg-[#6941A5] px-4 text-xs font-semibold text-white transition hover:bg-[#57358D] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Continue
          <ArrowRight size={13} />
        </button>
      </div>

    </div>

  );
}

export default AddStaffPage;
