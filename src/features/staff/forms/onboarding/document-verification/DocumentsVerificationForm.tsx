
import { useId, useState } from 'react';
import type { ChangeEvent, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

import {
  FileText,
  UploadCloud,
  RefreshCw,
  Trash2,

} from 'lucide-react';

import type {
  DocumentsData,
  EducationApplicability,
  DocumentKey,
  DocumentFileMeta,
  DocumentSlot,
  DocumentSlotList,
  FieldConfig,
} from './document-types';

import {
  IDENTITY_PROOF_OPTIONS,
  ADDRESS_PROOF_OPTIONS,
  DEFAULT_ACCEPT,
  formatFileSize,
  validateFile,
  createDocumentMeta,
} from './document-types';

import { buildDocumentSections } from './document-config';

// --------------------------------------------------
// PROPS
// --------------------------------------------------

interface DocumentsFormProps {
  formData: DocumentsData;
  updateForm: (field: DocumentKey, value: any) => void;
  education?: EducationApplicability;
}

// --------------------------------------------------
// SECTION CONTAINER
// --------------------------------------------------

function DocumentSectionCard({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-lg border border-[#EAE2F3] bg-white">
      <div className="flex items-center gap-3 border-b border-dashed border-[#EAE2F3] bg-[#FBF9FD] px-4 py-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#F1EBFA]">
          <Icon size={16} className="text-[#6941A5]" />
        </div>

        <div>
          <h4 className="text-xs font-semibold text-[#40364D]">
            {title}
          </h4>
          <p className="mt-0.5 text-xs text-[#958AA1]">
            {description}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2">
        {children}
      </div>
    </section>
  );
}

// --------------------------------------------------
// DOCUMENT FIELD
// --------------------------------------------------

function DocumentField({
  config,
  value,
  onChange,
  selector,
}: {
  config: FieldConfig;
  value: DocumentSlot | DocumentSlotList;
  onChange: (value: DocumentSlot | DocumentSlotList) => void;
  selector?: ReactNode;
}) {
  const inputId = useId();
  const [error, setError] = useState('');

  const multiple = Boolean(config.multiple);
  const maxFiles = config.maxFiles || 10;
  const accept = config.accept || DEFAULT_ACCEPT;

  const files: DocumentFileMeta[] = multiple
    ? (value as DocumentSlotList)
    : value
      ? [value as DocumentFileMeta]
      : [];

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files || []);
    event.target.value = '';

    if (!selected.length) return;

    const invalidFile = selected.find((file) => validateFile(file));

    if (invalidFile) {
      setError(`${invalidFile.name}: ${validateFile(invalidFile)}`);
      return;
    }

    if (multiple) {
      if (files.length + selected.length > maxFiles) {
        setError(`Maximum ${maxFiles} files allowed.`);
        return;
      }

      onChange([
        ...files,
        ...selected.map(createDocumentMeta),
      ]);
    } else {
      onChange(createDocumentMeta(selected[0]));
    }

    setError('');
  };

  const handleReplace = (
    event: ChangeEvent<HTMLInputElement>,
    id: string
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) return;

    const validationError = validateFile(file);

    if (validationError) {
      setError(validationError);
      return;
    }

    const updatedFile = createDocumentMeta(file);

    if (multiple) {
      onChange(
        files.map((item) =>
          item.id === id ? updatedFile : item
        )
      );
    } else {
      onChange(updatedFile);
    }

    setError('');
  };

  const handleRemove = (id: string) => {
    if (multiple) {
      onChange(files.filter((item) => item.id !== id));
    } else {
      onChange(null);
    }

    setError('');
  };

  return (
    <div className="min-w-0 bg-[#F1EBFA32] rounded-md h-full p-2.5 ">
      {/* Field Heading */}
      <div className="mb-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#40364D]">
            {config.title}
          </span>

          <span
            className={`text-xs font-medium ${config.requirement === 'required'
                ? 'text-[#D45B72]'
                : config.requirement === 'conditional'
                  ? 'text-[#B4763A]'
                  : 'text-[#958AA1]'
              }`}
          >
            {config.requirementLabel ||
              (config.requirement === 'required'
                ? 'Required'
                : config.requirement === 'conditional'
                  ? 'If applicable'
                  : 'Optional')}
          </span>
        </div>

        {config.description && (
          <p className="mt-0.5 text-xs text-[#958AA1]">
            {config.description}
          </p>
        )}
      </div>

      {/* Document Type */}
      {selector && <div className="mb-2">{selector}</div>}

      {/* Uploaded Files */}
      {files.map((file) => (
        <div
          key={file.id}
          className="mb-2 flex items-center gap-2 rounded-md border border-[#EAE2F3] bg-[#FBF9FD] px-3 py-2"
        >
          <FileText size={15} className="shrink-0 text-[#6941A5]" />

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-[#40364D]">
              {file.name}
            </p>
            <p className="text-xs text-[#958AA1]">
              {formatFileSize(file.size)}
            </p>
          </div>

          <label
            title="Replace file"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded text-[#958AA1] hover:bg-white hover:text-[#6941A5]"
          >
            <RefreshCw size={13} />
            <input
              type="file"
              accept={accept}
              onChange={(event) => handleReplace(event, file.id)}
              className="hidden"
            />
          </label>

          <button
            type="button"
            title="Remove file"
            onClick={() => handleRemove(file.id)}
            className="flex h-7 w-7 items-center justify-center rounded text-[#958AA1] hover:bg-white hover:text-[#D45B72]"
          >
            <Trash2 size={13} />
          </button>
        </div>
      ))}

      {/* Upload Button */}
      {(!files.length || (multiple && files.length < maxFiles)) && (
        <>
          <input
            id={inputId}
            type="file"
            accept={accept}
            multiple={multiple}
            onChange={handleUpload}
            className="hidden"
          />

          <label
            htmlFor={inputId}
            className="flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-[#D9CBE8] bg-[#FBF9FD] px-3 py-2 text-xs font-semibold text-[#6941A5] transition hover:border-[#BDA6D8] hover:bg-[#F7F3FC]"
          >
            <UploadCloud size={14} />
            {multiple
              ? files.length
                ? 'Add another document'
                : 'Choose documents'
              : 'Choose file'}
          </label>
        </>
      )}

      {multiple && files.length > 0 && (
        <p className="mt-1 text-xs text-[#958AA1]">
          {files.length} of {maxFiles} files
        </p>
      )}

      {error && (
        <p className="mt-1.5 text-xs text-[#D45B72]">
          {error}
        </p>
      )}
    </div>
  );
}

// --------------------------------------------------
// MAIN DOCUMENT FORM
// --------------------------------------------------

export default function DocumentsForm({
  formData,
  updateForm,
  education = {},
}: DocumentsFormProps) {
  const sections = buildDocumentSections(education);

  return (
    <div className="space-y-5">
      {sections.map((section) => (
        <DocumentSectionCard
          key={section.id}
          title={section.title}
          description={section.description}
          icon={section.icon}
        >
          {section.fields.map((field) => {
            const selector = field.typeKey ? (
              <select
                value={formData[field.typeKey]}
                onChange={(event) =>
                  updateForm(field.typeKey!, event.target.value)
                }
                className="h-9 w-full rounded-md border border-[#EAE2F3] bg-white px-2.5 text-xs text-[#40364D] outline-none transition focus:border-[#BDA6D8] focus:ring-2 focus:ring-[#F1EBFA]"
              >
                <option value="">Select document type</option>

                {(field.typeKey === 'identityProofType'
                  ? IDENTITY_PROOF_OPTIONS
                  : ADDRESS_PROOF_OPTIONS
                ).map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : undefined;

            return (
              <div
                key={field.id}
                className={field.multiple ? 'md:col-span-3 ' : ''}
              >
                <DocumentField
                  config={field}
                  value={
                    formData[field.id] as
                    | DocumentSlot
                    | DocumentSlotList
                  }
                  onChange={(value) =>
                    updateForm(field.id, value)
                  }
                  selector={selector}
                />
              </div>
            );
          })}
        </DocumentSectionCard>
      ))}

      <p className="px-1 text-xs text-[#958AA1]">
        Accepted formats: PDF, JPG, JPEG and PNG. Maximum file size: 5 MB per file.
      </p>
    </div>
  );
}
