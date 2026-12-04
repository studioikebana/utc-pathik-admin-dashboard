
import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';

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
} from '../forms/onboarding/document-verification/document-types';

import {
  getDocumentsSummary,
} from '../forms/onboarding/document-verification/document-config';

import DocumentsForm from '../forms/onboarding/document-verification/DocumentsVerificationForm';
import RoleSpecificInformationForm from '../forms/onboarding/role-specific-verfication/RoleSpecificDataCollectionFrom';
import ConfirmationForm from '../forms/onboarding/ConfirmationForm';


// --------------------------------------------------
// REGISTRATION STEPS
// --------------------------------------------------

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
    key: 'roleSpecific',
    title: 'Role-Specific Information',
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const selectedRole = location.state?.role as
    | StaffRole
    | undefined;

  const [currentStep, setCurrentStep] = useState(0);

  // --------------------------------------------------
  // PERSONAL INFORMATION
  // --------------------------------------------------

  const [personalData, setPersonalData] =
    useState<PersonalInformationData>(
      initialPersonalInformation
    );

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
  // ROLE-SPECIFIC INFORMATION
  // --------------------------------------------------

  const [roleSpecificData, setRoleSpecificData] = useState<
    Record<string, any>
  >({});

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
      (educationData.additionalQualifications?.length ?? 0) > 0,
  };

  // --------------------------------------------------
  // ROLE VALIDATION
  // --------------------------------------------------

  const isValidRole = ADDABLE_STAFF_ROLES.some(
    (item) => item.value === selectedRole
  );

  if (!isValidRole) {
    return <Navigate to="/staff" replace />;
  }

  const activeStep = registrationSteps[currentStep];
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

  const updateRoleSpecificForm = (field: string, value: any) => {
    if (field === "roleSpecific") {
      setRoleSpecificData(value);
      return;
    }
  
    setRoleSpecificData((previous) => ({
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
  const roleSpecificFormData = {
    ...employmentData,
    staffRole: selectedRole,
    roleSpecific: roleSpecificData,
  };

  const confirmationData = {
    personalData,
    contactData,
    addressData,
    employmentData,
    educationData,
    roleSpecificData,
    documentsData,
  };

  const handleConfirmRegistration = async () => {
    try {
      setIsSubmitting(true);
  
      // Registration API integration will go here.
      console.log('Staff registration data:', {
        personalData,
        contactData,
        addressData,
        employmentData,
        educationData,
        roleSpecificData,
        documentsData,
      });
  
    } catch (error) {
      console.error('Staff registration failed:', error);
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


  const goNext = () => {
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
  
      const errors = validateEmploymentInformation(employmentData);
      if (Object.keys(errors).length > 0) return;
    }
  
    // Step 5: Educational Information
    if (currentStep === 4) {
      setEducationAttempted(true);
  
      const errors = validateEducationalInformation(educationData);
      if (Object.keys(errors).length > 0) return;
    }
  
    // Step 6: Role-Specific Information
    // Currently optional; no validation required.
  
    // Step 7: Document Upload
    if (currentStep === 6) {
      const summary = getDocumentsSummary(
        documentsData,
        educationApplicability
      );
  
      if (!summary.isValid) return;
    }
  
    if (currentStep < registrationSteps.length - 1) {
      setCurrentStep((previous) => previous + 1);
    }
  };
  

  // --------------------------------------------------
  // PAGE UI
  // --------------------------------------------------

  return (
    <div className="mx-auto w-full space-y-5 pb-6">

      {/* PAGE HEADER */}

      <div className="flex items-center justify-between gap-3">

        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={goBack}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#EAE2F3] bg-white text-[#746A80] transition hover:bg-[#F1EBFA] hover:text-[#6941A5]"
          >
            <ArrowLeft size={16} />
          </button>

          <div>
            <h1 className="text-base font-bold text-[#292333]">
              Staff Registration
            </h1>

            <p className="mt-0.5 text-xs text-[#958AA1]">
              Register a new company staff member
            </p>
          </div>

        </div>

        <div className="flex flex-wrap items-center gap-2">

          <span className="rounded-md border border-[#D9CBE8] bg-[#F1EBFA] px-3 py-1.5 text-xs font-semibold text-[#6941A5]">
            {selectedRole}
          </span>

          <span className="rounded-md border border-[#EAE2F3] bg-white px-3 py-1.5 text-xs font-semibold text-[#958AA1]">
            NEW REGISTRATION
          </span>

        </div>

      </div>

      {/* STEP NAVIGATION */}

      <div className="w-full overflow-x-auto">
        <div className="flex w-max min-w-full items-center gap-2 pb-1">

          {registrationSteps.map((step, index) => {
            const Icon = step.icon;

            const isActive = currentStep === index;
            const isCompleted = currentStep > index;

            return (
              <button
                key={step.key}
                type="button"
                onClick={() => setCurrentStep(index)}
                className={[
                  'relative flex cursor-pointer shrink-0 items-center gap-2 overflow-hidden rounded border border-dashed px-4 py-2 transition-all',
                  isActive
                    ? 'border-[#BDA6D8] bg-[#F1EBFA] text-[#6941A5]'
                    : isCompleted
                      ? 'border-[#D9CBE8] bg-white text-[#6941A5]'
                      : 'border-[#E8E0EF] bg-white text-[#958AA1]',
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
                  <span className="text-xs font-medium opacity-70">
                    STEP {index + 1}
                  </span>

                  <span className="whitespace-nowrap text-xs font-semibold">
                    {step.title}
                  </span>
                </div>

                <span className="absolute -left-[5px] top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-[#E8E0EF] bg-[#FBF9FD]" />

                <span className="absolute -right-[5px] top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-[#E8E0EF] bg-[#FBF9FD]" />

              </button>
            );
          })}

        </div>
      </div>

      {/* FORM CARD */}

      <div className="overflow-hidden rounded-lg border border-dashed border-[#E8E0EF] bg-white">

        {/* FORM HEADER */}

        <div className="flex items-center gap-3 border-b border-dashed border-[#EAE2F3] px-4 py-3">

          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#F1EBFA] text-[#6941A5]">
            <ActiveIcon size={16} />
          </div>

          <div>
            <h2 className="text-xs font-bold text-[#292333]">
              {activeStep.title}
            </h2>

            <p className="mt-0.5 text-xs text-[#958AA1]">
              Step {currentStep + 1} of {registrationSteps.length}
            </p>
          </div>

        </div>

        {/* STEP CONTENT */}

        <div className="min-h-[350px] p-4 sm:p-5">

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
              formData={employmentData}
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
            <RoleSpecificInformationForm
              formData={roleSpecificFormData}
              updateForm={updateRoleSpecificForm}
            />
          ) : currentStep === 6 ? (
            <DocumentsForm
              formData={documentsData}
              updateForm={updateDocumentsForm}
              education={educationApplicability}
            />
          ) : currentStep === 7 ? (
            <ConfirmationForm
    formData={confirmationData}
    onConfirm={handleConfirmRegistration}
    isSubmitting={isSubmitting}
  />
          ) : (
            <div className="flex min-h-[300px] items-center justify-center rounded-md border border-dashed border-[#EAE2F3] bg-[#FDFBFE]">

              <div className="text-center">

                <ActiveIcon
                  size={26}
                  className="mx-auto text-[#B5AABD]"
                />

                <p className="mt-3 text-xs font-semibold text-[#40364D]">
                  {activeStep.title}
                </p>

                <p className="mt-1 text-xs text-[#958AA1]">
                  Form fields will be added here.
                </p>

              </div>

            </div>
          )}

          {/* PERSONAL VALIDATION MESSAGE */}

          {currentStep === 0 && personalErrors.length > 0 && (
            <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2">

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

        </div>

        {/* FORM FOOTER */}

        <div className="flex items-center justify-between border-t border-dashed border-[#EAE2F3] bg-[#FDFBFE] px-4 py-3">

          <button
            type="button"
            onClick={goBack}
            className="flex h-8 items-center gap-1.5 rounded-md border border-[#EAE2F3] bg-white px-3 text-xs font-semibold text-[#746A80] transition hover:bg-[#F1EBFA]"
          >
            <ArrowLeft size={13} />
            Back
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

    </div>
  );
}

export default AddStaffPage;
