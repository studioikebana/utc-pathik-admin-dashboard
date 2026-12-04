
import type { LucideIcon } from 'lucide-react';

// --------------------------------------------------
// DOCUMENT TYPES
// --------------------------------------------------

export type VerificationStatus =
  | 'pending'
  | 'verified'
  | 'rejected';

export interface DocumentFileMeta {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  uploadedAt: string;
  status: VerificationStatus;
  rejectionReason?: string | null;
  reviewedAt?: string | null;
  reviewedBy?: string | null;
  file?: File | null;
  url?: string | null;
}

export type DocumentSlot = DocumentFileMeta | null;
export type DocumentSlotList = DocumentFileMeta[];

// --------------------------------------------------
// IDENTITY AND ADDRESS OPTIONS
// --------------------------------------------------

export const IDENTITY_PROOF_OPTIONS = [
  'Aadhaar Card (masked)',
  'Voter ID',
  'Passport',
  'Driving Licence',
  'Other Approved Government ID',
] as const;

export const ADDRESS_PROOF_OPTIONS = [
  'Aadhaar Card (masked)',
  'Voter ID',
  'Passport',
  'Utility Bill (Electricity / Water / Gas)',
  'Registered Rent Agreement',
  'Other Approved Address Proof',
] as const;

export type IdentityProofType =
  | (typeof IDENTITY_PROOF_OPTIONS)[number]
  | '';

export type AddressProofType =
  | (typeof ADDRESS_PROOF_OPTIONS)[number]
  | '';

// --------------------------------------------------
// DOCUMENT DATA
// --------------------------------------------------

export interface DocumentsData {
  // Identity Verification
  profilePhotograph: DocumentSlot;
  identityProofType: IdentityProofType;
  identityProof: DocumentSlot;
  panCard: DocumentSlot;

  // Address Verification
  addressProofType: AddressProofType;
  addressProof: DocumentSlot;

  // Educational Documents
  class10Certificate: DocumentSlot;
  class12Certificate: DocumentSlot;
  diplomaCertificate: DocumentSlot;
  graduationCertificate: DocumentSlot;
  postGraduationCertificate: DocumentSlot;
  professionalCertificates: DocumentSlotList;

  // Employment Documents
  appointmentLetter: DocumentSlot;
  employmentAgreement: DocumentSlot;
}

export type DocumentKey = keyof DocumentsData;

export type Requirement =
  | 'required'
  | 'conditional'
  | 'optional';

// --------------------------------------------------
// DOCUMENT FIELD CONFIGURATION
// --------------------------------------------------

export interface FieldConfig {
  id: DocumentKey;
  title: string;
  description: string;
  requirement: Requirement;
  requirementLabel?: string;
  accept?: string;
  sensitive?: boolean;
  imageOnly?: boolean;
  typeKey?: 'identityProofType' | 'addressProofType';
  multiple?: boolean;
  maxFiles?: number;
}

// --------------------------------------------------
// DOCUMENT SECTION CONFIGURATION
// --------------------------------------------------

export interface DocumentSection {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  note?: string;
  fields: FieldConfig[];
}

// --------------------------------------------------
// EDUCATION APPLICABILITY
// --------------------------------------------------

export interface EducationApplicability {
  class12?: boolean;
  diploma?: boolean;
  graduation?: boolean;
  postGraduation?: boolean;
  professional?: boolean;
}

// --------------------------------------------------
// DOCUMENT FORM PROPS
// --------------------------------------------------

export interface DocumentsPermissions {
  canUpload?: boolean;
  canViewSensitive?: boolean;
  canVerify?: boolean;
}

export interface Props {
  formData: DocumentsData;
  updateForm: (field: DocumentKey, value: any) => void;
  education?: EducationApplicability;
  permissions?: DocumentsPermissions;
  reviewerName?: string;
}

// --------------------------------------------------
// FILE CONFIGURATION
// --------------------------------------------------

export const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const DEFAULT_ACCEPT = '.pdf,.jpg,.jpeg,.png';

export const IMAGE_ACCEPT = '.jpg,.jpeg,.png';

export const ALLOWED_EXTENSIONS = [
  'pdf',
  'jpg',
  'jpeg',
  'png',
];

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

export function uid(): string {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatDate(iso: string): string {
  if (!iso) return '';

  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) return '';

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function validateFile(file: File): string | null {
  const extension = file.name
    .split('.')
    .pop()
    ?.toLowerCase();

  if (
    !extension ||
    !ALLOWED_EXTENSIONS.includes(extension)
  ) {
    return 'Only PDF, JPG, JPEG and PNG files are allowed.';
  }

  if (file.size > MAX_FILE_SIZE) {
    return 'File size must not exceed 5 MB.';
  }

  if (file.size === 0) {
    return 'The selected file is empty.';
  }

  return null;
}

export function createDocumentMeta(
  file: File
): DocumentFileMeta {
  return {
    id: uid(),
    name: file.name,
    size: file.size,
    mimeType: file.type,
    uploadedAt: new Date().toISOString(),
    status: 'pending',
    rejectionReason: null,
    reviewedAt: null,
    reviewedBy: null,
    file,
    url: null,
  };
}

// --------------------------------------------------
// INITIAL DOCUMENT DATA
// --------------------------------------------------

export function createInitialDocumentsData(): DocumentsData {
  return {
    // Identity
    profilePhotograph: null,
    identityProofType: '',
    identityProof: null,
    panCard: null,

    // Address
    addressProofType: '',
    addressProof: null,

    // Education
    class10Certificate: null,
    class12Certificate: null,
    diplomaCertificate: null,
    graduationCertificate: null,
    postGraduationCertificate: null,
    professionalCertificates: [],

    // Employment
    appointmentLetter: null,
    employmentAgreement: null,
  };
}
