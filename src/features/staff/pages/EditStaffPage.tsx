import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  LoaderCircle,
  Save,
} from 'lucide-react';

import PersonalInformationForm, {
  type PersonalInformationData,
} from '../forms/onboarding/PersonalInformationForm';

import ContactInformationForm, {
  type ContactInformationData,
} from '../forms/onboarding/ContactInformationForm';

import AddressInformationForm, {
  type AddressInformationData,
} from '../forms/onboarding/AddressInformationForm';

import EmploymentInformationForm, {
  type EmploymentInformationData,
  validateEmploymentInformation,
} from '../forms/onboarding/EmploymentInformationForm';

import EducationalInformationForm, {
  type EducationalInformationData,
  initialEducationalInformation,
  validateEducationalInformation,
} from '../forms/onboarding/EducationalInformationForm';

import {
  getStaffById,
  updateStaff,
  type StaffDetails,
  type UpdateStaffPayload,
} from '../services/staff.service';

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const getDateValue = (value?: string | Date | null) => {
  if (!value) return '';

  return new Date(value).toISOString().slice(0, 10);
};

const createInitialEducationData = (): EducationalInformationData => ({
  ...initialEducationalInformation,
  secondaryEducation: {
    ...initialEducationalInformation.secondaryEducation,
  },
  seniorSecondaryEducation: {
    ...initialEducationalInformation.seniorSecondaryEducation,
  },
  diplomaIti: {
    ...initialEducationalInformation.diplomaIti,
  },
  undergraduate: {
    ...initialEducationalInformation.undergraduate,
  },
  postgraduate: {
    ...initialEducationalInformation.postgraduate,
  },
  otherQualifications: [],
});

// --------------------------------------------------
// PAGE
// --------------------------------------------------

function EditStaffPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [staff, setStaff] = useState<StaffDetails | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [error, setError] = useState('');
  const [showErrors, setShowErrors] = useState(false);

  // --------------------------------------------------
  // PERSONAL INFORMATION
  // --------------------------------------------------

  const [personalFormData, setPersonalFormData] =
  useState<PersonalInformationData>({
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
    nationality: '',
  });

  // --------------------------------------------------
  // CONTACT INFORMATION
  // --------------------------------------------------

  const [contactFormData, setContactFormData] =
    useState<ContactInformationData>({
      officialEmail: '',
      personalEmail: '',
      mobileNumber: '',
      alternateMobileNumber: '',
      emergencyContactName: '',
      emergencyContactNumber: '',
      emergencyContactRelationship: '',
    });

  // --------------------------------------------------
  // ADDRESS INFORMATION
  // --------------------------------------------------

  const [addressFormData, setAddressFormData] =
    useState<AddressInformationData>({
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
    });

  // --------------------------------------------------
  // EMPLOYMENT INFORMATION
  // --------------------------------------------------

  const [employmentFormData, setEmploymentFormData] =
    useState<EmploymentInformationData>({
      employeeId: '',
      staffRole: '',
      designation: '',
      department: '',
      employmentType: '',
      employmentStatus: '',
      joiningDate: '',
      workLocationType: '',
      assignedLocation: '',
      otherLocationName: '',
    });

  // --------------------------------------------------
  // EDUCATIONAL INFORMATION
  // --------------------------------------------------

  const [educationFormData, setEducationFormData] =
    useState<EducationalInformationData>(
      createInitialEducationData,
    );

  // --------------------------------------------------
  // FETCH STAFF DETAILS
  // --------------------------------------------------

  useEffect(() => {
    const fetchStaff = async () => {
      if (!id) {
        setError('Staff ID is missing.');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError('');

        const response = await getStaffById(id);
        const staffData = response.data;

        setStaff(staffData);

        // Personal information
        setPersonalFormData({
          staffRole: staffData.staffRole?.name ?? '',
          firstName: staffData.firstName ?? '',
          middleName: staffData.middleName ?? '',
          lastName: staffData.lastName ?? '',
          fatherName: staffData.fatherName ?? '',
          motherName: staffData.motherName ?? '',
          gender: staffData.gender ?? '',
          dateOfBirth: getDateValue(staffData.dateOfBirth),
          bloodGroup: staffData.bloodGroup ?? '',
          maritalStatus: staffData.maritalStatus ?? '',
          nationality: staffData.nationality ?? '',
        });

        // Contact information
        setContactFormData({
          officialEmail: staffData.user?.officialEmail ?? '',
          personalEmail: staffData.contact?.personalEmail ?? '',
          mobileNumber: staffData.contact?.mobileNumber ?? '',
          alternateMobileNumber:
            staffData.contact?.alternateMobileNumber ?? '',
          emergencyContactName:
            staffData.contact?.emergencyContactName ?? '',
          emergencyContactNumber:
            staffData.contact?.emergencyContactNumber ?? '',
          emergencyContactRelationship:
            staffData.contact?.emergencyContactRelationship ?? '',
        });

        // Address information
        const currentAddress = staffData.addresses?.find(
          (address) => address.addressType === 'CURRENT',
        );

        const permanentAddress = staffData.addresses?.find(
          (address) => address.addressType === 'PERMANENT',
        );

        const permanent =
          permanentAddress ??
          (staffData.sameAsCurrentAddress
            ? currentAddress
            : undefined);

        setAddressFormData({
          currentHouseFlat: currentAddress?.houseFlat ?? '',
          currentStreet: currentAddress?.street ?? '',
          currentLandmark: currentAddress?.landmark ?? '',
          currentCity: currentAddress?.city ?? '',
          currentDistrict: currentAddress?.district ?? '',
          currentState: currentAddress?.state ?? '',
          currentPincode: currentAddress?.pincode ?? '',
          currentCountry: currentAddress?.country ?? 'India',

          sameAsCurrentAddress:
            staffData.sameAsCurrentAddress ?? false,

          permanentHouseFlat: permanent?.houseFlat ?? '',
          permanentStreet: permanent?.street ?? '',
          permanentLandmark: permanent?.landmark ?? '',
          permanentCity: permanent?.city ?? '',
          permanentDistrict: permanent?.district ?? '',
          permanentState: permanent?.state ?? '',
          permanentPincode: permanent?.pincode ?? '',
          permanentCountry: permanent?.country ?? 'India',
        });

        // Employment information
        setEmploymentFormData({
          employeeId: staffData.employeeId ?? '',
          staffRole: staffData.staffRole?.name ?? '',
          designation: staffData.designation ?? '',
          department: staffData.department ?? '',
          employmentType: staffData.employmentType ?? '',
          employmentStatus: staffData.employmentStatus ?? '',
          joiningDate: getDateValue(staffData.joiningDate),
          workLocationType: staffData.workLocationType ?? '',
          assignedLocation:
            staffData.workLocationType === 'DEPOT'
              ? staffData.depot?.id ?? ''
              : staffData.workLocationType === 'HEADQUARTERS'
                ? 'Company Headquarters'
                : '',
          otherLocationName: staffData.otherLocationName ?? '',
        });

        // Educational information
        const records = staffData.education ?? [];

        const secondary = records.find(
          (item) => item.level === 'SECONDARY',
        );

        const seniorSecondary = records.find(
          (item) => item.level === 'SENIOR_SECONDARY',
        );

        const diploma = records.find(
          (item) => item.level === 'DIPLOMA_ITI',
        );
        const undergraduate = records.find(
          (item) => item.level === 'UNDERGRADUATE',
        );

        const postgraduate = records.find(
          (item) => item.level === 'POSTGRADUATE',
        );

        const otherQualifications = records.filter(
          (item) => item.level === 'OTHER',
        );

        setEducationFormData({
          ...createInitialEducationData(),

          secondaryEducation: {
            boardName: secondary?.boardName ?? '',
            schoolName: secondary?.institutionName ?? '',
            passingYear: secondary?.passingYear?.toString() ?? '',
            percentageGrade: secondary?.percentageGrade ?? '',
          },

          seniorSecondaryEducation: {
            stream: seniorSecondary?.stream ?? '',
            boardName: seniorSecondary?.boardName ?? '',
            schoolName: seniorSecondary?.institutionName ?? '',
            passingYear:
              seniorSecondary?.passingYear?.toString() ?? '',
            percentageGrade:
              seniorSecondary?.percentageGrade ?? '',
          },

          diplomaIti: {
            enabled: Boolean(diploma),
            qualificationType: diploma?.qualificationName ?? '',
            courseSpecialization: diploma?.specialization ?? '',
            institutionName: diploma?.institutionName ?? '',
            universityBoard:
              diploma?.boardName ??
              diploma?.issuingOrganization ??
              '',
            passingYear: diploma?.passingYear?.toString() ?? '',
            percentageGrade: diploma?.percentageGrade ?? '',
          },

          undergraduate: {
            enabled: Boolean(undergraduate),
            degree: undergraduate?.qualificationName ?? '',
            specialization: undergraduate?.specialization ?? '',
            collegeName: undergraduate?.institutionName ?? '',
            universityName: undergraduate?.universityName ?? '',
            passingYear:
              undergraduate?.passingYear?.toString() ?? '',
            percentageGrade:
              undergraduate?.percentageGrade ?? '',
          },

          postgraduate: {
            enabled: Boolean(postgraduate),
            degree: postgraduate?.qualificationName ?? '',
            specialization: postgraduate?.specialization ?? '',
            collegeName: postgraduate?.institutionName ?? '',
            universityName: postgraduate?.universityName ?? '',
            passingYear:
              postgraduate?.passingYear?.toString() ?? '',
            percentageGrade:
              postgraduate?.percentageGrade ?? '',
          },

          otherQualifications: otherQualifications.map((item) => ({
            id: item.id,
            qualificationName: item.qualificationName ?? '',
            specialization: item.specialization ?? '',
            institutionName: item.institutionName ?? '',
            issuingOrganization:
              item.issuingOrganization ?? '',
            passingYear: item.passingYear?.toString() ?? '',
            percentageGrade: item.percentageGrade ?? '',
          })),
        });
      } catch (err) {
        console.error('Failed to fetch staff for editing:', err);
        setError(
          'Unable to load staff information. Please try again.',
        );
      } finally {
        setIsLoading(false);
      }
    };

    void fetchStaff();
  }, [id]);

  // --------------------------------------------------
  // FORM UPDATE HANDLERS
  // --------------------------------------------------

  const updatePersonalForm = useCallback(
    (field: keyof PersonalInformationData, value: string) => {
      setPersonalFormData((previous) => ({
        ...previous,
        [field]: value,
      }));
    },
    [],
  );

  const updateContactForm = useCallback(
    (field: keyof ContactInformationData, value: string) => {
      setContactFormData((previous) => ({
        ...previous,
        [field]: value,
      }));
    },
    [],
  );

  const updateAddressForm = useCallback(
    (
      field: keyof AddressInformationData,
      value: string | boolean,
    ) => {
      setAddressFormData((previous) => ({
        ...previous,
        [field]: value,
      }));
    },
    [],
  );

  const updateEmploymentForm = useCallback(
    (field: keyof EmploymentInformationData, value: string) => {
      setEmploymentFormData((previous) => ({
        ...previous,
        [field]: value,
      }));
    },
    [],
  );

  const updateEducationForm = useCallback(
    (field: keyof EducationalInformationData, value: any) => {
      setEducationFormData((previous) => ({
        ...previous,
        [field]: value,
      }));
    },
    [],
  );

  // --------------------------------------------------
  // VALIDATION
  // --------------------------------------------------

  const validateForm = () => {
    const errors: string[] = [];

    if (!personalFormData.firstName.trim()) {
      errors.push('First name is required.');
    }

    if (!personalFormData.fatherName.trim()) {
      errors.push('Father name is required.');
    }

    if (!personalFormData.gender) {
      errors.push('Gender is required.');
    }

    if (!personalFormData.dateOfBirth) {
      errors.push('Date of birth is required.');
    }

    if (!personalFormData.nationality.trim()) {
      errors.push('Nationality is required.');
    }

    if (!/^[6-9]\d{9}$/.test(contactFormData.mobileNumber)) {
      errors.push('Enter a valid 10-digit mobile number.');
    }

    if (
      contactFormData.alternateMobileNumber &&
      !/^[6-9]\d{9}$/.test(contactFormData.alternateMobileNumber)
    ) {
      errors.push('Enter a valid alternate mobile number.');
    }

    if (
      contactFormData.alternateMobileNumber &&
      contactFormData.alternateMobileNumber ===
      contactFormData.mobileNumber
    ) {
      errors.push('Alternate mobile number must be different.');
    }

    if (!contactFormData.emergencyContactName.trim()) {
      errors.push('Emergency contact name is required.');
    }

    if (
      !/^[6-9]\d{9}$/.test(
        contactFormData.emergencyContactNumber,
      )
    ) {
      errors.push('Enter a valid emergency contact number.');
    }

    if (!contactFormData.emergencyContactRelationship) {
      errors.push('Emergency contact relationship is required.');
    }

    if (
      contactFormData.personalEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        contactFormData.personalEmail,
      )
    ) {
      errors.push('Enter a valid personal email address.');
    }

    const currentAddressRequired = [
      addressFormData.currentHouseFlat,
      addressFormData.currentStreet,
      addressFormData.currentCity,
      addressFormData.currentDistrict,
      addressFormData.currentState,
      addressFormData.currentPincode,
      addressFormData.currentCountry,
    ];

    if (currentAddressRequired.some((value) => !value.trim())) {
      errors.push('Complete all required current address fields.');
    }

    if (
      !addressFormData.sameAsCurrentAddress &&
      [
        addressFormData.permanentHouseFlat,
        addressFormData.permanentStreet,
        addressFormData.permanentCity,
        addressFormData.permanentDistrict,
        addressFormData.permanentState,
        addressFormData.permanentPincode,
        addressFormData.permanentCountry,
      ].some((value) => !value.trim())
    ) {
      errors.push('Complete all required permanent address fields.');
    }

    const employmentErrors =
      validateEmploymentInformation(employmentFormData);

    if (Object.keys(employmentErrors).length > 0) {
      errors.push('Check the required employment information fields.');
    }

    const educationErrors =
      validateEducationalInformation(educationFormData);

    if (Object.keys(educationErrors).length > 0) {
      errors.push('Check the educational information fields.');
    }

    return errors;
  };

  // --------------------------------------------------
  // EDUCATION PAYLOAD
  // --------------------------------------------------

  const buildEducationPayload = () => {
    const result: Array<Record<string, unknown>> = [];

    const addEducation = (
      level: string,
      data: {
        qualificationName?: string;
        specialization?: string;
        boardName?: string;
        stream?: string;
        institutionName?: string;
        universityName?: string;
        issuingOrganization?: string;
        passingYear: string;
        percentageGrade?: string;
      },
    ) => {
      if (!data.passingYear) return;

      result.push({
        level,
        ...data,
        passingYear: Number(data.passingYear),
      });
    };

    const secondary = educationFormData.secondaryEducation;
    const senior = educationFormData.seniorSecondaryEducation;
    const diploma = educationFormData.diplomaIti;
    const undergraduate = educationFormData.undergraduate;
    const postgraduate = educationFormData.postgraduate;

    addEducation('SECONDARY', {
      qualificationName: 'Class 10',
      boardName: secondary.boardName,
      institutionName: secondary.schoolName,
      passingYear: secondary.passingYear,
      percentageGrade: secondary.percentageGrade,
    });

    addEducation('SENIOR_SECONDARY', {
      qualificationName: 'Class 12',
      stream: senior.stream,
      boardName: senior.boardName,
      institutionName: senior.schoolName,
      passingYear: senior.passingYear,
      percentageGrade: senior.percentageGrade,
    });

    if (diploma.enabled) {
      addEducation('DIPLOMA_ITI', {
        qualificationName: diploma.qualificationType,
        specialization: diploma.courseSpecialization,
        institutionName: diploma.institutionName,
        boardName: diploma.universityBoard,
        passingYear: diploma.passingYear,
        percentageGrade: diploma.percentageGrade,
      });
    }

    if (undergraduate.enabled) {
      addEducation('UNDERGRADUATE', {
        qualificationName: undergraduate.degree,
        specialization: undergraduate.specialization,
        institutionName: undergraduate.collegeName,
        universityName: undergraduate.universityName,
        passingYear: undergraduate.passingYear,
        percentageGrade: undergraduate.percentageGrade,
      });
    }

    if (postgraduate.enabled) {
      addEducation('POSTGRADUATE', {
        qualificationName: postgraduate.degree,
        specialization: postgraduate.specialization,
        institutionName: postgraduate.collegeName,
        universityName: postgraduate.universityName,
        passingYear: postgraduate.passingYear,
        percentageGrade: postgraduate.percentageGrade,
      });
    }

    educationFormData.otherQualifications.forEach((item) => {
      addEducation('OTHER', {
        qualificationName: item.qualificationName,
        specialization: item.specialization,
        institutionName: item.institutionName,
        issuingOrganization: item.issuingOrganization,
        passingYear: item.passingYear,
        percentageGrade: item.percentageGrade,
      });
    });

    return result as NonNullable<UpdateStaffPayload['education']>;
  };

  // --------------------------------------------------
  // SAVE CHANGES
  // --------------------------------------------------

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!id || !staff) return;

    setShowErrors(true);
    setError('');

    const validationErrors = validateForm();

    if (validationErrors.length > 0) {
      setError(validationErrors[0]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (!staff.staffRole?.id) {
      setError('The existing staff role could not be identified.');
      return;
    }

    try {
      setIsSaving(true);

      const payload: UpdateStaffPayload = {
        personal: {
          firstName: personalFormData.firstName.trim(),
          middleName: personalFormData.middleName.trim(),
          lastName: personalFormData.lastName.trim(),
          fatherName: personalFormData.fatherName.trim(),
          motherName: personalFormData.motherName.trim(),
          gender: personalFormData.gender.toUpperCase().replaceAll(' ', '_'),
          dateOfBirth: personalFormData.dateOfBirth,
          bloodGroup: personalFormData.bloodGroup,
          maritalStatus: personalFormData.maritalStatus,
          nationality: personalFormData.nationality.trim(),
        },

        contact: {
          personalEmail:
            contactFormData.personalEmail.trim() || undefined,
          mobileNumber: contactFormData.mobileNumber,
          alternateMobileNumber:
            contactFormData.alternateMobileNumber || undefined,
          emergencyContactName:
            contactFormData.emergencyContactName.trim(),
          emergencyContactNumber:
            contactFormData.emergencyContactNumber,
          emergencyContactRelationship:
            contactFormData.emergencyContactRelationship,
        },

        address: {
          sameAsCurrentAddress:
            addressFormData.sameAsCurrentAddress,

          currentAddress: {
            houseFlat: addressFormData.currentHouseFlat.trim(),
            street: addressFormData.currentStreet.trim(),
            landmark:
              addressFormData.currentLandmark.trim() || undefined,
            city: addressFormData.currentCity.trim(),
            district: addressFormData.currentDistrict.trim(),
            state: addressFormData.currentState.trim(),
            pincode: addressFormData.currentPincode.trim(),
            country: addressFormData.currentCountry.trim(),
          },

          ...(addressFormData.sameAsCurrentAddress
            ? {}
            : {
              permanentAddress: {
                houseFlat:
                  addressFormData.permanentHouseFlat.trim(),
                street: addressFormData.permanentStreet.trim(),
                landmark:
                  addressFormData.permanentLandmark.trim() ||
                  undefined,
                city: addressFormData.permanentCity.trim(),
                district:
                  addressFormData.permanentDistrict.trim(),
                state: addressFormData.permanentState.trim(),
                pincode:
                  addressFormData.permanentPincode.trim(),
                country:
                  addressFormData.permanentCountry.trim(),
              },
            }),
        },

        employment: {
          staffRoleId: staff.staffRole.id,
          designation: employmentFormData.designation.trim(),
          department: employmentFormData.department.trim(),
          employmentType: employmentFormData.employmentType,
          employmentStatus: employmentFormData.employmentStatus,
          joiningDate: employmentFormData.joiningDate,
          workLocationType: employmentFormData.workLocationType,

          ...(employmentFormData.workLocationType === 'DEPOT'
            ? { depotId: employmentFormData.assignedLocation }
            : {}),

          ...(employmentFormData.workLocationType === 'OTHER'
            ? {
              otherLocationName:
                employmentFormData.otherLocationName.trim(),
            }
            : {}),
        },

        ...(staff.education.length > 0 ||
          buildEducationPayload().length > 0
          ? { education: buildEducationPayload() }
          : {}),
      };

      await updateStaff(id, payload);

      navigate(`/staff/${id}`, {
        replace: true,
        state: {
          message: 'Staff information updated successfully.',
        },
      });
    } catch (err: unknown) {
      console.error('Failed to update staff:', err);

      const responseData = (
        err as {
          response?: {
            data?: {
              message?: string | string[];
            };
          };
        }
      ).response?.data;

      const backendMessage = responseData?.message;

      setError(
        Array.isArray(backendMessage)
          ? backendMessage.join(' ')
          : backendMessage ||
          'Unable to update staff information. Please check the details and try again.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  // --------------------------------------------------
  // LOADING
  // --------------------------------------------------

  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center gap-3">
        <LoaderCircle
          className="animate-spin text-[#6941A5]"
          size={22}
        />
        <span className="text-sm text-[#958AA1]">
          Loading staff information...
        </span>
      </div>
    );
  }

  // --------------------------------------------------
  // ERROR
  // --------------------------------------------------

  if (error && !staff) {
    return (
      <div className="rounded-xl border border-[#EAE2F3] bg-white p-6">
        <button
          type="button"
          onClick={() => navigate('/staff')}
          className="mb-4 flex items-center gap-2 text-sm font-medium text-[#6941A5]"
        >
          <ArrowLeft size={16} />
          Back to Staff
        </button>

        <p className="text-sm text-red-600">{error}</p>
      </div>
    );
  }

  if (!staff) return null;

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="space-y-5 pl-2.5">
      <button
        type="button"
        onClick={() => navigate(`/staff/${id}`)}
        className="flex items-center gap-2 text-sm font-medium text-[#6941A5] transition hover:text-[#523080]"
      >
        <ArrowLeft size={17} />
        Back to Staff Details
      </button>


      <form onSubmit={handleSubmit} className="space-y-5">
        {/* PAGE HEADER */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#958AA1]">
              Staff Management / Edit Staff
            </p>

            <h1 className="mt-1 text-lg font-semibold text-[#292333]">
              Edit Staff Information
            </h1>

            <p className="mt-0.5 text-xs text-[#958AA1]">
              Update the personal and employment details of {staff.firstName}{' '}
              {staff.lastName}
            </p>
          </div>

          <div className="w-fit rounded-md border border-dashed border-[#DCCEEB] bg-[#F8F4FC] px-3 py-2">
            <p className="text-[9px] font-semibold uppercase tracking-wider text-[#958AA1]">
              Employee ID
            </p>
            <p className="mt-0.5 text-xs font-semibold text-[#6941A5]">
              {staff.employeeId}
            </p>
          </div>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3">
            <p className="text-xs font-medium text-red-600">{error}</p>
          </div>
        )}

        {/* FORM SECTIONS */}
        <div className="space-y-5">
          <PersonalInformationForm
            formData={personalFormData}
            updateForm={updatePersonalForm}
          />

          <ContactInformationForm
            formData={contactFormData}
            updateForm={updateContactForm}
            showErrors={showErrors}
          />

          <AddressInformationForm
            formData={addressFormData}
            updateForm={updateAddressForm}
            showErrors={showErrors}
          />

          <EmploymentInformationForm
            formData={employmentFormData}
            updateForm={updateEmploymentForm}
            showErrors={showErrors}
          />

          <EducationalInformationForm
            formData={educationFormData}
            updateForm={updateEducationForm}
            showErrors={showErrors}
          />
        </div>

        {/* ACTIONS */}
        <div className="flex flex-col-reverse justify-end gap-2 border-t border-dashed border-[#E5D9F0] pt-4 sm:flex-row">
          <button
            type="button"
            disabled={isSaving}
            onClick={() => navigate(`/staff/${id}`)}
            className="rounded-md border border-[#E5D9F0] px-4 py-2 text-xs font-semibold text-[#746A80] transition hover:bg-[#F8F6FB] disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSaving}
            className="flex items-center justify-center gap-2 rounded-md bg-[#6941A5] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#523080] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? (
              <LoaderCircle size={14} className="animate-spin" />
            ) : (
              <Save size={14} />
            )}

            {isSaving ? 'Saving Changes...' : 'Save Changes'}
          </button>
        </div>
      </form>

    </div>
  );
}

export default EditStaffPage;