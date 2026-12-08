
import type { ReactNode } from 'react';
import {
  UserRound,
  UsersRound,
  Fingerprint,
} from 'lucide-react';
import TicketContainer from '../../../components/TicketContainer';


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
  staffRole: string;
}

type Props = {
  formData: PersonalInformationData;
  updateForm: (
    field: keyof PersonalInformationData,
    value: string,
  ) => void;
};

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const inputClass =
  'h-9 w-full rounded border border-[#E5D9F0] bg-white px-3 text-xs font-medium text-[#40364D] outline-none transition placeholder:font-normal placeholder:text-[#B2A9BB] hover:border-[#CDBBE0] focus:border-[#9B7BC2] focus:ring-2 focus:ring-[#6941A5]/10';

const labelClass =
  'mb-1.5 block text-xs font-semibold text-[#5B5068]';

// --------------------------------------------------
// FIELD COMPONENT
// --------------------------------------------------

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
    <div className="min-w-0">
      <label className={labelClass}>
        {label}
        {required && (
          <span className="ml-1 text-[#D45B72]">*</span>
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
    <TicketContainer
      title="Personal Information"
      subtitle="Basic identity and personal details of the staff member"
      sideLabel="PERSONAL"
      icon={UserRound}
    >
      {/* NAME DETAILS */}
      <section>
        <div className="flex items-center gap-2 border-b border-dashed border-[#E5D9F0] bg-[#FCFAFE] px-4 py-2">
          <UsersRound size={13} className="text-[#6941A5]" />

          <h5 className="text-xs font-semibold text-[#40364D]">
            Name Details
          </h5>

          <span className="ml-auto text-[10px] text-[#A397B0]">
            Identity Information
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-3 px-4 py-3 sm:grid-cols-2">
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

          <FormField label="Mother's Name">
            <input
              type="text"
              value={formData.motherName}
              onChange={(e) => updateForm('motherName', e.target.value)}
              placeholder="Enter mother's name"
              className={inputClass}
            />
          </FormField>
        </div>
      </section>

      {/* PERSONAL DETAILS */}
      <section className="border-t border-dashed border-[#E5D9F0]">
        <div className="flex items-center gap-2 border-b border-dashed border-[#E5D9F0] bg-[#FCFAFE] px-4 py-2">
          <Fingerprint size={13} className="text-[#6941A5]" />

          <h5 className="text-xs font-semibold text-[#40364D]">
            Personal Details
          </h5>

          <span className="ml-auto text-[10px] text-[#A397B0]">
            Demographic Information
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-3 px-4 py-3 sm:grid-cols-2">
          <FormField label="Gender" required>
            <select
              value={formData.gender}
              onChange={(e) => updateForm('gender', e.target.value)}
              required
              className={`${inputClass} ${
                !formData.gender ? 'text-[#B2A9BB]' : ''
              }`}
            >
              <option value="">Select gender</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
              <option value="PREFER_NOT_TO_SAY">
                Prefer not to say
              </option>
            </select>
          </FormField>

          <FormField label="Date of Birth" required>
            <input
              type="date"
              value={formData.dateOfBirth}
              max={getLocalDate()}
              onChange={(e) =>
                updateForm('dateOfBirth', e.target.value)
              }
              required
              className={inputClass}
            />
          </FormField>

          <FormField label="Blood Group">
            <select
              value={formData.bloodGroup}
              onChange={(e) => updateForm('bloodGroup', e.target.value)}
              className={`${inputClass} ${
                !formData.bloodGroup ? 'text-[#B2A9BB]' : ''
              }`}
            >
              <option value="">Select blood group</option>

              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(
                (group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ),
              )}
            </select>
          </FormField>

          <FormField label="Marital Status">
            <select
              value={formData.maritalStatus}
              onChange={(e) =>
                updateForm('maritalStatus', e.target.value)
              }
              className={`${inputClass} ${
                !formData.maritalStatus ? 'text-[#B2A9BB]' : ''
              }`}
            >
              <option value="">Select marital status</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Divorced">Divorced</option>
              <option value="Widowed">Widowed</option>
              <option value="Prefer not to say">
                Prefer not to say
              </option>
            </select>
          </FormField>

          <FormField label="Nationality" required>
            <select
              value={formData.nationality}
              onChange={(e) =>
                updateForm('nationality', e.target.value)
              }
              required
              className={`${inputClass} ${
                !formData.nationality ? 'text-[#B2A9BB]' : ''
              }`}
            >
              <option value="">Select nationality</option>
              <option value="Indian">Indian</option>
              <option value="Other">Other</option>
            </select>
          </FormField>
        </div>
      </section>

      {/* FOOTER */}
      <div className="border-t border-dashed border-[#E5D9F0] bg-[#FBF9FD] px-4 py-2">
        <p className="text-[10px] text-[#958AA1]">
          <span className="font-semibold text-[#D45B72]">*</span>
          {' '}Fields marked with an asterisk are required.
        </p>
      </div>
    </TicketContainer>
  );
}
