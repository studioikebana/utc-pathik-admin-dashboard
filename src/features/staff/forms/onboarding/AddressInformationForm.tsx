import { useState, type ReactNode } from 'react';

export interface AddressInformationData {
  currentHouseFlat: string;
  currentStreet: string;
  currentLandmark: string;
  currentCity: string;
  currentDistrict: string;
  currentState: string;
  currentPincode: string;
  currentCountry: string;

  sameAsCurrentAddress: boolean;

  permanentHouseFlat: string;
  permanentStreet: string;
  permanentLandmark: string;
  permanentCity: string;
  permanentDistrict: string;
  permanentState: string;
  permanentPincode: string;
  permanentCountry: string;
}

type Props = {
  formData: AddressInformationData;
  updateForm: (
    field: keyof AddressInformationData,
    value: string | boolean
  ) => void;
  showErrors?: boolean;
};

const inputClass =
  'h-10 w-full rounded border border-[#EAE2F3] bg-white px-3 text-[12px] font-medium text-[#292333] outline-none transition-all placeholder:font-normal placeholder:text-[#B2A9BB] focus:border-[#9B7BC2] focus:ring-2 focus:ring-[#6941A5]/10';

const labelClass =
  'mb-1.5 block text-[12px] font-semibold text-[#40364D]';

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
        {required && <span className="ml-1 text-[#D45B72]">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-[10px] text-[#D45B72]">{error}</p>
      )}
    </div>
  );
}

const indianStates = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
];

const countries = ['India'];

function SearchableDropdown({
  value,
  onChange,
  options,
  placeholder,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  error?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`${inputClass} flex cursor-pointer items-center justify-between ${error ? 'border-[#D45B72] focus:border-[#D45B72] focus:ring-[#D45B72]/10' : ''
          } ${!value ? 'text-[#B2A9BB]' : ''}`}
      >
        <span className="truncate">{value || placeholder}</span>
        <svg
          className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {isOpen && (
        <div className="absolute z-10 mt-1 w-full rounded-lg border border-[#EAE2F3] bg-white shadow-lg">
          <div className="border-b border-[#EAE2F3] p-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              className="h-8 w-full rounded border border-[#EAE2F3] px-2 text-[11px] outline-none focus:border-[#9B7BC2]"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <div className="max-h-48 overflow-y-auto">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <div
                  key={option}
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                    setSearchTerm('');
                  }}
                  className={`cursor-pointer px-3 py-2 text-[12px] transition-colors hover:bg-[#F1EBFA] ${value === option ? 'bg-[#F1EBFA] font-semibold text-[#6941A5]' : 'text-[#292333]'
                    }`}
                >
                  {option}
                </div>
              ))
            ) : (
              <div className="px-3 py-2 text-[12px] text-[#958AA1]">No results found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
export function validateAddressInformation(
  data: AddressInformationData
): Record<string, string> {
  const errors: Record<string, string> = {};

  const validateAddress = (prefix: 'current' | 'permanent') => {
    const fields = [
      { key: 'HouseFlat', label: 'House / Flat Number' },
      { key: 'Street', label: 'Street / Locality' },
      { key: 'City', label: 'Village / Town / City' },
      { key: 'District', label: 'District' },
      { key: 'State', label: 'State' },
      { key: 'Country', label: 'Country' },
    ];

    fields.forEach(({ key, label }) => {
      const value = data[`${prefix}${key}` as keyof AddressInformationData];

      if (typeof value !== 'string' || !value.trim()) {
        errors[`${prefix}${key}`] = `${label} is required`;
      }
    });

    const pincode = data[`${prefix}Pincode` as keyof AddressInformationData];

    if (!pincode) {
      errors[`${prefix}Pincode`] = 'PIN code is required';
    } else if (!/^[1-9]\d{5}$/.test(String(pincode))) {
      errors[`${prefix}Pincode`] = 'Enter a valid 6-digit PIN code';
    }
  };

  validateAddress('current');

  if (!data.sameAsCurrentAddress) {
    validateAddress('permanent');
  }

  return errors;
}

export default function AddressInformationForm({
  formData,
  updateForm,
  showErrors = false,
}: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validate = (field: string, value: string, currentFormData: AddressInformationData) => {
    let error = '';

    if (field.includes('Pincode')) {
      if (!value) error = 'PIN code is required';
      else if (value.length !== 6) error = 'PIN code must be exactly 6 digits';
    } else if (field.includes('HouseFlat') || field.includes('Street') || field.includes('City') || field.includes('District') || field.includes('State') || field.includes('Country')) {
      if (!value.trim()) error = 'This field is required';
    }

    return error;
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const error = validate(field, (formData as any)[field], formData);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const handleChange = (
    field: keyof AddressInformationData,
    value: string
  ) => {
    updateForm(field, value);

    if (formData.sameAsCurrentAddress && String(field).startsWith('current')) {
      const permanentField = String(field).replace(
        'current',
        'permanent'
      ) as keyof AddressInformationData;

      updateForm(permanentField, value);
    }

    if (touched[field] || showErrors) {
      const error = validate(
        String(field),
        value,
        { ...formData, [field]: value }
      );

      setErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const handleSameAsCurrentChange = (checked: boolean) => {
    updateForm('sameAsCurrentAddress', checked);

    if (checked) {
      updateForm('permanentHouseFlat', formData.currentHouseFlat);
      updateForm('permanentStreet', formData.currentStreet);
      updateForm('permanentLandmark', formData.currentLandmark);
      updateForm('permanentCity', formData.currentCity);
      updateForm('permanentDistrict', formData.currentDistrict);
      updateForm('permanentState', formData.currentState);
      updateForm('permanentPincode', formData.currentPincode);
      updateForm('permanentCountry', formData.currentCountry);
    }
  };

  const renderAddressFields = (
    prefix: 'current' | 'permanent'
  ) => {
    const isCurrent = prefix === 'current';

    const fields = isCurrent
      ? {
        house: formData.currentHouseFlat,
        street: formData.currentStreet,
        landmark: formData.currentLandmark,
        city: formData.currentCity,
        district: formData.currentDistrict,
        state: formData.currentState,
        pincode: formData.currentPincode,
        country: formData.currentCountry,
      }
      : {
        house: formData.permanentHouseFlat,
        street: formData.permanentStreet,
        landmark: formData.permanentLandmark,
        city: formData.permanentCity,
        district: formData.permanentDistrict,
        state: formData.permanentState,
        pincode: formData.permanentPincode,
        country: formData.permanentCountry,
      };

    const update = (
      field:
        | 'HouseFlat'
        | 'Street'
        | 'Landmark'
        | 'City'
        | 'District'
        | 'State'
        | 'Pincode'
        | 'Country',
      value: string
    ) => {
      const key = `${prefix}${field}` as keyof AddressInformationData;
      handleChange(key, value);
    };

    const getError = (field: string) => {
      const key = `${prefix}${field}`;
      return touched[key] ? errors[key] : '';
    };

    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormField label="House / Flat Number" required error={getError('HouseFlat')}>
          <input
            type="text"
            value={fields.house}
            onChange={(e) => update('HouseFlat', e.target.value)}
            onBlur={() => handleBlur(`${prefix}HouseFlat`)}
            placeholder="Enter house or flat number"
            className={`${inputClass} ${getError('HouseFlat') ? 'border-[#D45B72] focus:border-[#D45B72] focus:ring-[#D45B72]/10' : ''}`}
          />
        </FormField>

        <FormField label="Street / Locality / Area" required error={getError('Street')}>
          <input
            type="text"
            value={fields.street}
            onChange={(e) => update('Street', e.target.value)}
            onBlur={() => handleBlur(`${prefix}Street`)}
            placeholder="Enter street, locality or area"
            className={`${inputClass} ${getError('Street') ? 'border-[#D45B72] focus:border-[#D45B72] focus:ring-[#D45B72]/10' : ''}`}
          />
        </FormField>

        <FormField label="Landmark" error={getError('Landmark')}>
          <input
            type="text"
            value={fields.landmark}
            onChange={(e) => update('Landmark', e.target.value)}
            onBlur={() => handleBlur(`${prefix}Landmark`)}
            placeholder="Enter nearby landmark (optional)"
            className={inputClass}
          />
        </FormField>

        <FormField label="Village / Town / City" required error={getError('City')}>
          <input
            type="text"
            value={fields.city}
            onChange={(e) => update('City', e.target.value)}
            onBlur={() => handleBlur(`${prefix}City`)}
            placeholder="Enter village, town or city"
            className={`${inputClass} ${getError('City') ? 'border-[#D45B72] focus:border-[#D45B72] focus:ring-[#D45B72]/10' : ''}`}
          />
        </FormField>

        <FormField label="State" required error={getError('State')}>
          <select
            value={fields.state}
            onChange={(e) => {
              update('State', e.target.value);
              setTouched(prev => ({ ...prev, [`${prefix}State`]: true }));
            }}
            onBlur={() => handleBlur(`${prefix}State`)}
            className={`${inputClass} ${!fields.state ? 'text-[#B2A9BB]' : ''
              } ${getError('State') ? 'border-[#D45B72] focus:border-[#D45B72] focus:ring-[#D45B72]/10' : ''}`}
          >
            <option value="">Select state</option>
            {indianStates.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="District"
          required
          error={getError('District')}
        >
          <input
            type="text"
            value={fields.district}
            onChange={(e) => update('District', e.target.value)}
            onBlur={() => handleBlur(`${prefix}District`)}
            placeholder="Enter district"
            className={`${inputClass} ${getError('District')
                ? 'border-[#D45B72] focus:border-[#D45B72] focus:ring-[#D45B72]/10'
                : ''
              }`}
          />
        </FormField>



        <FormField label="PIN Code" required error={getError('Pincode')}>
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={fields.pincode}
            onChange={(e) =>
              update(
                'Pincode',
                e.target.value.replace(/\D/g, '').slice(0, 6)
              )
            }
            onBlur={() => handleBlur(`${prefix}Pincode`)}
            placeholder="Enter 6-digit PIN code"
            className={`${inputClass} ${getError('Pincode') ? 'border-[#D45B72] focus:border-[#D45B72] focus:ring-[#D45B72]/10' : ''}`}
          />
        </FormField>

        <FormField label="Country" required error={getError('Country')}>
          <select
            value={fields.country}
            onChange={(e) => {
              update('Country', e.target.value);
              setTouched(prev => ({ ...prev, [`${prefix}Country`]: true }));
            }}
            onBlur={() => handleBlur(`${prefix}Country`)}
            className={`${inputClass} ${!fields.country ? 'text-[#B2A9BB]' : ''
              } ${getError('Country') ? 'border-[#D45B72] focus:border-[#D45B72] focus:ring-[#D45B72]/10' : ''}`}
          >
            <option value="">Select country</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </FormField>
      </div>
    );
  };

  return (
    <div className="space-y-6">

    

      {/* CURRENT ADDRESS */}
      <section className="space-y-4">
        <div className="border-b border-dashed border-[#EAE2F3] pb-2">
          <h4 className="text-[12px] font-semibold text-[#40364D]">
            Current Address
          </h4>
          <p className="mt-0.5 text-[10px] text-[#958AA1]">
            Your present residential address.
          </p>
        </div>

        {renderAddressFields('current')}
      </section>

      {/* SAME ADDRESS CHECKBOX */}
      <div className="rounded-xl border border-[#EAE2F3] bg-[#FBF9FD] px-4 py-3">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={formData.sameAsCurrentAddress}
            onChange={(e) => handleSameAsCurrentChange(e.target.checked)}
            className="mt-0.5 h-4 w-4 cursor-pointer accent-[#6941A5]"
          />

          <span>
            <span className="block text-[12px] font-semibold text-[#40364D]">
              Permanent address is same as current address
            </span>
            <span className="mt-0.5 block text-[10px] text-[#958AA1]">
              Select this if both addresses are identical.
            </span>
          </span>
        </label>
      </div>

      {/* PERMANENT ADDRESS */}
      {!formData.sameAsCurrentAddress && (
        <section className="space-y-4">
          <div className="border-b border-dashed border-[#EAE2F3] pb-2">
            <h4 className="text-[12px] font-semibold text-[#40364D]">
              Permanent Address
            </h4>
            <p className="mt-0.5 text-[10px] text-[#958AA1]">
              Enter your permanent residential address.
            </p>
          </div>

          {renderAddressFields('permanent')}
        </section>
      )}
    </div>
  );
}