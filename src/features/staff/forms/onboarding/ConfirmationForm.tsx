
import {
  CheckCircle2,
  FileText,
  GraduationCap,
  BriefcaseBusiness,
  ShieldCheck,
  UserRound,
  MapPin,
  Phone,
} from "lucide-react";


// --------------------------------------------------
// TYPES
// --------------------------------------------------

interface ConfirmationFormProps<T extends object> {
  formData: T;
  onConfirm: () => void;
  isSubmitting?: boolean;
}

type ReviewEntry = {
  label: string;
  value: string;
};

type ReviewSection = {
  title: string;
  icon: typeof UserRound;
  entries: ReviewEntry[];
};

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

function formatLabel(value: string): string {
  return value
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function isFile(value: unknown): value is File {
  return (
    typeof File !== "undefined" &&
    value instanceof File
  );
}

function formatValue(value: unknown): string {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return "";
  }

  if (isFile(value)) {
    return value.name;
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === "object" && item !== null) {
          return Object.entries(item)
            .filter(([key, val]) =>
              key !== "id" &&
              key !== "enabled" &&
              val !== "" &&
              val !== null &&
              val !== undefined
            )
            .map(([key, val]) => {
              const formatted = formatValue(val);
              return formatted
                ? `${formatLabel(key)}: ${formatted}`
                : "";
            })
            .filter(Boolean)
            .join(" · ");
        }

        return formatValue(item);
      })
      .filter(Boolean)
      .join("; ");
  }

  if (typeof value === "object") {
    const fileData = value as Record<string, unknown>;

    // Uploaded document metadata
    if (typeof fileData.name === "string") {
      return fileData.name;
    }

    return "";
  }

  return String(value);
}

function hasValue(value: unknown): boolean {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return false;
  }

  if (Array.isArray(value)) {
    return value.length > 0;
  }

  if (typeof value === "boolean") {
    return true;
  }

  if (typeof value === "object") {
    return Boolean(formatValue(value));
  }

  return true;
}

// --------------------------------------------------
// FLATTEN NESTED DATA
// --------------------------------------------------

function collectEntries(
  data: unknown,
  excludedKeys: string[] = []
): ReviewEntry[] {
  const entries: ReviewEntry[] = [];

  const walk = (
    value: unknown,
    prefix = ""
  ) => {
    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return;
    }

    if (isFile(value)) {
      entries.push({
        label: prefix,
        value: value.name,
      });
      return;
    }

    if (Array.isArray(value)) {
      if (!value.length) return;

      const formatted = formatValue(value);

      if (formatted) {
        entries.push({
          label: prefix,
          value: formatted,
        });
      }

      return;
    }

    if (typeof value === "object") {
      const object = value as Record<string, unknown>;

      // Uploaded file metadata
      if (typeof object.name === "string") {
        entries.push({
          label: prefix,
          value: object.name,
        });
        return;
      }

      Object.entries(object).forEach(([key, child]) => {
        if (
          key === "id" ||
          key === "enabled" ||
          excludedKeys.includes(key)
        ) {
          return;
        }

        const label = prefix
          ? `${prefix} - ${formatLabel(key)}`
          : formatLabel(key);

        walk(child, label);
      });

      return;
    }

    const formatted = formatValue(value);

    if (formatted) {
      entries.push({
        label: prefix,
        value: formatted,
      });
    }
  };

  walk(data);

  return entries;
}

// --------------------------------------------------
// REVIEW SECTION
// --------------------------------------------------

function ReviewSectionCard({
  section,
}: {
  section: ReviewSection;
}) {
  const Icon = section.icon;

  return (
    <section className="overflow-hidden rounded-lg border border-dashed border-[#E8E0EF] bg-white">
      <div className="flex items-center gap-2 border-b border-dashed border-[#EAE2F3] bg-[#FBF9FD] px-3 py-2">
        <div className="flex h-6 w-6 items-center justify-center rounded bg-[#F1EBFA] text-[#6941A5]">
          <Icon size={13} />
        </div>

        <h3 className="text-xs font-semibold text-[#40364D]">
          {section.title}
        </h3>

        <span className="ml-auto text-xs text-[#958AA1]">
          {section.entries.length} details
        </span>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-3 p-3 sm:grid-cols-2 lg:grid-cols-3">
        {section.entries.map((entry, index) => (
          <div
            key={`${entry.label}-${index}`}
            className="min-w-0"
          >
            <p className="text-xs font-medium text-[#958AA1]">
              {entry.label}
            </p>

            <p className="mt-1 break-words text-xs font-semibold text-[#40364D]">
              {entry.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// --------------------------------------------------
// CONFIRMATION FORM
// --------------------------------------------------

export default function ConfirmationForm<T extends object>({
  formData,
  onConfirm,
  isSubmitting = false,
}: ConfirmationFormProps<T>) {
  const data = formData as Record<string, any>;

  const sections: ReviewSection[] = [
    {
      title: "Personal Information",
      icon: UserRound,
      entries: collectEntries(data.personalData),
    },
    {
      title: "Contact Information",
      icon: Phone,
      entries: collectEntries(data.contactData),
    },
    {
      title: "Address Information",
      icon: MapPin,
      entries: collectEntries(data.addressData),
    },
    {
      title: "Employment Information",
      icon: BriefcaseBusiness,
      entries: collectEntries(data.employmentData),
    },
    {
      title: "Educational Information",
      icon: GraduationCap,
      entries: collectEntries(data.educationData),
    },
    {
      title: "Common Professional Information",
      icon: BriefcaseBusiness,
      entries: collectEntries(data.commonProfessionalData),
    },
    {
      title: "Role-Specific Information",
      icon: FileText,
      entries: collectEntries(data.roleSpecificData),
    },
    {
      title: "Document Upload",
      icon: FileText,
      entries: collectEntries(data.documentsData),
    },
  ].filter((section) => section.entries.length > 0);

  const officialEmail =
    data.contactData?.officialEmail ||
    data.employmentData?.officialEmail;

  return (
    <div className="space-y-4">

      {/* INTRO */}

      <div className="rounded-lg border border-dashed border-[#D9CBE8] bg-white p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1EBFA] text-[#6941A5]">
            <ShieldCheck size={18} />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#292333]">
              Review & Confirm Staff Details
            </h2>

            <p className="mt-1 text-xs leading-relaxed text-[#958AA1]">
              Review the information and uploaded documents
              before creating this staff account. All details
              displayed here are read-only.
            </p>
          </div>
        </div>
      </div>

      {/* REVIEW SECTIONS */}

      {sections.map((section) => (
        <ReviewSectionCard
          key={section.title}
          section={section}
        />
      ))}

      {/* ACCOUNT INFORMATION */}

      <section className="overflow-hidden rounded-lg border border-dashed border-[#CDBCE0] bg-white">
        <div className="flex items-center gap-2 border-b border-dashed border-[#EAE2F3] bg-[#F8F4FC] px-3 py-2">
          <ShieldCheck
            size={15}
            className="text-[#6941A5]"
          />

          <h3 className="text-xs font-semibold text-[#40364D]">
            Account Creation
          </h3>
        </div>

        <div className="space-y-2 p-3">
          <div>
            <p className="text-xs font-medium text-[#958AA1]">
              Login Email
            </p>

            <p className="mt-1 text-xs font-semibold text-[#40364D]">
              {formatValue(officialEmail) || "Generated after registration"}
            </p>
          </div>

          <p className="text-xs leading-relaxed text-[#958AA1]">
            Login credentials or an account activation link
            will be sent after successful account creation,
            according to the account setup process.
          </p>
        </div>
      </section>

      {/* FINAL CONFIRMATION */}

      <div className="flex flex-col gap-3 rounded-lg border border-dashed border-[#D9CBE8] bg-[#FBF9FD] p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2">
          <CheckCircle2
            size={16}
            className="mt-0.5 shrink-0 text-[#6941A5]"
          />

          <p className="text-xs leading-relaxed text-[#746A80]">
            By confirming, you approve these details and
            proceed with staff account creation.
          </p>
        </div>

        <button
          type="button"
          onClick={onConfirm}
          disabled={isSubmitting}
          className="flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#6941A5] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#57338F] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Creating Account...
            </>
          ) : (
            <>
              <CheckCircle2 size={14} />
              Create Staff Account
            </>
          )}
        </button>
      </div>
    </div>
  );
}
