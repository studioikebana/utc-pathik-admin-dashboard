import { useEffect, useState, type ReactNode } from 'react';
import { ChevronDown, Info, Search, Check } from 'lucide-react';

// --------------------------------------------------
// TYPES
// --------------------------------------------------

export interface EmploymentInformationData {
  employeeId: string;
  staffRole: string;
  designation: string;
  department: string;
  employmentType: string;
  employmentStatus: string;
  joiningDate: string;
  workLocationType: string;
  assignedLocation: string;
  otherLocationName: string;
}

type Props = {
  formData: EmploymentInformationData;
  updateForm: (
    field: keyof EmploymentInformationData,
    value: string
  ) => void;
  showErrors?: boolean;
};

// --------------------------------------------------
// CONSTANTS & CONFIG
// --------------------------------------------------

const roleConfig: Record<
  string,
  {
    designation: string;
    department: string;
    workLocationType: string;
  }
> = {
  'Super Admin': {
    designation: 'Super Admin',
    department: 'Administration',
    workLocationType: 'HEADQUARTERS',
  },
  'Operations Manager': {
    designation: 'Operations Manager',
    department: 'Operations',
    workLocationType: 'HEADQUARTERS',
  },
  'Fleet Manager': {
    designation: 'Fleet Manager',
    department: 'Fleet Management',
    workLocationType: 'HEADQUARTERS',
  },
  'Depot Manager': {
    designation: 'Depot Manager',
    department: 'Depot Operations',
    workLocationType: 'DEPOT',
  },
  Driver: {
    designation: 'Bus Driver',
    department: 'Operations',
    workLocationType: 'DEPOT',
  },
  Conductor: {
    designation: 'Bus Conductor',
    department: 'Operations',
    workLocationType: 'DEPOT',
  },
  'Customer Support Executive': {
    designation: 'Customer Support Executive',
    department: 'Customer Support',
    workLocationType: 'HEADQUARTERS',
  },
};

const employmentTypes = [
  { value: 'PERMANENT', label: 'Permanent' },
  { value: 'CONTRACT', label: 'Contract' },
  { value: 'TEMPORARY', label: 'Temporary' },
];

const employmentStatuses = [
  { value: 'ACTIVE', label: 'Active' },
  { value: 'PROBATION', label: 'Probation' },
  { value: 'ON_LEAVE', label: 'On Leave' },
  { value: 'SUSPENDED', label: 'Suspended' },
  { value: 'INACTIVE', label: 'Inactive' },
];

const workLocationTypes = [
  { value: 'HEADQUARTERS', label: 'Headquarters' },
  { value: 'DEPOT', label: 'Depot' },
  { value: 'OTHER', label: 'Other' },
];

const registeredDepots = [
  'Dehradun Depot',
  'Dehradun Hill Depot',
  'Dehradun Rural Depot',
  'Roorkee Depot',
  'Haridwar Depot',
  'Rishikesh Depot',
  'Kotdwar Depot',
  'Almora Depot',
  'Ranikhet Depot',
  'Bhowali Depot',
  'Kathgodam Depot',
  'Haldwani Depot',
  'Rudrapur Depot',
  'Kashipur Depot',
  'Ramnagar Depot',
  'Tanakpur Depot',
  'Lohaghat Depot',
  'Pithoragarh Depot',
];

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const inputClass =
  'h-10 w-full rounded border border-[#EAE2F3] bg-white px-3 text-xs font-medium text-[#292333] outline-none transition-all placeholder:font-normal placeholder:text-[#B2A9BB] focus:border-[#9B7BC2] focus:ring-2 focus:ring-[#6941A5]/10 disabled:cursor-not-allowed disabled:bg-[#F8F9FA] disabled:text-[#958AA1]';

const labelClass =
  'mb-1.5 block text-xs font-semibold text-[#40364D]';

const errorClass =
  'mt-1 text-xs text-[#D45B72]';

// --------------------------------------------------
// HELPERS & VALIDATION
// --------------------------------------------------

function getLocalDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function validateEmploymentInformation(
  data: EmploymentInformationData
): Record<string, string> {
  const errors: Record<string, string> = {};
  const today = getLocalDate();

  if (!data.staffRole) {
    errors.staffRole = 'Staff role is required';
  }

  if (!data.designation.trim()) {
    errors.designation = 'Designation is required';
  }

  if (!data.department.trim()) {
    errors.department = 'Department is required';
  }

  if (!data.employmentType) {
    errors.employmentType = 'Employment type is required';
  }

  if (!data.employmentStatus) {
    errors.employmentStatus = 'Employment status is required';
  }

  if (!data.joiningDate) {
    errors.joiningDate = 'Joining date is required';
  } else if (data.joiningDate > today) {
    errors.joiningDate = 'Joining date cannot be in the future';
  }

  if (!data.workLocationType) {
    errors.workLocationType = 'Work location type is required';
  }

  if (
    data.workLocationType === 'DEPOT' &&
    !data.assignedLocation.trim()
  ) {
    errors.assignedLocation = 'Please select an assigned depot';
  }

  if (
    data.workLocationType === 'OTHER' &&
    !data.otherLocationName.trim()
  ) {
    errors.otherLocationName = 'Location name is required';
  }

  return errors;
}

// --------------------------------------------------
// REUSABLE COMPONENTS
// --------------------------------------------------

function InfoTooltip({ text }: { text: string }) {
  return (
    <span className="group relative inline-flex">
      <Info
        size={13}
        strokeWidth={1.8}
        className="cursor-help text-[#958AA1] transition-colors group-hover:text-[#6941A5]"
      />
      <span className="pointer-events-none absolute bottom-full left-0 z-30 mb-2 hidden w-60 rounded-md bg-[#292333] px-3 py-2 text-[10px] font-normal leading-relaxed text-white shadow-lg group-hover:block">
        {text}
      </span>
    </span>
  );
}

function FormField({
  label,
  required,
  infoText,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  infoText?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label className={labelClass}>
        <span className="flex items-center gap-1">
          {label}
          {required && <span className="text-[#D45B72]">*</span>}
          {infoText && <InfoTooltip text={infoText} />}
        </span>
      </label>

      {children}

      {error && <p className={errorClass}>{error}</p>}
    </div>
  );
}

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-lg border border-[#EAE2F3] bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-dashed border-[#EAE2F3] bg-[#FBF9FD] px-4 py-3">
        <div className="min-w-0">
          <h4 className="text-xs font-semibold text-[#40364D]">
            {title}
          </h4>
          <p className="mt-0.5 text-xs text-[#958AA1]">
            {description}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-2">
        {children}
      </div>
    </section>
  );
}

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
  const [search, setSearch] = useState('');
  const hasError = Boolean(error);

  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`h-10 w-full rounded border bg-white px-3 text-xs font-medium text-[#292333] outline-none transition-all focus:ring-2 flex items-center justify-between text-left ${
          hasError
            ? 'border-[#D45B72] focus:border-[#D45B72] focus:ring-[#D45B72]/10'
            : 'border-[#EAE2F3] focus:border-[#9B7BC2] focus:ring-[#6941A5]/10'
        }`}
      >
        <span className={value ? 'truncate' : 'truncate text-[#B2A9BB]'}>
          {value || placeholder}
        </span>
        <ChevronDown
          size={15}
          className={`shrink-0 text-[#958AA1] transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-30 mt-1 w-full overflow-hidden rounded-md border border-[#EAE2F3] bg-white shadow-lg">
          <div className="border-b border-[#EAE2F3] p-2">
            <div className="relative">
              <Search
                size={13}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#958AA1]"
              />
              <input
                autoFocus
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search depot..."
                className="h-8 w-full rounded border border-[#EAE2F3] bg-white pl-8 pr-2 text-[11px] outline-none focus:border-[#9B7BC2]"
              />
            </div>
          </div>

          <div className="max-h-48 overflow-y-auto p-1">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <button
                  type="button"
                  key={option}
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                    setSearch('');
                  }}
                  className={`flex w-full items-center justify-between rounded px-3 py-2 text-left text-[11px] transition-colors hover:bg-[#F1EBFA] ${
                    value === option
                      ? 'bg-[#F1EBFA] font-semibold text-[#6941A5]'
                      : 'text-[#40364D]'
                  }`}
                >
                  {option}
                  {value === option && (
                    <Check size={13} className="text-[#6941A5]" />
                  )}
                </button>
              ))
            ) : (
              <p className="px-3 py-3 text-center text-[11px] text-[#958AA1]">
                No matching depot found
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// --------------------------------------------------
// MAIN FORM
// --------------------------------------------------

export default function EmploymentInformationForm({
  formData,
  updateForm,
  showErrors = false,
}: Props) {
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const today = getLocalDate();

  // Apply role defaults when the selected role changes.
  useEffect(() => {
    const config = roleConfig[formData.staffRole];

    if (!config) return;

    if (!formData.designation) {
      updateForm('designation', config.designation);
    }

    if (!formData.department) {
      updateForm('department', config.department);
    }

    if (!formData.workLocationType) {
      updateForm('workLocationType', config.workLocationType);
    }

    if (
      config.workLocationType === 'HEADQUARTERS' &&
      !formData.assignedLocation
    ) {
      updateForm('assignedLocation', 'Company Headquarters');
    }
  }, [formData.staffRole, formData.designation, formData.department, formData.workLocationType, formData.assignedLocation, updateForm]);

  const errors = validateEmploymentInformation(formData);

  const getError = (field: keyof EmploymentInformationData) =>
    showErrors || touched[field] ? errors[field] ?? '' : '';

  const getInputClass = (field: keyof EmploymentInformationData) =>
    `${inputClass} ${getError(field) ? 'border-[#D45B72] focus:border-[#D45B72] focus:ring-[#D45B72]/10' : ''}`;

  const handleChange = (
    field: keyof EmploymentInformationData,
    value: string
  ) => {
    updateForm(field, value);
  };

  const handleBlur = (field: keyof EmploymentInformationData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const isDepot = formData.workLocationType === 'DEPOT';
  const isOther = formData.workLocationType === 'OTHER';
  const isHeadquarters = formData.workLocationType === 'HEADQUARTERS';

  return (
    <div className="space-y-4">
      {/* Employment Details */}
      <SectionCard
        title="Employment Information"
        description="Configure the employee's official role, employment terms and assigned work location."
      >
        <FormField label="Employee ID" infoText="Generated by the system after successful registration.">
          <div className="relative">
            <input
              value={formData.employeeId || 'Generated after registration'}
              readOnly
              className={`${inputClass} cursor-not-allowed bg-[#F8F9FA] pr-28 text-[#958AA1]`}
            />
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded bg-[#F1EBFA] px-2 py-1 text-[9px] font-semibold text-[#6941A5]">
              AUTO GENERATED
            </span>
          </div>
        </FormField>

        <FormField label="Staff Role" required>
          <div className="flex h-10 items-center justify-between rounded border border-[#D9CBE8] bg-[#F1EBFA] px-3">
            <span className="text-xs font-semibold text-[#6941A5]">
              {formData.staffRole || 'Not selected'}
            </span>
            <span className="text-[9px] font-semibold tracking-wide text-[#6941A5]">
              PRESELECTED
            </span>
          </div>
        </FormField>

        <FormField
          label="Designation"
          required
          infoText="Suggested according to the selected role. An authorized administrator can edit it."
          error={getError('designation')}
        >
          <input
            value={formData.designation}
            onChange={(e) => handleChange('designation', e.target.value)}
            onBlur={() => handleBlur('designation')}
            placeholder="Enter designation"
            className={getInputClass('designation')}
          />
        </FormField>

        <FormField
          label="Department"
          required
          infoText="Automatically assigned according to the selected role."
          error={getError('department')}
        >
          <input
            value={formData.department}
            readOnly
            className={`${inputClass} cursor-not-allowed bg-[#F8F9FA]`}
          />
        </FormField>

        <FormField
          label="Employment Type"
          required
          error={getError('employmentType')}
        >
          <select
            value={formData.employmentType}
            onChange={(e) => handleChange('employmentType', e.target.value)}
            onBlur={() => handleBlur('employmentType')}
            className={`${getInputClass('employmentType')} ${!formData.employmentType ? 'text-[#B2A9BB]' : ''}`}
          >
            <option value="">Select employment type</option>
            {employmentTypes.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="Employment Status"
          required
          error={getError('employmentStatus')}
        >
          <select
            value={formData.employmentStatus}
            onChange={(e) => handleChange('employmentStatus', e.target.value)}
            onBlur={() => handleBlur('employmentStatus')}
            className={`${getInputClass('employmentStatus')} ${!formData.employmentStatus ? 'text-[#B2A9BB]' : ''}`}
          >
            <option value="">Select employment status</option>
            {employmentStatuses.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="Joining Date"
          required
          error={getError('joiningDate')}
        >
          <input
            type="date"
            value={formData.joiningDate}
            max={today}
            onChange={(e) => handleChange('joiningDate', e.target.value)}
            onBlur={() => handleBlur('joiningDate')}
            className={getInputClass('joiningDate')}
          />
        </FormField>
      </SectionCard>

      {/* Work Location */}
      <SectionCard
        title="Work Location"
        description="Assign the employee to their primary work location."
      >
        <FormField
          label="Work Location Type"
          required
          error={getError('workLocationType')}
          infoText="Suggested according to the selected role. You can change it if required."
        >
          <select
            value={formData.workLocationType}
            onChange={(e) => {
              handleChange('workLocationType', e.target.value);
              handleChange('assignedLocation', '');
              handleChange('otherLocationName', '');
            }}
            onBlur={() => handleBlur('workLocationType')}
            className={`${getInputClass('workLocationType')} ${!formData.workLocationType ? 'text-[#B2A9BB]' : ''}`}
          >
            <option value="">Select work location type</option>
            {workLocationTypes.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </FormField>

        {isHeadquarters && (
          <FormField label="Assigned Location">
            <input
              value="Company Headquarters"
              readOnly
              className={`${inputClass} cursor-not-allowed bg-[#F8F9FA]`}
            />
          </FormField>
        )}

        {isDepot && (
          <FormField
            label="Assigned Depot"
            required
            error={getError('assignedLocation')}
            infoText="Select the depot where the employee will be primarily assigned."
          >
            <SearchableDropdown
              value={formData.assignedLocation}
              onChange={(value) => handleChange('assignedLocation', value)}
              options={registeredDepots}
              placeholder="Search and select depot"
              error={getError('assignedLocation')}
            />
          </FormField>
        )}

        {isOther && (
          <FormField
            label="Location Name / Address"
            required
            error={getError('otherLocationName')}
          >
            <input
              value={formData.otherLocationName}
              onChange={(e) => handleChange('otherLocationName', e.target.value)}
              onBlur={() => handleBlur('otherLocationName')}
              placeholder="Enter location name or address"
              className={getInputClass('otherLocationName')}
            />
          </FormField>
        )}
      </SectionCard>
    </div>
  );
}