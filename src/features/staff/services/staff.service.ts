
import apiClient from '../../../lib/api/client';

export interface StaffStats {
  totalStaff: number;
  activeStaff: number;
  onLeaveStaff: number;
  inactiveStaff: number;
}

export const getStaffStats = async (): Promise<StaffStats> => {
  const response = await apiClient.get<StaffStats>('/staff/stats');

  return response.data;
};



export interface StaffListItem {
  id: string;
  employeeId: string;
  firstName: string;
  middleName: string | null;
  lastName: string | null;
  designation: string;
  department: string;
  employmentType: string;
  employmentStatus:
  | 'ACTIVE'
  | 'PROBATION'
  | 'ON_LEAVE'
  | 'SUSPENDED'
  | 'INACTIVE';
  joiningDate: string;
  user: {
    officialEmail: string;
    status: string;
  };
  staffRole: {
    id: string;
    code: string;
    name: string;
  };
  contact: {
    mobileNumber: string;
  } | null;
}

export interface StaffPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface StaffListResponse {
  data: StaffListItem[];
  pagination: StaffPagination;
}

export interface GetStaffParams {
  page?: number;
  limit?: number;
  search?: string;
  staffRoleId?: string;
  employmentStatus?: string;
  workLocationType?: string;
}

export const getStaffList = async (
  params: GetStaffParams = {},
): Promise<StaffListResponse> => {
  const response = await apiClient.get<StaffListResponse>('/staff', {
    params,
  });

  return response.data;
};


export interface StaffDocumentRecord {
  id: string;
  documentType: StaffDocumentType;
  identityProofType: string | null;
  addressProofType: string | null;
  slotKey: string;
  originalFileName: string;
  mimeType: string;
  fileSize: number;
  verificationStatus: string;
  rejectionReason: string | null;
  uploadedAt: string;
  reviewedAt: string | null;
  createdAt: string;
  updatedAt: string;
  reviewer: {
    id: string;
    officialEmail: string;
  } | null;
}


export interface StaffContactDetails {
  id: string;
  personalEmail: string | null;
  mobileNumber: string;
  alternateMobileNumber: string | null;
  emergencyContactName: string;
  emergencyContactNumber: string;
  emergencyContactRelationship: string;
}

export interface StaffAddressDetails {
  id: string;
  addressType: string;
  houseFlat: string;
  street: string;
  landmark: string | null;
  city: string;
  district: string;
  state: string;
  pincode: string;
  country: string;
}

export interface StaffEducationDetails {
  id: string;
  level: string;
  qualificationName: string | null;
  specialization: string | null;
  boardName: string | null;
  stream: string | null;
  institutionName: string | null;
  universityName: string | null;
  issuingOrganization: string | null;
  passingYear: number | null;
  percentageGrade: string | null;
}

export interface StaffDepotDetails {
  id: string;
  code: string;
  name: string;
  address: string | null;
  city: string | null;
  district: string | null;
  state: string;
  isActive: boolean;
}


export interface StaffDetails {
  id: string;
  employeeId: string;

  // Personal information
  firstName: string;
  middleName: string | null;
  lastName: string | null;
  fatherName: string;
  motherName: string | null;
  gender: string;
  dateOfBirth: string;
  bloodGroup: string | null;
  maritalStatus: string | null;
  nationality: string;

  // Employment information
  designation: string;
  department: string;
  employmentType: string;
  employmentStatus: string;
  joiningDate: string;
  workLocationType: string;
  otherLocationName: string | null;
  sameAsCurrentAddress: boolean;

  user: {
    id: string;
    officialEmail: string;
    status: string;
    lastLoginAt: string | null;
    userRoles: {
      role: {
        id: string;
        code: string;
        name: string;
        description: string | null;
      };
    }[];
  };

  staffRole: StaffRoleOption | null;
  depot: StaffDepotDetails | null;
  contact: StaffContactDetails | null;
  addresses: StaffAddressDetails[];
  education: StaffEducationDetails[];
  documents: StaffDocumentRecord[];
}

export interface StaffDetailsResponse {
  message: string;
  data: StaffDetails;
}

export const getStaffById = async (
  staffId: string,
): Promise<StaffDetailsResponse> => {
  const response = await apiClient.get<StaffDetailsResponse>(
    `/staff/${staffId}`,
  );

  return response.data;
};


export interface StaffRoleOption {
  id: string;
  code: string;
  name: string;
}

export const getStaffRoles = async (): Promise<StaffRoleOption[]> => {
  const response = await apiClient.get<StaffRoleOption[]>('/staff/roles');
  return response.data;
};



export interface DepotOption {
  id: string;
  code: string;
  name: string;
}

export const getDepots = async (): Promise<DepotOption[]> => {
  const response = await apiClient.get<DepotOption[]>('/depots');
  return response.data;
};



export interface CreateStaffPayload {
  applicationId: string;

  personal: {
    firstName: string;
    middleName?: string;
    lastName?: string;
    fatherName: string;
    motherName?: string;
    gender: string;
    dateOfBirth: string;
    bloodGroup?: string;
    maritalStatus?: string;
    nationality: string;
  };
  contact: {
    personalEmail?: string;
    mobileNumber: string;
    alternateMobileNumber?: string;
    emergencyContactName: string;
    emergencyContactNumber: string;
    emergencyContactRelationship: string;
  };
  address: {
    sameAsCurrentAddress: boolean;
    currentAddress: {
      houseFlat: string;
      street: string;
      landmark?: string;
      city: string;
      district: string;
      state: string;
      pincode: string;
      country: string;
    };
    permanentAddress?: {
      houseFlat: string;
      street: string;
      landmark?: string;
      city: string;
      district: string;
      state: string;
      pincode: string;
      country: string;
    };
  };
  employment: {
    staffRoleId: string;
    designation: string;
    department: string;
    employmentType: string;
    employmentStatus?: string;
    joiningDate: string;
    workLocationType: string;
    depotId?: string;
    otherLocationName?: string;
  };
  education?: {
    level: string;
    qualificationName: string;
    specialization?: string;
    boardName?: string;
    stream?: string;
    institutionName?: string;
    universityName?: string;
    issuingOrganization?: string;
    passingYear: number;
    percentageGrade?: string;
  }[];
}

export interface CreateStaffResponse {
  message: string;
  staff: {
    id: string;
    employeeId: string;
    user: {
      id: string;
      officialEmail: string;
      status: string;
    };
  };
  activationEmailSent: boolean;
}

export const createStaff = async (
  payload: CreateStaffPayload,
): Promise<CreateStaffResponse> => {
  const response = await apiClient.post<CreateStaffResponse>(
    '/staff',
    payload,
  );

  return response.data;
};


export const updateStaff = async (
  staffId: string,
  payload: UpdateStaffPayload,
): Promise<StaffDetailsResponse> => {
  const response = await apiClient.patch<StaffDetailsResponse>(
    `/staff/${staffId}`,
    payload,
  );

  return response.data;
};

export interface UpdateStaffPayload {
  personal?: Partial<CreateStaffPayload['personal']>;
  contact?: Partial<CreateStaffPayload['contact']>;
  address?: {
    sameAsCurrentAddress?: boolean;
    currentAddress?: Partial<
      CreateStaffPayload['address']['currentAddress']
    >;
    permanentAddress?: Partial<
      NonNullable<CreateStaffPayload['address']['permanentAddress']>
    >;
  };
  employment?: Partial<CreateStaffPayload['employment']>;
  education?: NonNullable<CreateStaffPayload['education']>;
}

export type StaffDocumentType =
  | 'PROFILE_PHOTOGRAPH'
  | 'IDENTITY_PROOF'
  | 'ADDRESS_PROOF'
  | 'CLASS_10_CERTIFICATE'
  | 'CLASS_12_CERTIFICATE'
  | 'DIPLOMA_CERTIFICATE'
  | 'GRADUATION_CERTIFICATE'
  | 'POST_GRADUATION_CERTIFICATE'
  | 'PROFESSIONAL_CERTIFICATE'
  | 'APPOINTMENT_LETTER'
  | 'EMPLOYMENT_AGREEMENT';

export interface UploadStaffDocumentOptions {
  slotKey?: string;
  identityProofType?: string;
  addressProofType?: string;
}



export const uploadStaffDocument = async (
  staffId: string,
  documentType: StaffDocumentType,
  file: File,
  options: UploadStaffDocumentOptions = {},
) => {
  const formData = new FormData();

  formData.append('file', file);

  if (options.slotKey) {
    formData.append('slotKey', options.slotKey);
  }

  if (options.identityProofType) {
    formData.append('identityProofType', options.identityProofType);
  }

  if (options.addressProofType) {
    formData.append('addressProofType', options.addressProofType);
  }

  const response = await apiClient.post(
    `/staff/${staffId}/documents/${documentType}`,
    formData,
    {
      headers: {
        'Content-Type': undefined,
      },
    },
  );

  return response.data;
};

export const deleteStaffDocument = async (
  staffId: string,
  documentId: string,
) => {
  const response = await apiClient.delete(
    `/staff/${staffId}/documents/${documentId}`,
  );

  return response.data;
};


export interface StaffDocumentDownloadResponse {
  message: string;
  downloadUrl: string;
  document: {
    id: string;
    originalFileName: string;
    mimeType: string;
    fileSize: number;
    verificationStatus: string;
  };
  expiresInSeconds: number;
}

export const downloadStaffDocument = async (
  staffId: string,
  documentId: string,
): Promise<StaffDocumentDownloadResponse> => {
  const response = await apiClient.get<StaffDocumentDownloadResponse>(
    `/staff/${staffId}/documents/${documentId}/download`,
  );

  return response.data;
};


export const resendStaffActivation = async (staffId: string) => {
  const response = await apiClient.post(
    `/staff/${staffId}/resend-activation`,
  );

  return response.data;
};

export const sendStaffPasswordReset = async (staffId: string) => {
  const response = await apiClient.post(
    `/staff/${staffId}/send-password-reset`,
  );

  return response.data;
};



// --------------------------------------------------
// STAFF ONBOARDING APPLICATIONS
// --------------------------------------------------

export type StaffApplicationStep =
  | 'personal'
  | 'contact'
  | 'address'
  | 'employment'
  | 'education'
  | 'documents'
  | 'confirmation';



export interface StaffApplicationResponse {
  id: string;
  currentStep: number;
  completedSteps: string[];
  status: StaffApplicationStatus;
  createdAt: string;
}

export interface SaveApplicationStepPayload {
  stepKey: StaffApplicationStep;
  stepData: Record<string, unknown>;
  continueToNext: boolean;
}

export interface SaveApplicationStepResponse {
  id: string;
  currentStep: number;
  completedSteps: string[];
  status: StaffApplicationStatus;
  updatedAt: string;
}

export interface StaffApplicationDetails {
  id: string;
  currentStep: number;
  completedSteps: string[];
  draftData: Record<string, unknown>;
  status: StaffApplicationStatus;
  staffId: string | null;
  submittedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

// Create a new application
export const createStaffApplication = async (): Promise<StaffApplicationResponse> => {
  const response = await apiClient.post<StaffApplicationResponse>(
    '/staff-applications',
  );

  return response.data;
};

// Save the current onboarding step
export const saveStaffApplicationStep = async (
  applicationId: string,
  payload: SaveApplicationStepPayload,
): Promise<SaveApplicationStepResponse> => {
  const response = await apiClient.patch<SaveApplicationStepResponse>(
    `/staff-applications/${applicationId}/steps`,
    payload,
  );

  return response.data;
};

// Retrieve an existing application for resuming
export const getStaffApplication = async (
  applicationId: string,
): Promise<StaffApplicationDetails> => {
  const response = await apiClient.get<StaffApplicationDetails>(
    `/staff-applications/${applicationId}`,
  );

  return response.data;
};


export type StaffApplicationStatus =
  | 'IN_PROGRESS'
  | 'PENDING_ACTIVATION'
  | 'COMPLETED'
  | 'CANCELLED';

export interface StaffApplicationListItem {
  id: string;
  currentStep: number;
  completedSteps: string[];
  draftData: Record<string, unknown>;
  status: StaffApplicationStatus;
  staffId: string | null;
  submittedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface StaffApplicationsResponse {
  data: StaffApplicationListItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const getStaffApplications = async (params?: {
  page?: number;
  limit?: number;
  status?: StaffApplicationStatus;
}): Promise<StaffApplicationsResponse> => {
  const response = await apiClient.get<StaffApplicationsResponse>(
    '/staff-applications',
    { params },
  );

  return response.data;
};