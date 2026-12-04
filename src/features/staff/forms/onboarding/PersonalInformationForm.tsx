
import type { ReactNode } from 'react';

// --------------------------------------------------
// TYPES
// --------------------------------------------------

export interface PersonalInformationData {
  firstName: string;
  middleName: string;
  lastName: string;
  fatherName: string;
  motherName: string;
  gender: string;
  dateOfBirth: string;
  bloodGroup: string;
  maritalStatus: string;
  nationality: string;
}

type Props = {
  formData: PersonalInformationData;
  updateForm: (
    field: keyof PersonalInformationData,
    value: string
  ) => void;
};

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const inputClass =
  'h-10 w-full rounded-md border border-[#EAE2F3] bg-white px-3 text-xs font-medium text-[#292333] outline-none transition placeholder:font-normal placeholder:text-[#A69AAF] focus:border-[#BDA6D8] focus:ring-2 focus:ring-[#F1EBFA]';

const labelClass =
  'mb-1.5 block text-xs font-semibold text-[#746A80]';

function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="w-full">
      <label className={labelClass}>
        {label}
        {required && (
          <span className="ml-1 text-[#D14343]">*</span>
        )}
      </label>
      {children}
    </div>
  );
}

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const getLocalDate = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

export default function PersonalInformationForm({
  formData,
  updateForm,
}: Props) {
  return (
    <div className="space-y-5">

      {/* PERSONAL DETAILS */}

      <div className="grid grid-cols-1 gap-x-4 gap-y-4 md:grid-cols-2">

        {/* FIRST NAME */}

        <FormField label="First Name" required>
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) => updateForm('firstName', e.target.value)}
            placeholder="Enter first name"
            autoComplete="given-name"
            required
            className={inputClass}
          />
        </FormField>

        {/* MIDDLE NAME */}

        <FormField label="Middle Name">
          <input
            type="text"
            value={formData.middleName}
            onChange={(e) => updateForm('middleName', e.target.value)}
            placeholder="Enter middle name"
            autoComplete="additional-name"
            className={inputClass}
          />
        </FormField>

        {/* LAST NAME */}

        <FormField label="Last Name / Surname">
          <input
            type="text"
            value={formData.lastName}
            onChange={(e) => updateForm('lastName', e.target.value)}
            placeholder="Enter last name / surname"
            autoComplete="family-name"
            className={inputClass}
          />
        </FormField>

        {/* FATHER NAME */}

        <FormField label="Father's Name" required>
          <input
            type="text"
            value={formData.fatherName}
            onChange={(e) => updateForm('fatherName', e.target.value)}
            placeholder="Enter father's name"
            required
            className={inputClass}
          />
        </FormField>

        {/* MOTHER NAME */}

        <FormField label="Mother's Name">
          <input
            type="text"
            value={formData.motherName}
            onChange={(e) => updateForm('motherName', e.target.value)}
            placeholder="Enter mother's name"
            className={inputClass}
          />
        </FormField>

        {/* GENDER */}

        <FormField label="Gender" required>
          <select
            value={formData.gender}
            onChange={(e) => updateForm('gender', e.target.value)}
            required
            className={inputClass}
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </FormField>

        {/* DATE OF BIRTH */}

        <FormField label="Date of Birth" required>
          <input
            type="date"
            value={formData.dateOfBirth}
            max={getLocalDate()}
            onChange={(e) => updateForm('dateOfBirth', e.target.value)}
            required
            className={inputClass}
          />
        </FormField>

        {/* BLOOD GROUP */}

        <FormField label="Blood Group">
          <select
            value={formData.bloodGroup}
            onChange={(e) => updateForm('bloodGroup', e.target.value)}
            className={inputClass}
          >
            <option value="">Select blood group</option>
            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(
              (group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              )
            )}
          </select>
        </FormField>

        {/* MARITAL STATUS */}

        <FormField label="Marital Status">
          <select
            value={formData.maritalStatus}
            onChange={(e) => updateForm('maritalStatus', e.target.value)}
            className={inputClass}
          >
            <option value="">Select marital status</option>
            <option value="Single">Single</option>
            <option value="Married">Married</option>
            <option value="Divorced">Divorced</option>
            <option value="Widowed">Widowed</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </FormField>

        {/* NATIONALITY */}

        <FormField label="Nationality" required>
          <select
            value={formData.nationality}
            onChange={(e) => updateForm('nationality', e.target.value)}
            required
            className={inputClass}
          >
            <option value="">Select nationality</option>
            <option value="Indian">Indian</option>
            <option value="Other">Other</option>
          </select>
        </FormField>

      </div>

      {/* REQUIRED FIELD NOTE */}

      <p className="text-[10px] text-[#958AA1]">
        <span className="font-semibold text-[#D14343]">*</span>
        {' '}Fields marked with an asterisk are required.
      </p>

    </div>
  );
}
