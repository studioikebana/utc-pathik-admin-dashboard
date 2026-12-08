
import { useState } from 'react';
import {
  ContactRound,
  Mail,
  Phone,
  ShieldCheck,
  HeartPulse,
} from 'lucide-react';

// --------------------------------------------------
// TYPES
// --------------------------------------------------

export interface ContactInformationData {
  officialEmail: string;
  personalEmail: string;
  mobileNumber: string;
  alternateMobileNumber: string;
  emergencyContactName: string;
  emergencyContactNumber: string;
  emergencyContactRelationship: string;
}

type ContactField = keyof ContactInformationData;

type Props = {
  formData: ContactInformationData;
  updateForm: (field: ContactField, value: string) => void;
  showErrors?: boolean;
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
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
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

      {error && (
        <p className="mt-1 text-[10px] font-medium text-[#D45B72]">
          {error}
        </p>
      )}
    </div>
  );
}

// --------------------------------------------------
// PHONE FIELD
// --------------------------------------------------

function PhoneField({
  label,
  required,
  value,
  onChange,
  onBlur,
  placeholder,
  helperText,
  error,
}: {
  label: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  placeholder: string;
  helperText?: string;
  error?: string;
}) {
  const hasError = Boolean(error);

  return (
    <FormField label={label} required={required} error={error}>
      <div
        className={[
          'flex h-9 overflow-hidden rounded border bg-white transition',
          hasError
            ? 'border-[#D45B72] focus-within:ring-2 focus-within:ring-[#D45B72]/10'
            : 'border-[#E5D9F0] hover:border-[#CDBBE0] focus-within:border-[#9B7BC2] focus-within:ring-2 focus-within:ring-[#6941A5]/10',
        ].join(' ')}
      >
        <div className="flex shrink-0 items-center gap-1.5 border-r border-dashed border-[#E5D9F0] bg-[#F8F4FC] px-3 text-xs font-semibold text-[#6941A5]">
          <span>🇮🇳</span>
          <span>+91</span>
        </div>

        <input
          type="tel"
          inputMode="numeric"
          maxLength={10}
          value={value}
          onChange={(event) =>
            onChange(
              event.target.value.replace(/\D/g, '').slice(0, 10),
            )
          }
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete="tel-national"
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-xs font-medium text-[#40364D] outline-none placeholder:font-normal placeholder:text-[#B2A9BB]"
        />
      </div>

      {!hasError && helperText && (
        <p className="mt-1 text-[10px] text-[#958AA1]">
          {helperText}
        </p>
      )}
    </FormField>
  );
}

// --------------------------------------------------
// RELATIONSHIPS
// --------------------------------------------------

const relationships = [
  'Father',
  'Mother',
  'Spouse',
  'Brother',
  'Sister',
  'Son',
  'Daughter',
  'Other',
];

// --------------------------------------------------
// VALIDATION
// --------------------------------------------------

export function validateContactInformation(
  data: ContactInformationData,
): Partial<Record<ContactField, string>> {
  const errors: Partial<Record<ContactField, string>> = {};

  const validIndianMobile = /^[6-9]\d{9}$/;

  if (!data.mobileNumber) {
    errors.mobileNumber = 'Mobile number is required';
  } else if (!validIndianMobile.test(data.mobileNumber)) {
    errors.mobileNumber =
      'Enter a valid 10-digit Indian mobile number';
  }

  if (
    data.alternateMobileNumber &&
    !validIndianMobile.test(data.alternateMobileNumber)
  ) {
    errors.alternateMobileNumber =
      'Enter a valid 10-digit Indian mobile number';
  } else if (
    data.alternateMobileNumber &&
    data.alternateMobileNumber === data.mobileNumber
  ) {
    errors.alternateMobileNumber =
      'Alternate number must differ from primary number';
  }

  if (
    data.personalEmail &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      data.personalEmail.trim(),
    )
  ) {
    errors.personalEmail = 'Please enter a valid email address';
  }

  if (!data.emergencyContactName.trim()) {
    errors.emergencyContactName =
      'Emergency contact name is required';
  }

  if (!data.emergencyContactNumber) {
    errors.emergencyContactNumber =
      'Emergency contact number is required';
  } else if (
    !validIndianMobile.test(data.emergencyContactNumber)
  ) {
    errors.emergencyContactNumber =
      'Enter a valid 10-digit Indian mobile number';
  }

  if (!data.emergencyContactRelationship) {
    errors.emergencyContactRelationship =
      'Please select a relationship';
  }

  return errors;
}

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

export default function ContactInformationForm({
  formData,
  updateForm,
  showErrors = false,
}: Props) {
  const [touched, setTouched] = useState<
    Partial<Record<ContactField, boolean>>
  >({});

  const errors = validateContactInformation(formData);

  const showFieldError = (field: ContactField) =>
    (touched[field] || showErrors) ? errors[field] : '';

  const handleBlur = (field: ContactField) => {
    setTouched((previous) => ({
      ...previous,
      [field]: true,
    }));
  };

  const handleChange = (field: ContactField, value: string) => {
    updateForm(field, value);
  };

  return (
    <section className="overflow-hidden rounded-lg border border-[#E5D9F0] bg-white">
      <div className="flex">

        {/* ------------------------------------- */}
        {/* TICKET SIDE STRIP                     */}
        {/* ------------------------------------- */}

        <div className="relative flex shrink-0 flex-col items-center justify-center border-r border-dashed border-[#DCCEEB] bg-[#F8F4FC] px-1">

          {/* Ticket Cut-outs */}
          <div className="absolute -left-[7px] top-[-7px] h-3.5 w-3.5 rounded-full border border-[#E5D9F0] bg-white" />
          <div className="absolute -left-[7px] bottom-[-7px] h-3.5 w-3.5 rounded-full border border-[#E5D9F0] bg-white" />

          <div className="flex flex-col items-center gap-3 py-4">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-[#6941A5] text-white">
              <ContactRound size={14} />
            </div>

            <span className="rotate-180 text-xs font-bold text-[#6941A5] [writing-mode:vertical-rl]">
              UTC PATHIK
            </span>

            <div className="h-6 border-l border-dashed border-[#C9B5DF]" />

            <span className="rotate-180 text-xs font-medium tracking-wider text-[#958AA1] [writing-mode:vertical-rl]">
              CONTACT
            </span>
          </div>
        </div>

        {/* ------------------------------------- */}
        {/* MAIN TICKET                           */}
        {/* ------------------------------------- */}

        <div className="min-w-0 flex-1">

          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-dashed border-[#E5D9F0] bg-[#FBF9FD] px-4 py-2.5">
            <div className="min-w-0">
              <h4 className="text-sm font-semibold text-[#40364D]">
                Contact Information
              </h4>
              <p className="mt-0.5 text-xs text-[#958AA1]">
                Personal, official and emergency contact details
              </p>
            </div>

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1EBFA] text-[#6941A5]">
              <ContactRound size={16} />
            </div>
          </div>

          {/* ------------------------------------- */}
          {/* PRIMARY CONTACT DETAILS               */}
          {/* ------------------------------------- */}

          <div>
            <div className="flex items-center gap-2 border-b border-dashed border-[#E5D9F0] bg-[#FCFAFE] px-4 py-2">
              <Mail size={13} className="text-[#6941A5]" />

              <h5 className="text-xs font-semibold text-[#40364D]">
                Primary Contact Details
              </h5>

              <span className="ml-auto text-[10px] text-[#A397B0]">
                Official & Personal
              </span>
            </div>

            <div className="grid grid-cols-1 gap-x-5 gap-y-3 px-4 py-3 sm:grid-cols-2">

              {/* Official Email */}
              <FormField label="Official Email">
                <div className="relative">
                  <input
                    type="email"
                    value={formData.officialEmail}
                    readOnly
                    placeholder="Will be generated after registration"
                    className={`${inputClass} cursor-not-allowed bg-[#F8F6FA] pr-28 text-[#958AA1]`}
                  />

                  <span className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 rounded bg-[#F1EBFA] px-2 py-1 text-[9px] font-semibold text-[#6941A5]">
                    <ShieldCheck size={11} />
                    System
                  </span>
                </div>
                <p className="mt-1 text-[10px] text-[#958AA1]">
                  Automatically generated after staff registration.
                </p>
              </FormField>

              {/* Personal Email */}
              <FormField
                label="Personal Email"
                error={showFieldError('personalEmail')}
              >
                <input
                  type="email"
                  value={formData.personalEmail}
                  onChange={(event) =>
                    handleChange('personalEmail', event.target.value)
                  }
                  onBlur={() => handleBlur('personalEmail')}
                  placeholder="Enter personal email"
                  autoComplete="email"
                  className={[
                    inputClass,
                    showFieldError('personalEmail')
                      ? 'border-[#D45B72] focus:border-[#D45B72]'
                      : '',
                  ].join(' ')}
                />
              </FormField>

              {/* Mobile Number */}
              <PhoneField
                label="Mobile Number"
                required
                value={formData.mobileNumber}
                onChange={(value) =>
                  handleChange('mobileNumber', value)
                }
                onBlur={() => handleBlur('mobileNumber')}
                placeholder="Enter mobile number"
                helperText="10-digit Indian mobile number"
                error={showFieldError('mobileNumber')}
              />

              {/* Alternate Mobile */}
              <PhoneField
                label="Alternate Mobile Number"
                value={formData.alternateMobileNumber}
                onChange={(value) =>
                  handleChange('alternateMobileNumber', value)
                }
                onBlur={() => handleBlur('alternateMobileNumber')}
                placeholder="Enter alternate mobile number"
                error={showFieldError('alternateMobileNumber')}
              />
            </div>
          </div>

          {/* ------------------------------------- */}
          {/* EMERGENCY CONTACT                     */}
          {/* ------------------------------------- */}

          <div className="border-t border-dashed border-[#E5D9F0]">
            <div className="flex items-center gap-2 border-b border-dashed border-[#E5D9F0] bg-[#FCFAFE] px-4 py-2">
              <HeartPulse size={13} className="text-[#6941A5]" />

              <h5 className="text-xs font-semibold text-[#40364D]">
                Emergency Contact
              </h5>

              <span className="ml-auto text-[10px] text-[#A397B0]">
                Emergency Details
              </span>
            </div>

            <div className="grid grid-cols-1 gap-x-5 gap-y-3 px-4 py-3 sm:grid-cols-2">

              {/* Contact Name */}
              <FormField
                label="Emergency Contact Name"
                required
                error={showFieldError('emergencyContactName')}
              >
                <input
                  type="text"
                  value={formData.emergencyContactName}
                  onChange={(event) =>
                    handleChange(
                      'emergencyContactName',
                      event.target.value,
                    )
                  }
                  onBlur={() => handleBlur('emergencyContactName')}
                  placeholder="Enter contact person's name"
                  className={[
                    inputClass,
                    showFieldError('emergencyContactName')
                      ? 'border-[#D45B72] focus:border-[#D45B72]'
                      : '',
                  ].join(' ')}
                />
              </FormField>

              {/* Contact Number */}
              <PhoneField
                label="Emergency Contact Number"
                required
                value={formData.emergencyContactNumber}
                onChange={(value) =>
                  handleChange('emergencyContactNumber', value)
                }
                onBlur={() => handleBlur('emergencyContactNumber')}
                placeholder="Enter mobile number"
                error={showFieldError('emergencyContactNumber')}
              />

              {/* Relationship */}
              <FormField
                label="Relationship"
                required
                error={showFieldError('emergencyContactRelationship')}
              >
                <select
                  value={formData.emergencyContactRelationship}
                  onChange={(event) =>
                    handleChange(
                      'emergencyContactRelationship',
                      event.target.value,
                    )
                  }
                  onBlur={() =>
                    handleBlur('emergencyContactRelationship')
                  }
                  className={[
                    inputClass,
                    !formData.emergencyContactRelationship
                      ? 'text-[#B2A9BB]'
                      : '',
                    showFieldError('emergencyContactRelationship')
                      ? 'border-[#D45B72] focus:border-[#D45B72]'
                      : '',
                  ].join(' ')}
                >
                  <option value="">Select relationship</option>

                  {relationships.map((relationship) => (
                    <option key={relationship} value={relationship}>
                      {relationship}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>
          </div>

          {/* ------------------------------------- */}
          {/* FOOTER                                */}
          {/* ------------------------------------- */}

          <div className="border-t border-dashed border-[#E5D9F0] bg-[#FBF9FD] px-4 py-2">
            <p className="text-[10px] text-[#958AA1]">
              <span className="font-semibold text-[#D45B72]">*</span>
              {' '}Fields marked with an asterisk are required.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
