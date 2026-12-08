
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import {
    ArrowLeft,
    Pencil,
    UserRound,
    Mail,
    Phone,
    MapPin,
    BriefcaseBusiness,
    GraduationCap,
    FileText,
    Download,
    LoaderCircle,
    CalendarDays,
    ShieldCheck,

    Users,
} from 'lucide-react';
import { type StaffDetails, type StaffAddressDetails, type StaffDocumentRecord, getStaffById, downloadStaffDocument, type StaffEducationDetails } from '../services/staff.service';



const formatLabel = (value?: string | null) => {
    if (!value) return '—';

    return value
        .toLowerCase()
        .split('_')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};

const formatDate = (value?: string | null) => {
    if (!value) return '—';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return '—';

    return date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
};

const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const getFullName = (staff: StaffDetails) =>
    [
        staff.firstName,
        staff.middleName,
        staff.lastName,
    ]
        .filter(Boolean)
        .join(' ');

const getStatusStyle = (status: string) => {
    switch (status) {
        case 'ACTIVE':
        case 'APPROVED':
            return 'border-green-200 bg-green-50 text-green-700';

        case 'PENDING_ACTIVATION':
        case 'PENDING':
            return 'border-amber-200 bg-amber-50 text-amber-700';

        case 'REJECTED':
        case 'SUSPENDED':
        case 'INACTIVE':
            return 'border-red-200 bg-red-50 text-red-700';

        default:
            return 'border-[#DED3E9] bg-[#F8F5FC] text-[#6941A5]';
    }
};

function StatusBadge({ status }: { status: string }) {
    return (
        <span
            className={`inline-flex rounded border px-2 py-1 text-[10px] font-semibold ${getStatusStyle(status)}`}
        >
            {formatLabel(status)}
        </span>
    );
}

function Section({
    title,
    icon: Icon,
    children,
}: {
    title: string;
    icon: React.ElementType;
    children: React.ReactNode;
}) {
    return (
        <section className="overflow-hidden rounded-lg border border-[#EAE2F3] bg-white">
            <div className="flex items-center gap-2 border-b border-dashed border-[#DED3E9] bg-[#F8F5FC] px-4 py-3">
                <Icon size={15} className="text-[#6941A5]" />

                <h2 className="text-xs font-semibold text-[#292333]">
                    {title}
                </h2>
            </div>

            <div className="p-4">
                {children}
            </div>
        </section>
    );
}

function InfoItem({
    label,
    value,
}: {
    label: string;
    value?: string | number | null;
}) {
    return (
        <div className="min-w-0">
            <p className="text-[10px] font-medium uppercase tracking-wide text-[#958AA1]">
                {label}
            </p>

            <p className="mt-1 break-words text-xs font-medium text-[#292333]">
                {value === null || value === undefined || value === ''
                    ? '—'
                    : value}
            </p>
        </div>
    );
}

function AddressBlock({
    address,
    title,
}: {
    address?: StaffAddressDetails;
    title: string;
}) {
    if (!address) {
        return (
            <div className="rounded-md border border-dashed border-[#EAE2F3] p-3">
                <p className="text-xs font-semibold text-[#51465E]">
                    {title}
                </p>

                <p className="mt-2 text-xs text-[#958AA1]">
                    Address information unavailable.
                </p>
            </div>
        );
    }

    const addressLine = [
        address.houseFlat,
        address.street,
        address.landmark,
        address.city,
        address.district,
        address.state,
        address.pincode,
        address.country,
    ]
        .filter(Boolean)
        .join(', ');

    return (
        <div className="rounded-md border border-[#EAE2F3] p-3">
            <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[#51465E]">
                    {title}
                </p>

                <MapPin size={14} className="text-[#A594BA]" />
            </div>

            <p className="mt-2 text-xs leading-5 text-[#51465E]">
                {addressLine || '—'}
            </p>
        </div>
    );
}

function DocumentItem({
    document,
    onDownload,
    downloading,
}: {
    document: StaffDocumentRecord;
    onDownload: (document: StaffDocumentRecord) => void;
    downloading: boolean;
}) {
    return (
        <div className="flex flex-col gap-3 rounded-md border border-[#EAE2F3] bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#F1EBFA]">
                    <FileText size={17} className="text-[#6941A5]" />
                </div>

                <div className="min-w-0">
                    <p className="break-all text-xs font-semibold text-[#292333]">
                        {document.originalFileName}
                    </p>

                    <p className="mt-1 text-[10px] text-[#958AA1]">
                        {formatLabel(document.documentType)}
                        {' · '}
                        {formatFileSize(document.fileSize)}
                    </p>

                    <p className="mt-1 text-[10px] text-[#958AA1]">
                        Uploaded {formatDate(document.uploadedAt)}
                    </p>

                    {document.rejectionReason && (
                        <p className="mt-2 text-[10px] text-red-600">
                            Reason: {document.rejectionReason}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
                <StatusBadge status={document.verificationStatus} />

                <button
                    type="button"
                    disabled={downloading}
                    onClick={() => onDownload(document)}
                    className="flex h-8 items-center gap-1.5 rounded border border-[#DED3E9] bg-white px-2.5 text-[10px] font-semibold text-[#6941A5] transition hover:bg-[#F8F5FC] disabled:opacity-50"
                >
                    {downloading ? (
                        <LoaderCircle size={12} className="animate-spin" />
                    ) : (
                        <Download size={12} />
                    )}

                    Download
                </button>
            </div>
        </div>
    );
}

export default function StaffProfilePage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [staff, setStaff] = useState<StaffDetails | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [downloadingId, setDownloadingId] = useState<string | null>(null);

    useEffect(() => {
        if (!id) {
            setError('Staff ID is missing.');
            setIsLoading(false);
            return;
        }

        let cancelled = false;

        const fetchProfile = async () => {
            try {
                setIsLoading(true);
                setError('');

                const response = await getStaffById(id);

                if (!cancelled) {
                    setStaff(response.data);
                }
            } catch (error) {
                console.error('Failed to fetch staff profile:', error);

                if (!cancelled) {
                    setError('Unable to load this staff profile. Please try again.');
                }
            } finally {
                if (!cancelled) {
                    setIsLoading(false);
                }
            }
        };

        void fetchProfile();

        return () => {
            cancelled = true;
        };
    }, [id]);

    const handleDocumentDownload = async (
        document: StaffDocumentRecord,
    ) => {
        if (!id) return;

        try {
            setDownloadingId(document.id);

            const response = await downloadStaffDocument(id, document.id);

            window.open(response.downloadUrl, '_blank', 'noopener,noreferrer');
        } catch (error) {
            console.error('Document download failed:', error);
            window.alert('Unable to download this document. Please try again.');
        } finally {
            setDownloadingId(null);
        }
    };

    if (isLoading) {
        return (
            <div className="flex min-h-[50vh] flex-col items-center justify-center">
                <LoaderCircle size={26} className="animate-spin text-[#6941A5]" />

                <p className="mt-3 text-xs text-[#958AA1]">
                    Loading staff profile...
                </p>
            </div>
        );
    }

    if (error || !staff) {
        return (
            <div className="rounded-lg border border-[#EAE2F3] bg-white py-14 text-center">
                <UserRound size={28} className="mx-auto text-[#B8A9C9]" />

                <p className="mt-3 text-xs font-semibold text-[#292333]">
                    {error || 'Staff profile not found.'}
                </p>

                <button
                    type="button"
                    onClick={() => navigate('/staff')}
                    className="mt-4 text-xs font-semibold text-[#6941A5] hover:underline"
                >
                    Back to Staff Directory
                </button>
            </div>
        );
    }

    const currentAddress = staff.addresses.find(
        (address: StaffAddressDetails) => address.addressType === 'CURRENT',
    );

    const permanentAddress = staff.addresses.find(
        (address: StaffAddressDetails) => address.addressType === 'PERMANENT',
    );

    const workLocation =
        staff.workLocationType === 'DEPOT'
            ? staff.depot?.name ?? 'Depot not assigned'
            : staff.workLocationType === 'OTHER'
                ? staff.otherLocationName ?? 'Other location'
                : 'Headquarters';

    return (
        <div className="w-full space-y-4 pb-8">
            {/* Page Navigation */}
            <div className="flex items-center justify-between">
                <button
                    type="button"
                    onClick={() => navigate('/staff')}
                    className="flex items-center gap-2 text-xs font-medium text-[#81758F] transition hover:text-[#6941A5]"
                >
                    <ArrowLeft size={15} />
                    Back to Staff Directory
                </button>

                <button
                    type="button"
                    onClick={() => navigate(`/staff/${staff.id}/edit`)}
                    className="flex h-8 items-center gap-1.5 rounded border border-[#6941A5] bg-[#6941A5] px-3 text-xs font-semibold text-white transition hover:bg-[#57338D]"
                >
                    <Pencil size={12} />
                    Edit Profile
                </button>
            </div>

            {/* Profile Header */}
            <div className="overflow-hidden rounded-lg border border-[#DED3E9] bg-white">
                <div className="border-b border-dashed border-[#DED3E9] bg-[#F8F5FC] px-4 py-4 sm:px-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#DED3E9] bg-white">
                                <UserRound size={23} className="text-[#6941A5]" />
                            </div>

                            <div className="min-w-0">
                                <h1 className="text-base font-bold text-[#292333]">
                                    {getFullName(staff)}
                                </h1>

                                <p className="mt-1 text-xs text-[#81758F]">
                                    {staff.employeeId}
                                    {' · '}
                                    {staff.designation}
                                </p>

                                <p className="mt-1 text-[10px] text-[#958AA1]">
                                    {staff.staffRole?.name ?? 'Unassigned'}
                                    {' · '}
                                    {staff.department}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <StatusBadge status={staff.employmentStatus} />
                            <StatusBadge status={staff.user.status} />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3">
                    <div className="flex items-center gap-2">
                        <Mail size={14} className="text-[#A594BA]" />
                        <div className="min-w-0">
                            <p className="text-[10px] text-[#958AA1]">Official Email</p>
                            <p className="break-all text-xs font-medium text-[#51465E]">
                                {staff.user.officialEmail}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Phone size={14} className="text-[#A594BA]" />
                        <div>
                            <p className="text-[10px] text-[#958AA1]">Mobile Number</p>
                            <p className="text-xs font-medium text-[#51465E]">
                                {staff.contact?.mobileNumber ?? '—'}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <CalendarDays size={14} className="text-[#A594BA]" />
                        <div>
                            <p className="text-[10px] text-[#958AA1]">Joining Date</p>
                            <p className="text-xs font-medium text-[#51465E]">
                                {formatDate(staff.joiningDate)}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Personal Information */}
            <Section title="Personal Information" icon={UserRound}>
                <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
                    <InfoItem label="First Name" value={staff.firstName} />
                    <InfoItem label="Middle Name" value={staff.middleName} />
                    <InfoItem label="Last Name" value={staff.lastName} />
                    <InfoItem label="Father's Name" value={staff.fatherName} />
                    <InfoItem label="Mother's Name" value={staff.motherName} />
                    <InfoItem label="Gender" value={formatLabel(staff.gender)} />
                    <InfoItem label="Date of Birth" value={formatDate(staff.dateOfBirth)} />
                    <InfoItem label="Blood Group" value={staff.bloodGroup} />
                    <InfoItem label="Marital Status" value={formatLabel(staff.maritalStatus)} />
                    <InfoItem label="Nationality" value={staff.nationality} />
                </div>
            </Section>

            {/* Contact Information */}
            <Section title="Contact Information" icon={Phone}>
                <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
                    <InfoItem label="Official Email" value={staff.user.officialEmail} />
                    <InfoItem label="Personal Email" value={staff.contact?.personalEmail} />
                    <InfoItem label="Mobile Number" value={staff.contact?.mobileNumber} />
                    <InfoItem label="Alternate Mobile" value={staff.contact?.alternateMobileNumber} />
                    <InfoItem label="Emergency Contact" value={staff.contact?.emergencyContactName} />
                    <InfoItem label="Emergency Number" value={staff.contact?.emergencyContactNumber} />
                    <InfoItem
                        label="Relationship"
                        value={staff.contact?.emergencyContactRelationship}
                    />
                </div>
            </Section>

            {/* Address Information */}
            <Section title="Address Information" icon={MapPin}>
                <div className="grid gap-3 md:grid-cols-2">
                    <AddressBlock
                        title="Current Address"
                        address={currentAddress}
                    />

                    <AddressBlock
                        title="Permanent Address"
                        address={permanentAddress}
                    />
                </div>

                {staff.sameAsCurrentAddress && (
                    <p className="mt-3 text-[10px] text-[#81758F]">
                        Permanent address is the same as current address.
                    </p>
                )}
            </Section>

            {/* Employment Information */}
            <Section title="Employment Information" icon={BriefcaseBusiness}>
                <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
                    <InfoItem label="Employee ID" value={staff.employeeId} />
                    <InfoItem label="Staff Role" value={staff.staffRole?.name} />
                    <InfoItem label="Designation" value={staff.designation} />
                    <InfoItem label="Department" value={staff.department} />
                    <InfoItem label="Employment Type" value={formatLabel(staff.employmentType)} />
                    <InfoItem label="Employment Status" value={formatLabel(staff.employmentStatus)} />
                    <InfoItem label="Joining Date" value={formatDate(staff.joiningDate)} />
                    <InfoItem label="Work Location Type" value={formatLabel(staff.workLocationType)} />
                    <InfoItem label="Assigned Location" value={workLocation} />
                    <InfoItem label="Depot Code" value={staff.depot?.code} />
                </div>
            </Section>

            {/* Education Information */}
            <Section title="Educational Information" icon={GraduationCap}>
                {staff.education.length > 0 ? (
                    <div className="space-y-3">
                        {staff.education.map((education: StaffEducationDetails) => (
                            <div
                                key={education.id}
                                className="rounded-md border border-[#EAE2F3] p-3"
                            >
                                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <p className="text-xs font-semibold text-[#292333]">
                                            {education.qualificationName || formatLabel(education.level)}
                                        </p>

                                        <p className="mt-1 text-[10px] text-[#81758F]">
                                            {formatLabel(education.level)}
                                        </p>
                                    </div>

                                    <span className="rounded border border-[#DED3E9] bg-[#F8F5FC] px-2 py-1 text-[10px] font-semibold text-[#6941A5]">
                                        {education.passingYear ?? 'Year unavailable'}
                                    </span>
                                </div>

                                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                                    <InfoItem label="Specialization" value={education.specialization} />
                                    <InfoItem label="Board" value={education.boardName} />
                                    <InfoItem label="Stream" value={education.stream} />
                                    <InfoItem label="Institution" value={education.institutionName} />
                                    <InfoItem label="University" value={education.universityName} />
                                    <InfoItem label="Issuing Organization" value={education.issuingOrganization} />
                                    <InfoItem label="Grade / Percentage" value={education.percentageGrade} />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-xs text-[#958AA1]">
                        No educational records available.
                    </p>
                )}
            </Section>

            {/* Documents */}
            <Section title="Uploaded Documents" icon={FileText}>
                {staff.documents.length > 0 ? (
                    <div className="space-y-2">
                        {staff.documents.map((document: StaffDocumentRecord) => (
                            <DocumentItem
                                key={document.id}
                                document={document}
                                onDownload={handleDocumentDownload}
                                downloading={downloadingId === document.id}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="text-xs text-[#958AA1]">
                        No documents have been uploaded.
                    </p>
                )}
            </Section>

            {/* Account Information */}
            <Section title="Account & System Access" icon={ShieldCheck}>
                <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3">
                    <InfoItem label="Account Email" value={staff.user.officialEmail} />
                    <InfoItem label="Account Status" value={formatLabel(staff.user.status)} />
                    <InfoItem label="Last Login" value={formatDate(staff.user.lastLoginAt)} />
                </div>

                <div className="mt-4 border-t border-dashed border-[#EAE2F3] pt-4">
                    <div className="mb-3 flex items-center gap-2">
                        <Users size={14} className="text-[#A594BA]" />

                        <p className="text-xs font-semibold text-[#51465E]">
                            Assigned Access Roles
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {staff.user.userRoles.length > 0 ? (
                            staff.user.userRoles.map(({ role }: {
                                role: {
                                    id: string;
                                    name: string;
                                    description: string | null;
                                }
                            }) => (
                                <div
                                    key={role.id}
                                    className="rounded border border-[#DED3E9] bg-[#F8F5FC] px-3 py-2"
                                >
                                    <p className="text-xs font-semibold text-[#6941A5]">
                                        {role.name}
                                    </p>

                                    {role.description && (
                                        <p className="mt-1 text-[10px] text-[#81758F]">
                                            {role.description}
                                        </p>
                                    )}
                                </div>
                            ))
                        ) : (
                            <p className="text-xs text-[#958AA1]">
                                No system access roles assigned.
                            </p>
                        )}
                    </div>
                </div>
            </Section>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-dashed border-[#DED3E9] pt-3">
                <p className="text-[10px] text-[#958AA1]">
                    Staff profile · {staff.employeeId}
                </p>

                <button
                    type="button"
                    onClick={() => navigate('/staff')}
                    className="text-xs font-semibold text-[#6941A5] hover:underline"
                >
                    Back to Directory
                </button>
            </div>
        </div>
    );
}
