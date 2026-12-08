
import { useState, type ReactNode } from 'react';
import { Plus, Trash2, GraduationCap, ChevronDown, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import TicketContainer from '../../../components/TicketContainer';

// --------------------------------------------------
// TYPES
// --------------------------------------------------

export interface SecondaryEducation {
  boardName: string;
  schoolName: string;
  passingYear: string;
  percentageGrade: string;
}

export interface SeniorSecondaryEducation {
  stream: string;
  boardName: string;
  schoolName: string;
  passingYear: string;
  percentageGrade: string;
}

export interface DiplomaItiEducation {
  enabled: boolean;
  qualificationType: string;
  courseSpecialization: string;
  institutionName: string;
  universityBoard: string;
  passingYear: string;
  percentageGrade: string;
}

export interface UndergraduateEducation {
  enabled: boolean;
  degree: string;
  specialization: string;
  collegeName: string;
  universityName: string;
  passingYear: string;
  percentageGrade: string;
}

export interface PostgraduateEducation {
  enabled: boolean;
  degree: string;
  specialization: string;
  collegeName: string;
  universityName: string;
  passingYear: string;
  percentageGrade: string;
}

export interface OtherEducation {
  id: string;
  qualificationName: string;
  specialization: string;
  institutionName: string;
  issuingOrganization: string;
  passingYear: string;
  percentageGrade: string;
}

export interface EducationalInformationData {
  additionalQualifications: any;
  secondaryEducation: SecondaryEducation;
  seniorSecondaryEducation: SeniorSecondaryEducation;
  diplomaIti: DiplomaItiEducation;
  undergraduate: UndergraduateEducation;
  postgraduate: PostgraduateEducation;
  otherQualifications: OtherEducation[];
}

type EducationSection =
  | 'secondaryEducation'
  | 'seniorSecondaryEducation'
  | 'diplomaIti'
  | 'undergraduate'
  | 'postgraduate';

type Props = {
  formData: EducationalInformationData;
  updateForm: (
    field: keyof EducationalInformationData,
    value: any
  ) => void;
  showErrors?: boolean;
};

// --------------------------------------------------
// DEFAULT VALUES
// --------------------------------------------------

export const initialEducationalInformation: EducationalInformationData = {
  secondaryEducation: {
    boardName: '',
    schoolName: '',
    passingYear: '',
    percentageGrade: '',
  },

  seniorSecondaryEducation: {
    stream: '',
    boardName: '',
    schoolName: '',
    passingYear: '',
    percentageGrade: '',
  },

  diplomaIti: {
    enabled: false,
    qualificationType: '',
    courseSpecialization: '',
    institutionName: '',
    universityBoard: '',
    passingYear: '',
    percentageGrade: '',
  },

  undergraduate: {
    enabled: false,
    degree: '',
    specialization: '',
    collegeName: '',
    universityName: '',
    passingYear: '',
    percentageGrade: '',
  },

  postgraduate: {
    enabled: false,
    degree: '',
    specialization: '',
    collegeName: '',
    universityName: '',
    passingYear: '',
    percentageGrade: '',
  },

  otherQualifications: [],
  additionalQualifications: undefined
};

// --------------------------------------------------
// OPTIONS
// --------------------------------------------------

const currentYear = new Date().getFullYear();

const streams = [
  'Arts',
  'Commerce',
  'Science',
  'Vocational',
  'Other',
];

const diplomaTypes = [
  'Diploma',
  'ITI',
  'Polytechnic Diploma',
  'Other',
];

const undergraduateDegrees = [
  'BA',
  'BSc',
  'BCom',
  'BBA',
  'BCA',
  'BTech',
  'BE',
  'LLB',
  'BPharm',
  'BEd',
  'Other',
];

const postgraduateDegrees = [
  'MA',
  'MSc',
  'MCom',
  'MBA',
  'MCA',
  'MTech',
  'ME',
  'LLM',
  'MPharm',
  'MEd',
  'Other',
];

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const inputClass =
  'h-10 w-full rounded border border-[#EAE2F3] bg-white px-3 text-xs font-medium text-[#292333] outline-none transition-all placeholder:font-normal placeholder:text-[#B2A9BB] focus:border-[#9B7BC2] focus:ring-2 focus:ring-[#6941A5]/10';

const labelClass =
  'mb-1.5 block text-xs font-semibold text-[#40364D]';

const errorClass =
  'mt-1 text-xs text-[#D45B72]';

// --------------------------------------------------
// VALIDATION
// --------------------------------------------------

type EducationErrors = Record<string, string>;

const validateYear = (value: string) => {
  if (!value) return '';

  const year = Number(value);

  if (
    !Number.isInteger(year) ||
    year < 1950 ||
    year > currentYear
  ) {
    return `Enter a year between 1950 and ${currentYear}`;
  }

  return '';
};

export function validateEducationalInformation(
  data: EducationalInformationData
): EducationErrors {
  const errors: EducationErrors = {};

  const validateRequired = (
    field: string,
    value: string,
    label: string
  ) => {
    if (!value.trim()) {
      errors[field] = `${label} is required`;
    }
  };

  const validateSectionYear = (
    field: string,
    value: string
  ) => {
    if (value) {
      const error = validateYear(value);
      if (error) errors[field] = error;
    }
  };

  // 10th: optional section, but validate if started
  const sec = data.secondaryEducation;
  const secStarted = Object.values(sec).some(Boolean);

  if (secStarted) {
    validateRequired('secondaryEducation.boardName', sec.boardName, 'Board name');
    validateRequired('secondaryEducation.schoolName', sec.schoolName, 'School name');
    validateRequired('secondaryEducation.passingYear', sec.passingYear, 'Passing year');
    validateSectionYear('secondaryEducation.passingYear', sec.passingYear);
  }

  // 12th
  const senior = data.seniorSecondaryEducation;
  const seniorStarted = Object.values(senior).some(Boolean);

  if (seniorStarted) {
    validateRequired('seniorSecondaryEducation.stream', senior.stream, 'Stream');
    validateRequired('seniorSecondaryEducation.boardName', senior.boardName, 'Board name');
    validateRequired('seniorSecondaryEducation.schoolName', senior.schoolName, 'School name');
    validateRequired('seniorSecondaryEducation.passingYear', senior.passingYear, 'Passing year');
    validateSectionYear('seniorSecondaryEducation.passingYear', senior.passingYear);
  }

  // Diploma / ITI
  const diploma = data.diplomaIti;

  if (diploma.enabled) {
    validateRequired('diplomaIti.qualificationType', diploma.qualificationType, 'Qualification type');
    validateRequired('diplomaIti.institutionName', diploma.institutionName, 'Institution name');
    validateRequired('diplomaIti.passingYear', diploma.passingYear, 'Passing year');
    validateSectionYear('diplomaIti.passingYear', diploma.passingYear);
  }

  // Graduation
  const ug = data.undergraduate;

  if (ug.enabled) {
    validateRequired('undergraduate.degree', ug.degree, 'Degree');
    validateRequired('undergraduate.collegeName', ug.collegeName, 'College name');
    validateRequired('undergraduate.universityName', ug.universityName, 'University name');
    validateRequired('undergraduate.passingYear', ug.passingYear, 'Passing year');
    validateSectionYear('undergraduate.passingYear', ug.passingYear);
  }

  // Post Graduation
  const pg = data.postgraduate;

  if (pg.enabled) {
    validateRequired('postgraduate.degree', pg.degree, 'Degree');
    validateRequired('postgraduate.collegeName', pg.collegeName, 'College name');
    validateRequired('postgraduate.universityName', pg.universityName, 'University name');
    validateRequired('postgraduate.passingYear', pg.passingYear, 'Passing year');
    validateSectionYear('postgraduate.passingYear', pg.passingYear);
  }

  // Other qualifications
  (data.otherQualifications ?? []).forEach((item, index) => {
    const prefix = `otherQualifications.${item.id}`;

    validateRequired(`${prefix}.qualificationName`, item.qualificationName, 'Qualification name');
    validateRequired(`${prefix}.issuingOrganization`, item.issuingOrganization, 'Issuing organization');
    validateRequired(`${prefix}.passingYear`, item.passingYear, 'Passing year');
    validateSectionYear(`${prefix}.passingYear`, item.passingYear);
  });

  return errors;
}

// --------------------------------------------------
// REUSABLE COMPONENTS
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
    <div className="min-w-0">
      <label className={labelClass}>
        {label}
        {required && <span className="ml-1 text-[#D45B72]">*</span>}
      </label>

      {children}

      {error && <p className={errorClass}>{error}</p>}
    </div>
  );
}


function EducationSectionCard({
  title,
  description,
  optional = true,
  enabled,
  onToggle,
  children,
}: {
  title: string;
  description: string;
  optional?: boolean;
  enabled?: boolean;
  onToggle?: (value: boolean) => void;
  children: ReactNode;
}) {
  return (
    <TicketContainer
      title={title}
      subtitle={description}
      sideLabel="EDUCATION"
      icon={GraduationCap}
      headerRight={
        onToggle ? (
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={Boolean(enabled)}
              onChange={(e) => onToggle(e.target.checked)}
              className="h-4 w-4 accent-[#6941A5]"
            />
            <span className="text-xs font-semibold text-[#6941A5]">
              {enabled ? 'Added' : 'Add'}
            </span>
          </label>
        ) : optional ? (
          <span className="rounded bg-[#F1EBFA] px-2 py-1 text-[10px] font-semibold text-[#6941A5]">
            Optional
          </span>
        ) : null
      }
    >
      {children}
    </TicketContainer>
  );
}


function EducationFields({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-2">
      {children}
    </div>
  );
}

// --------------------------------------------------
// MAIN FORM
// --------------------------------------------------

export default function EducationalInformationForm({
  formData,
  updateForm,
  showErrors = false,
}: Props) {
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const errors = validateEducationalInformation(formData);

  const sec = formData.secondaryEducation;
  const senior = formData.seniorSecondaryEducation;
  const diploma = formData.diplomaIti;
  const ug = formData.undergraduate;
  const pg = formData.postgraduate;
  const other = formData.otherQualifications ?? [];

  const getError = (field: string) =>
    showErrors || touched[field] ? errors[field] ?? '' : '';

  const getInputClass = (field: string) =>
    `${inputClass} ${getError(field)
      ? 'border-[#D45B72] focus:border-[#D45B72] focus:ring-[#D45B72]/10'
      : ''
    }`;

  const updateNested = (
    section: EducationSection,
    field: string,
    value: string
  ) => {
    updateForm(section, {
      ...formData[section],
      [field]: value,
    });
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const toggleSection = (
    section: 'diplomaIti' | 'undergraduate' | 'postgraduate',
    enabled: boolean
  ) => {
    updateForm(section, {
      ...formData[section],
      enabled,
    });
  };

  const addOtherQualification = () => {
    const item: OtherEducation = {
      id: crypto.randomUUID(),
      qualificationName: '',
      specialization: '',
      institutionName: '',
      issuingOrganization: '',
      passingYear: '',
      percentageGrade: '',
    };

    updateForm('otherQualifications', [...other, item]);
  };

  const updateOtherQualification = (
    id: string,
    field: keyof OtherEducation,
    value: string
  ) => {
    updateForm(
      'otherQualifications',
      other.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeOtherQualification = (id: string) => {
    updateForm(
      'otherQualifications',
      other.filter((item) => item.id !== id)
    );
  };

  // Shared year field
  const YearField = ({
    field,
    value,
    onChange,
  }: {
    field: string;
    value: string;
    onChange: (value: string) => void;
  }) => {
    const [isOpen, setIsOpen] = useState(false);
  
    const currentYear = new Date().getFullYear();
    const selectedYear = Number(value) || currentYear;
  
    const [startYear, setStartYear] = useState(
      Math.floor(selectedYear / 12) * 12,
    );
  
    const years = Array.from(
      { length: 12 },
      (_, index) => startYear + index,
    );
  
    return (
      <FormField
        label="Passing Year"
        required
        error={getError(field)}
      >
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              if (!isOpen) {
                setStartYear(
                  Math.floor(selectedYear / 12) * 12,
                );
              }
              setIsOpen((previous) => !previous);
            }}
            className={`${getInputClass(field)} flex items-center justify-between text-left`}
          >
            <span className={value ? 'text-[#292333]' : 'text-gray-400'}>
              {value || 'Select passing year'}
            </span>
  
            <CalendarDays
              size={18}
              className="shrink-0 text-[#6941A5]"
            />
          </button>
  
          {isOpen && (
            <div
              className="absolute bottom-full left-0 z-[9999] mb-2 w-[250px] rounded-md border border-[#E8DDF5] bg-[#FBF9FD] p-3 shadow-[0_8px_24px_rgba(69,42,105,0.12)]"
              onMouseDown={(e) => e.preventDefault()}
            >
              {/* Header */}
              <div className="mb-3 flex items-center justify-between border-b border-[#EDE5F5] ">
                <button
                  type="button"
                  onClick={() => setStartYear((prev) => prev - 12)}
                  className="flex h-7 w-7 items-center justify-center rounded text-[#6941A5] transition-colors hover:bg-[#F1EBFA]"
                >
                  <ChevronLeft size={16} />
                </button>
  
                <span className="text-xs font-semibold tracking-wide text-[#292333]">
                  {years[0]} – {years[11]}
                </span>
  
                <button
                  type="button"
                  disabled={startYear + 12 > currentYear}
                  onClick={() => setStartYear((prev) => prev + 12)}
                  className="flex h-7 w-7 items-center justify-center rounded text-[#6941A5] transition-colors hover:bg-[#F1EBFA] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
  
              {/* Year Grid */}
              <div className="grid grid-cols-4 gap-1.5">
                {years.map((year) => {
                  const isSelected = Number(value) === year;
                  const isFuture = year > currentYear;
  
                  return (
                    <button
                      key={year}
                      type="button"
                      disabled={isFuture}
                      onClick={() => {
                        onChange(String(year));
                        setIsOpen(false);
                        handleBlur(field);
                      }}
                      className={`flex h-5 cursor-pointer items-center justify-center rounded text-xs font-medium transition-all
                        ${
                          isSelected
                            ? 'bg-[#6941A5] text-white shadow-sm'
                            : 'text-[#51445F] hover:bg-[#F1EBFA] hover:text-[#6941A5]'
                        }
                        disabled:cursor-not-allowed disabled:opacity-30`}
                    >
                      {year}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </FormField>
    );
  };

  return (
    <div className="space-y-4">


      {/* 10TH */}
      <EducationSectionCard
        title="Secondary Education (10th)"
        description="Class 10 or equivalent qualification"
      >
        <EducationFields>
          <FormField label="Board Name" required error={getError('secondaryEducation.boardName')}>
            <input
              value={sec.boardName}
              onChange={(e) => updateNested('secondaryEducation', 'boardName', e.target.value)}
              onBlur={() => handleBlur('secondaryEducation.boardName')}
              placeholder="e.g. CBSE, ICSE, Uttarakhand Board"
              className={getInputClass('secondaryEducation.boardName')}
            />
          </FormField>

          <FormField label="School Name" required error={getError('secondaryEducation.schoolName')}>
            <input
              value={sec.schoolName}
              onChange={(e) => updateNested('secondaryEducation', 'schoolName', e.target.value)}
              onBlur={() => handleBlur('secondaryEducation.schoolName')}
              placeholder="Enter school name"
              className={getInputClass('secondaryEducation.schoolName')}
            />
          </FormField>

          <YearField
            field="secondaryEducation.passingYear"
            value={sec.passingYear}
            onChange={(value) => updateNested('secondaryEducation', 'passingYear', value)}
          />

          <FormField label="Percentage / Grade">
            <input
              value={sec.percentageGrade}
              onChange={(e) => updateNested('secondaryEducation', 'percentageGrade', e.target.value)}
              placeholder="e.g. 78% or A+"
              className={inputClass}
            />
          </FormField>
        </EducationFields>
      </EducationSectionCard>

      {/* 12TH */}
      <EducationSectionCard
        title="Senior Secondary Education (12th)"
        description="Class 12 or equivalent qualification"
      >
        <EducationFields>
          <FormField label="Stream" required error={getError('seniorSecondaryEducation.stream')}>
            <select
              value={senior.stream}
              onChange={(e) => updateNested('seniorSecondaryEducation', 'stream', e.target.value)}
              onBlur={() => handleBlur('seniorSecondaryEducation.stream')}
              className={getInputClass('seniorSecondaryEducation.stream')}
            >
              <option value="">Select stream</option>
              {streams.map((item) => <option key={item}>{item}</option>)}
            </select>
          </FormField>

          <FormField label="Board Name" required error={getError('seniorSecondaryEducation.boardName')}>
            <input
              value={senior.boardName}
              onChange={(e) => updateNested('seniorSecondaryEducation', 'boardName', e.target.value)}
              onBlur={() => handleBlur('seniorSecondaryEducation.boardName')}
              placeholder="Enter board name"
              className={getInputClass('seniorSecondaryEducation.boardName')}
            />
          </FormField>

          <FormField label="School Name" required error={getError('seniorSecondaryEducation.schoolName')}>
            <input
              value={senior.schoolName}
              onChange={(e) => updateNested('seniorSecondaryEducation', 'schoolName', e.target.value)}
              onBlur={() => handleBlur('seniorSecondaryEducation.schoolName')}
              placeholder="Enter school name"
              className={getInputClass('seniorSecondaryEducation.schoolName')}
            />
          </FormField>

          <YearField
            field="seniorSecondaryEducation.passingYear"
            value={senior.passingYear}
            onChange={(value) => updateNested('seniorSecondaryEducation', 'passingYear', value)}
          />

          <FormField label="Percentage / Grade">
            <input
              value={senior.percentageGrade}
              onChange={(e) => updateNested('seniorSecondaryEducation', 'percentageGrade', e.target.value)}
              placeholder="e.g. 82% or A"
              className={inputClass}
            />
          </FormField>
        </EducationFields>
      </EducationSectionCard>

      {/* DIPLOMA / ITI */}
      <EducationSectionCard
        title="Diploma / ITI"
        description="Technical diploma or industrial training qualification"
        enabled={diploma.enabled}
        onToggle={(value) => toggleSection('diplomaIti', value)}
      >
        {diploma.enabled && (
          <EducationFields>
            <FormField label="Qualification Type" required error={getError('diplomaIti.qualificationType')}>
              <select
                value={diploma.qualificationType}
                onChange={(e) => updateNested('diplomaIti', 'qualificationType', e.target.value)}
                className={getInputClass('diplomaIti.qualificationType')}
              >
                <option value="">Select qualification</option>
                {diplomaTypes.map((item) => <option key={item}>{item}</option>)}
              </select>
            </FormField>

            <FormField label="Course / Specialization">
              <input
                value={diploma.courseSpecialization}
                onChange={(e) => updateNested('diplomaIti', 'courseSpecialization', e.target.value)}
                placeholder="e.g. Mechanical, Electrical"
                className={inputClass}
              />
            </FormField>

            <FormField label="Institution Name" required error={getError('diplomaIti.institutionName')}>
              <input
                value={diploma.institutionName}
                onChange={(e) => updateNested('diplomaIti', 'institutionName', e.target.value)}
                placeholder="Enter institution"
                className={getInputClass('diplomaIti.institutionName')}
              />
            </FormField>

            <FormField label="Board / University">
              <input
                value={diploma.universityBoard}
                onChange={(e) => updateNested('diplomaIti', 'universityBoard', e.target.value)}
                placeholder="Enter board or university"
                className={inputClass}
              />
            </FormField>

            <YearField
              field="diplomaIti.passingYear"
              value={diploma.passingYear}
              onChange={(value) => updateNested('diplomaIti', 'passingYear', value)}
            />

            <FormField label="Percentage / Grade">
              <input
                value={diploma.percentageGrade}
                onChange={(e) => updateNested('diplomaIti', 'percentageGrade', e.target.value)}
                placeholder="e.g. 75% or First Class"
                className={inputClass}
              />
            </FormField>
          </EducationFields>
        )}
      </EducationSectionCard>

      {/* GRADUATION */}
      <EducationSectionCard
        title="Graduation"
        description="Bachelor's degree or equivalent qualification"
        enabled={ug.enabled}
        onToggle={(value) => toggleSection('undergraduate', value)}
      >
        {ug.enabled && (
          <EducationFields>
            <FormField label="Degree" required error={getError('undergraduate.degree')}>
              <select
                value={ug.degree}
                onChange={(e) => updateNested('undergraduate', 'degree', e.target.value)}
                className={getInputClass('undergraduate.degree')}
              >
                <option value="">Select degree</option>
                {undergraduateDegrees.map((item) => <option key={item}>{item}</option>)}
              </select>
            </FormField>

            <FormField label="Specialization">
              <input
                value={ug.specialization}
                onChange={(e) => updateNested('undergraduate', 'specialization', e.target.value)}
                placeholder="e.g. Computer Science"
                className={inputClass}
              />
            </FormField>

            <FormField label="College / Institution" required error={getError('undergraduate.collegeName')}>
              <input
                value={ug.collegeName}
                onChange={(e) => updateNested('undergraduate', 'collegeName', e.target.value)}
                placeholder="Enter college name"
                className={getInputClass('undergraduate.collegeName')}
              />
            </FormField>

            <FormField label="University" required error={getError('undergraduate.universityName')}>
              <input
                value={ug.universityName}
                onChange={(e) => updateNested('undergraduate', 'universityName', e.target.value)}
                placeholder="Enter university name"
                className={getInputClass('undergraduate.universityName')}
              />
            </FormField>

            <YearField
              field="undergraduate.passingYear"
              value={ug.passingYear}
              onChange={(value) => updateNested('undergraduate', 'passingYear', value)}
            />

            <FormField label="Percentage / Grade">
              <input
                value={ug.percentageGrade}
                onChange={(e) => updateNested('undergraduate', 'percentageGrade', e.target.value)}
                placeholder="e.g. 82% or First Class"
                className={inputClass}
              />
            </FormField>
          </EducationFields>
        )}
      </EducationSectionCard>

      {/* POST GRADUATION */}
      <EducationSectionCard
        title="Post Graduation"
        description="Master's degree or equivalent qualification"
        enabled={pg.enabled}
        onToggle={(value) => toggleSection('postgraduate', value)}
      >
        {pg.enabled && (
          <EducationFields>
            <FormField label="Degree" required error={getError('postgraduate.degree')}>
              <select
                value={pg.degree}
                onChange={(e) => updateNested('postgraduate', 'degree', e.target.value)}
                className={getInputClass('postgraduate.degree')}
              >
                <option value="">Select degree</option>
                {postgraduateDegrees.map((item) => <option key={item}>{item}</option>)}
              </select>
            </FormField>

            <FormField label="Specialization">
              <input
                value={pg.specialization}
                onChange={(e) => updateNested('postgraduate', 'specialization', e.target.value)}
                placeholder="e.g. Business Administration"
                className={inputClass}
              />
            </FormField>

            <FormField label="College / Institution" required error={getError('postgraduate.collegeName')}>
              <input
                value={pg.collegeName}
                onChange={(e) => updateNested('postgraduate', 'collegeName', e.target.value)}
                placeholder="Enter college name"
                className={getInputClass('postgraduate.collegeName')}
              />
            </FormField>

            <FormField label="University" required error={getError('postgraduate.universityName')}>
              <input
                value={pg.universityName}
                onChange={(e) => updateNested('postgraduate', 'universityName', e.target.value)}
                placeholder="Enter university name"
                className={getInputClass('postgraduate.universityName')}
              />
            </FormField>

            <YearField
              field="postgraduate.passingYear"
              value={pg.passingYear}
              onChange={(value) => updateNested('postgraduate', 'passingYear', value)}
            />

            <FormField label="Percentage / Grade">
              <input
                value={pg.percentageGrade}
                onChange={(e) => updateNested('postgraduate', 'percentageGrade', e.target.value)}
                placeholder="e.g. 88% or Distinction"
                className={inputClass}
              />
            </FormField>
          </EducationFields>
        )}
      </EducationSectionCard>

      {/* OTHER QUALIFICATIONS */}
    
<TicketContainer
  title="Other Qualifications & Certifications"
  subtitle="Add other courses, certificates or professional qualifications"
  sideLabel="CERTIFICATIONS"
  icon={GraduationCap}
  headerRight={
    <button
      type="button"
      onClick={addOtherQualification}
      className="flex items-center gap-1.5 rounded-md bg-[#6941A5] px-3 py-1.5 text-[10px] font-semibold text-white transition hover:bg-[#523080]"
    >
      <Plus size={12} />
      Add
    </button>
  }
>
  <div className="space-y-3">
    {other.length === 0 ? (
      <p className="rounded-md border border-dashed border-[#EAE2F3] bg-[#FBF9FD] px-4 py-5 text-center text-xs text-[#958AA1]">
        No additional qualifications added.
      </p>
    ) : (
      other.map((item, index) => {
        const prefix = `otherQualifications.${item.id}`;

        return (
          <div
            key={item.id}
            className="rounded-md border border-[#EAE2F3] bg-[#FBF9FD] p-3"
          >
            <div className="mb-3 flex items-center justify-between border-b border-dashed border-[#E5D9F0] pb-2">
              <span className="text-xs font-semibold text-[#6941A5]">
                Qualification {index + 1}
              </span>

              <button
                type="button"
                onClick={() => removeOtherQualification(item.id)}
                className="flex items-center gap-1 rounded px-2 py-1 text-[10px] font-semibold text-[#D45B72] transition hover:bg-[#FDF2F4]"
              >
                <Trash2 size={12} />
                Remove
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <FormField
                label="Qualification / Certification Name"
                required
                error={getError(`${prefix}.qualificationName`)}
              >
                <input
                  value={item.qualificationName}
                  onChange={(e) =>
                    updateOtherQualification(item.id, 'qualificationName', e.target.value)
                  }
                  onBlur={() => handleBlur(`${prefix}.qualificationName`)}
                  placeholder="Enter qualification"
                  className={getInputClass(`${prefix}.qualificationName`)}
                />
              </FormField>

              <FormField
                label="Issuing Organization"
                required
                error={getError(`${prefix}.issuingOrganization`)}
              >
                <input
                  value={item.issuingOrganization}
                  onChange={(e) =>
                    updateOtherQualification(item.id, 'issuingOrganization', e.target.value)
                  }
                  onBlur={() => handleBlur(`${prefix}.issuingOrganization`)}
                  placeholder="Enter organization"
                  className={getInputClass(`${prefix}.issuingOrganization`)}
                />
              </FormField>

              <FormField label="Specialization">
                <input
                  value={item.specialization}
                  onChange={(e) =>
                    updateOtherQualification(item.id, 'specialization', e.target.value)
                  }
                  placeholder="Optional"
                  className={inputClass}
                />
              </FormField>

              <FormField
                label="Completion Year"
                required
                error={getError(`${prefix}.passingYear`)}
              >
                <input
                  type="number"
                  min="1950"
                  max={currentYear}
                  value={item.passingYear}
                  onChange={(e) =>
                    updateOtherQualification(item.id, 'passingYear', e.target.value)
                  }
                  onBlur={() => handleBlur(`${prefix}.passingYear`)}
                  placeholder={`e.g. ${currentYear - 1}`}
                  className={getInputClass(`${prefix}.passingYear`)}
                />
              </FormField>
            </div>
          </div>
        );
      })
    )}
  </div>
</TicketContainer>

    </div>
  );
}
