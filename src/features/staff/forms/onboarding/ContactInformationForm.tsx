
import { useState } from 'react';
import type { ReactNode } from 'react';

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
  'h-10 w-full rounded-md border border-[#EAE2F3] bg-white px-3 text-xs font-medium text-[#292333] outline-none transition-all placeholder:font-normal placeholder:text-[#B2A9BB] focus:border-[#9B7BC2] focus:ring-2 focus:ring-[#6941A5]/10';

const labelClass =
  'mb-1.5 block text-xs font-semibold text-[#40364D]';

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
  children: ReactNode;
}) {
  return (
    <div className="w-full">
      <label className={labelClass}>
        {label}
        {required && (
          <span className="ml-1 text-[#D45B72]">*</span>
        )}
      </label>

      {children}

      {error && (
        <p className="mt-1 text-[10px] text-[#D45B72]">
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
      <div className="flex items-center gap-2">

        <div
          className={[
            'flex h-10 shrink-0 items-center rounded-md border px-3 text-xs font-medium',
            hasError
              ? 'border-[#D45B72] bg-[#FDF2F4] text-[#D45B72]'
              : 'border-[#EAE2F3] bg-[#F8F6FA] text-[#40364D]',
          ].join(' ')}
        >
          🇮🇳 +91
        </div>

        <input
          type="tel"
          inputMode="numeric"
          maxLength={10}
          value={value}
          onChange={(event) =>
            onChange(
              event.target.value.replace(/\D/g, '').slice(0, 10)
            )
          }
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete="tel-national"
          className={[
            inputClass,
            'flex-1',
            hasError
              ? 'border-[#D45B72] focus:border-[#D45B72] focus:ring-[#D45B72]/10'
              : '',
          ].join(' ')}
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
  data: ContactInformationData
): Partial<Record<ContactField, string>> {
  const errors: Partial<Record<ContactField, string>> = {};

  const validIndianMobile = /^[6-9]\d{9}$/;

  if (!data.mobileNumber) {
    errors.mobileNumber = 'Mobile number is required';
  } else if (!validIndianMobile.test(data.mobileNumber)) {
    errors.mobileNumber = 'Enter a valid 10-digit Indian mobile number';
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
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.personalEmail.trim())
  ) {
    errors.personalEmail = 'Please enter a valid email address';
  }

  if (!data.emergencyContactName.trim()) {
    errors.emergencyContactName = 'Emergency contact name is required';
  }

  if (!data.emergencyContactNumber) {
    errors.emergencyContactNumber =
      'Emergency contact number is required';
  } else if (!validIndianMobile.test(data.emergencyContactNumber)) {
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
    <div className="space-y-6">

      {/* PRIMARY CONTACT DETAILS */}

      <section className="space-y-4">

        <div className="border-b border-dashed border-[#EAE2F3] pb-2">
          <h4 className="text-xs font-semibold text-[#40364D]">
            Primary Contact Details
          </h4>

          <p className="mt-0.5 text-[10px] text-[#958AA1]">
            Official and personal contact information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          {/* OFFICIAL EMAIL */}

          <FormField label="Official Email">
            <div className="relative">
              <input
                type="email"
                value={formData.officialEmail}
                readOnly
                placeholder="Will be generated after registration"
                className={`${inputClass} cursor-not-allowed bg-[#F8F6FA] pr-28 text-[#958AA1]`}
              />

              <span className="absolute right-2 top-1/2 -translate-y-1/2 rounded bg-[#F1EBFA] px-2 py-1 text-[9px] font-semibold text-[#6941A5]">
                System-generated
              </span>
            </div>
          </FormField>

          {/* PERSONAL EMAIL */}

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

          {/* MOBILE NUMBER */}

          <PhoneField
            label="Mobile Number"
            required
            value={formData.mobileNumber}
            onChange={(value) => handleChange('mobileNumber', value)}
            onBlur={() => handleBlur('mobileNumber')}
            placeholder="Enter mobile number"
            helperText="10-digit Indian mobile number"
            error={showFieldError('mobileNumber')}
          />

          {/* ALTERNATE MOBILE */}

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
      </section>

      {/* EMERGENCY CONTACT */}

      <section className="space-y-4">

        <div className="border-b border-dashed border-[#EAE2F3] pb-2">
          <h4 className="text-xs font-semibold text-[#40364D]">
            Emergency Contact
          </h4>

          <p className="mt-0.5 text-[10px] text-[#958AA1]">
            Details of a person to contact in case of an emergency.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          {/* CONTACT NAME */}

          <FormField
            label="Emergency Contact Name"
            required
            error={showFieldError('emergencyContactName')}
          >
            <input
              type="text"
              value={formData.emergencyContactName}
              onChange={(event) =>
                handleChange('emergencyContactName', event.target.value)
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

          {/* CONTACT NUMBER */}

          <PhoneField
            label="Emergency Contact Number"
            required
            value={formData.emergencyContactNumber}
            onChange={(value) =>
              handleChange('emergencyContactNumber', value)
            }
            onBlur={() => handleBlur('emergencyContactNumber')}
            placeholder="Enter 10-digit mobile number"
            error={showFieldError('emergencyContactNumber')}
          />

          {/* RELATIONSHIP */}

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
                  event.target.value
                )
              }
              onBlur={() => handleBlur('emergencyContactRelationship')}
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
      </section>

      {/* REQUIRED FIELD NOTE */}

      <p className="text-[10px] text-[#958AA1]">
        <span className="font-semibold text-[#D45B72]">*</span>
        {' '}Fields marked with an asterisk are required.
      </p>

    </div>
  );
}
