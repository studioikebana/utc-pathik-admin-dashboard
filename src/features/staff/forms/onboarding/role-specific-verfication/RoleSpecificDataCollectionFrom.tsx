
import type { ReactNode } from "react";

import type {
  RoleSpecificFormProps,
  RoleFieldConfig,
} from "./data";

import {
  roleConfigs,
  inputClass,
  textareaClass,
  labelClass,
} from "./data";

// --------------------------------------------------
// FIELD STYLES
// --------------------------------------------------

const errorClass = "mt-1 text-xs text-[#D45B72]";

// --------------------------------------------------
// FORM FIELD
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

// --------------------------------------------------
// SECTION CARD
// --------------------------------------------------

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

        {onToggle && (
          <label className="flex shrink-0 cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={Boolean(enabled)}
              onChange={(e) => onToggle(e.target.checked)}
              className="h-4 w-4 accent-[#6941A5]"
            />
            <span className="text-xs font-semibold text-[#6941A5]">
              {enabled ? "Added" : "Add"}
            </span>
          </label>
        )}

        {!onToggle && optional && (
          <span className="shrink-0 rounded bg-[#F1EBFA] px-2 py-1 text-xs font-semibold text-[#6941A5]">
            Optional
          </span>
        )}
      </div>

      {children}
    </section>
  );
}

// --------------------------------------------------
// SECTION FIELDS
// --------------------------------------------------

function EducationFields({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-2">
      {children}
    </div>
  );
}

// --------------------------------------------------
// ROLE NORMALIZATION
// --------------------------------------------------

function normalizeRole(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");
}

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

export default function RoleSpecificInformationForm({
  formData,
  updateForm,
}: RoleSpecificFormProps) {
  const role = normalizeRole(formData.staffRole);
  const config = roleConfigs[role];

  const roleData =
    formData.roleSpecific &&
    typeof formData.roleSpecific === "object"
      ? formData.roleSpecific
      : {};

  // --------------------------------------------------
  // UPDATE ROLE DATA
  // --------------------------------------------------

  const updateRoleData = (field: string, value: any) => {
    updateForm("roleSpecific", {
      ...roleData,
      [field]: value,
    });
  };

  // --------------------------------------------------
  // RENDER FIELD
  // --------------------------------------------------

  const renderField = (field: RoleFieldConfig) => {
    const value = roleData[field.key] ?? "";

    switch (field.type) {
      case "textarea":
        return (
          <FormField label={field.label}>
            <textarea
              className={textareaClass}
              placeholder={
                field.placeholder ??
                `Enter ${field.label.toLowerCase()}`
              }
              value={value}
              onChange={(e) =>
                updateRoleData(field.key, e.target.value)
              }
            />
          </FormField>
        );

      case "select":
        return (
          <FormField label={field.label}>
            <select
              className={inputClass}
              value={value}
              onChange={(e) =>
                updateRoleData(field.key, e.target.value)
              }
            >
              <option value="">
                Select {field.label.toLowerCase()}
              </option>

              {(field.options ?? []).map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>
        );

      case "checkbox":
        return (
          <label className="flex min-h-10 cursor-pointer items-center gap-2.5 rounded-md border border-[#EAE2F3] bg-white px-3 py-2 transition hover:border-[#CDB9E0]">
            <input
              type="checkbox"
              checked={Boolean(value)}
              onChange={(e) =>
                updateRoleData(field.key, e.target.checked)
              }
              className="h-3.5 w-3.5 accent-[#6941A5]"
            />

            <span className="text-xs font-medium text-[#40364D]">
              {field.label}
            </span>
          </label>
        );

      case "number":
        return (
          <FormField label={field.label}>
            <div className="relative">
              <input
                type="number"
                min={field.min ?? 0}
                max={field.max}
                className={`${inputClass} ${field.suffix ? "pr-14" : ""}`}
                placeholder={field.placeholder ?? "0"}
                value={value}
                onChange={(e) =>
                  updateRoleData(field.key, e.target.value)
                }
              />

              {field.suffix && (
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-medium text-[#958AA1]">
                  {field.suffix}
                </span>
              )}
            </div>
          </FormField>
        );

      case "date":
        return (
          <FormField label={field.label}>
            <input
              type="date"
              className={inputClass}
              value={value}
              onChange={(e) =>
                updateRoleData(field.key, e.target.value)
              }
            />
          </FormField>
        );

      default:
        return (
          <FormField label={field.label}>
            <input
              type="text"
              className={inputClass}
              placeholder={
                field.placeholder ??
                `Enter ${field.label.toLowerCase()}`
              }
              value={value}
              onChange={(e) =>
                updateRoleData(field.key, e.target.value)
              }
            />
          </FormField>
        );
    }
  };

  // --------------------------------------------------
  // INVALID ROLE
  // --------------------------------------------------

  if (!config) {
    return (
      <p className="rounded-md border border-dashed border-[#EAE2F3] bg-white px-4 py-5 text-center text-xs text-[#958AA1]">
        Please select a valid staff role to display role-specific
        information.
      </p>
    );
  }

  // --------------------------------------------------
  // FORM
  // --------------------------------------------------

  return (
    <div className="space-y-4">
      {config.sections.map((section, sectionIndex) => {
        const checkboxFields = section.fields.filter(
          (field) => field.type === "checkbox"
        );

        const regularFields = section.fields.filter(
          (field) => field.type !== "checkbox"
        );

        return (
          <EducationSectionCard
            key={`${role}-${sectionIndex}`}
            title={`${String.fromCharCode(65 + sectionIndex)}. ${section.title}`}
            description={
              section.description ?? "Enter relevant role-specific information."
            }
          >
            <EducationFields>
              {regularFields.map((field) => (
                <div
                  key={field.key}
                  className={
                    field.type === "textarea"
                      ? "md:col-span-2"
                      : ""
                  }
                >
                  {renderField(field)}
                </div>
              ))}

              {checkboxFields.length > 0 && (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:col-span-2">
                  {checkboxFields.map((field) => (
                    <div key={field.key}>
                      {renderField(field)}
                    </div>
                  ))}
                </div>
              )}
            </EducationFields>
          </EducationSectionCard>
        );
      })}
    </div>
  );
}
