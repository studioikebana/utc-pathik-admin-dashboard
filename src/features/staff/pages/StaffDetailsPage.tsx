
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  LoaderCircle,
  Download,
  Trash2,
  FileText,
  UserRound,
  Phone,
  HeartPulse,
  MapPin,
  MapPinned,
  GraduationCap,
  Users,
  BriefcaseBusiness,
} from 'lucide-react';
import {
  getStaffById,
  downloadStaffDocument,
  deleteStaffDocument,
  type StaffDetails,
} from '../services/staff.service';
import StaffInfoTicket from '../components/organisms/StaffInfoTicket';

function StaffDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [staff, setStaff] = useState<StaffDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingDocumentId, setDeletingDocumentId] = useState<string | null>(
    null,
  );
  const [downloadingDocumentId, setDownloadingDocumentId] = useState<
    string | null
  >(null);
  const [documentActionError, setDocumentActionError] = useState('');
  useEffect(() => {
    const fetchStaffDetails = async () => {
      if (!id || id === 'null' || id === 'undefined') {
          setError('Staff profile ID is missing.');
          return;
      }
  
      try {
          setIsLoading(true);
          setError('');
  
          const response = await getStaffById(id);
          setStaff(response.data);
      } catch (error) {
          console.error('Failed to fetch staff details:', error);
          setError('Unable to load staff details.');
      } finally {
          setIsLoading(false);
      }
  };

    void fetchStaffDetails();
  }, [id]);
  const handleDownloadDocument = async (documentId: string) => {
    if (!id) return;

    try {
      setDocumentActionError('');
      setDownloadingDocumentId(documentId);

      const response = await downloadStaffDocument(id, documentId);

      const link = document.createElement('a');
      link.href = response.downloadUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
    } catch (err) {
      console.error('Failed to download staff document:', err);
      setDocumentActionError(
        'Unable to download this document. Please try again.',
      );
    } finally {
      setDownloadingDocumentId(null);
    }
  };

  const handleDeleteDocument = async (documentId: string) => {
    if (!id) return;

    const confirmed = window.confirm(
      'Are you sure you want to permanently delete this document?',
    );

    if (!confirmed) return;

    try {
      setDocumentActionError('');
      setDeletingDocumentId(documentId);

      await deleteStaffDocument(id, documentId);

      const response = await getStaffById(id);
      setStaff(response.data);
    } catch (err) {
      console.error('Failed to delete staff document:', err);
      setDocumentActionError(
        'Unable to delete this document. Please try again.',
      );
    } finally {
      setDeletingDocumentId(null);
    }
  };
  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center gap-3">
        <LoaderCircle className="animate-spin text-[#6941A5]" size={22} />
        <span className="text-sm text-[#958AA1]">
          Loading staff details...
        </span>
      </div>
    );
  }

  if (error || !staff) {
    return (
      <div className="rounded-xl border border-[#EAE2F3] bg-white p-6">
        <button
          type="button"
          onClick={() => navigate('/staff')}
          className="mb-4 flex items-center gap-2 text-sm font-medium text-[#6941A5]"
        >
          <ArrowLeft size={16} />
          Back to Staff
        </button>

        <p className="text-sm text-red-600">
          {error || 'Staff record not found.'}
        </p>
      </div>
    );
  }

  const fullName = [
    staff.firstName,
    staff.middleName,
    staff.lastName,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={() => navigate('/staff')}
        className="flex items-center gap-2 text-sm font-medium text-[#6941A5] transition hover:text-[#523080]"
      >
        <ArrowLeft size={17} />
        Back to Staff
      </button>

      {/* STAFF OVERVIEW */}

      <StaffInfoTicket
        title="Staff Details"
        subtitle="Staff profile and employment overview"
        sideLabel="STAFF"
        icon={Users}
      >
        {/* Staff Identity */}
        <div className="flex flex-col justify-between gap-3 border-b border-dashed border-[#E5D9F0] bg-[#FBF9FD] px-4 py-3 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <h2 className="text-lg font-medium text-[#40364D]">
              {fullName}
            </h2>
            <p className="mt-0.5 text-xs font-medium tracking-wide text-[#958AA1]">
              {staff.employeeId}
            </p>
          </div>

          <span className="w-fit rounded-full bg-[#F1EBFA] px-3 py-1 text-xs font-semibold text-[#6941A5]">
            {staff.employmentStatus.replaceAll('_', ' ')}
          </span>
        </div>

        {/* Employment Details */}
        <div className="grid grid-cols-1 gap-x-6 px-4 py-1 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: 'Staff Role',
              value: staff.staffRole?.name,
            },
            {
              label: 'Designation',
              value: staff.designation,
            },
            {
              label: 'Department',
              value: staff.department,
            },
            {
              label: 'Official Email',
              value: staff.user.officialEmail,
            },
            {
              label: 'Employment Type',
              value: staff.employmentType.replaceAll('_', ' '),
            },
            {
              label: 'Joining Date',
              value: new Date(staff.joiningDate).toLocaleDateString('en-IN'),
            },
          ].map((item) => (
            <div
              key={item.label}
              className="min-w-0 border-b border-dashed border-[#F0EBF5] py-2.5"
            >
              <p className="text-[13px] font-medium text-[#958AA1]">
                {item.label}
              </p>
              <p
                className="mt-0.5 break-words text-sm font-medium text-[#40364D]"
                title={item.value || '—'}
              >
                {item.value || '—'}
              </p>
            </div>
          ))}
        </div>
      </StaffInfoTicket>

      {/* PERSONAL INFORMATION */}
      <StaffInfoTicket
        title="Personal Information"
        subtitle="Personal details provided during staff registration"
        sideLabel="PERSONAL"
        icon={UserRound}
      >
        {/* Details Grid */}
        <div className="grid grid-cols-1 gap-x-6 px-4 py-1 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'First Name', value: staff.firstName },
            { label: 'Middle Name', value: staff.middleName },
            { label: 'Last Name', value: staff.lastName },
            { label: "Father's Name", value: staff.fatherName },
            { label: "Mother's Name", value: staff.motherName },
            { label: 'Gender', value: staff.gender },
            {
              label: 'Date of Birth',
              value: staff.dateOfBirth
                ? new Date(staff.dateOfBirth).toLocaleDateString('en-IN')
                : '',
            },
            { label: 'Blood Group', value: staff.bloodGroup },
            { label: 'Marital Status', value: staff.maritalStatus },
            { label: 'Nationality', value: staff.nationality },
          ].map((item) => (
            <div
              key={item.label}
              className="min-w-0 border-b border-dashed border-[#F0EBF5] py-2.5 last:border-b-0"
            >
              <p className="text-[13px] font-medium text-[#958AA1]">
                {item.label}
              </p>
              <p
                className="mt-0.5 truncate text-sm font-medium text-[#40364D]"
                title={item.value || '—'}
              >
                {item.value || '—'}
              </p>
            </div>
          ))}
        </div>
      </StaffInfoTicket>

      {/* CONTACT INFORMATION */}
      <StaffInfoTicket
        title="Contact Information"
        subtitle="Personal and emergency contact details"
        sideLabel="CONTACT"
        icon={Phone}
      >
        {/* Personal Contact */}
        <div className="grid grid-cols-1 gap-x-6 px-4 py-1 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: 'Personal Email',
              value: staff.contact?.personalEmail,
            },
            {
              label: 'Mobile Number',
              value: staff.contact?.mobileNumber,
            },
            {
              label: 'Alternate Mobile Number',
              value: staff.contact?.alternateMobileNumber,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="min-w-0 border-b border-dashed border-[#F0EBF5] py-2.5"
            >
              <p className="text-[13px] font-medium text-[#958AA1]">
                {item.label}
              </p>
              <p
                className="mt-0.5 break-words text-sm font-medium text-[#40364D]"
                title={item.value || '—'}
              >
                {item.value || '—'}
              </p>
            </div>
          ))}
        </div>

        {/* Emergency Contact */}
        <div className="border-t border-dashed border-[#E5D9F0]">
          <div className="flex items-center gap-2 bg-[#FBF9FD] px-4 py-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#F1EBFA] text-[#6941A5]">
              <HeartPulse size={13} />
            </div>
            <h5 className="text-xs font-semibold text-[#6941A5]">
              Emergency Contact
            </h5>
          </div>

          <div className="grid grid-cols-1 gap-x-6 px-4 py-1 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                label: 'Contact Name',
                value: staff.contact?.emergencyContactName,
              },
              {
                label: 'Contact Number',
                value: staff.contact?.emergencyContactNumber,
              },
              {
                label: 'Relationship',
                value: staff.contact?.emergencyContactRelationship,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="min-w-0 border-b border-dashed border-[#F0EBF5] py-2.5 last:border-b-0"
              >
                <p className="text-[13px] font-medium text-[#958AA1]">
                  {item.label}
                </p>
                <p className="mt-0.5 truncate text-sm font-medium text-[#40364D]">
                  {item.value || '—'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </StaffInfoTicket>

      {/* ADDRESS INFORMATION */}
      <StaffInfoTicket
        title="Address Information"
        subtitle="Current and permanent residential addresses"
        sideLabel="ADDRESS"
        icon={MapPin}
      >
        {(['CURRENT', 'PERMANENT'] as const).map((addressType) => {
          const address = staff.addresses.find(
            (item) => item.addressType === addressType,
          );

          return (
            <div
              key={addressType}
              className={
                addressType === 'PERMANENT'
                  ? 'border-t border-dashed border-[#E5D9F0]'
                  : ''
              }
            >
              {/* Address Type Header */}
              <div className="flex items-center justify-between gap-3 bg-[#FBF9FD] px-4 py-2">
                <h5 className="text-xs font-semibold text-[#6941A5]">
                  {addressType === 'CURRENT'
                    ? 'Current Address'
                    : 'Permanent Address'}
                </h5>

                {!address && (
                  <span className="text-xs text-[#958AA1]">
                    Not provided
                  </span>
                )}
              </div>

              {/* Address Details */}
              {address && (
                <div className="grid grid-cols-1 gap-x-6 px-4 py-1 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { label: 'House / Flat', value: address.houseFlat },
                    { label: 'Street', value: address.street },
                    { label: 'Landmark', value: address.landmark },
                    { label: 'City', value: address.city },
                    { label: 'District', value: address.district },
                    { label: 'State', value: address.state },
                    { label: 'PIN Code', value: address.pincode },
                    { label: 'Country', value: address.country },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="min-w-0 border-b border-dashed border-[#F0EBF5] py-2.5"
                    >
                      <p className="text-[13px] font-medium text-[#958AA1]">
                        {item.label}
                      </p>
                      <p
                        className="mt-0.5 truncate text-sm font-medium text-[#40364D]"
                        title={item.value || '—'}
                      >
                        {item.value || '—'}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </StaffInfoTicket>

      {/* EMPLOYMENT LOCATION */}

      <StaffInfoTicket
        title="Employment Information"
        subtitle="Employee role, employment details and assigned work location"
        sideLabel="EMPLOYMENT"
        icon={BriefcaseBusiness}
      >
        {/* Employment Details */}
        <div className="grid grid-cols-1 gap-x-6 px-4 py-1 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: 'Employee ID', value: staff.employeeId },
            { label: 'Staff Role', value: staff.staffRole?.name },
            { label: 'Designation', value: staff.designation },
            { label: 'Department', value: staff.department },
            {
              label: 'Employment Type',
              value: staff.employmentType?.replaceAll('_', ' '),
            },
            {
              label: 'Employment Status',
              value: staff.employmentStatus?.replaceAll('_', ' '),
            },
            {
              label: 'Joining Date',
              value: staff.joiningDate
                ? new Date(staff.joiningDate).toLocaleDateString('en-IN')
                : '—',
            },
          ].map((item) => (
            <div
              key={item.label}
              className="min-w-0 border-b border-dashed border-[#F0EBF5] py-2.5"
            >
              <p className="text-[13px] font-medium text-[#958AA1]">
                {item.label}
              </p>
              <p className="mt-0.5 break-words text-sm font-medium text-[#40364D]">
                {item.value || '—'}
              </p>
            </div>
          ))}
        </div>

        {/* Work Location */}
        <div className="border-t border-dashed border-[#E5D9F0]">
          <div className="bg-[#FBF9FD] px-4 py-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6941A5]">
              Work Location
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-6 px-4 py-1 sm:grid-cols-2 lg:grid-cols-3">
            <div className="min-w-0 border-b border-dashed border-[#F0EBF5] py-2.5">
              <p className="text-[13px] font-medium text-[#958AA1]">
                Work Location Type
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#40364D]">
                {staff.workLocationType?.replaceAll('_', ' ') || '—'}
              </p>
            </div>

            {staff.workLocationType === 'HEADQUARTERS' && (
              <div className="min-w-0 border-b border-dashed border-[#F0EBF5] py-2.5">
                <p className="text-[13px] font-medium text-[#958AA1]">
                  Assigned Location
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#40364D]">
                  {'UTC PATHIK Headquarters'}
                </p>
              </div>
            )}

            {staff.workLocationType === 'DEPOT' && staff.depot && (
              <>
                {[
                  { label: 'Depot Name', value: staff.depot.name },
                  { label: 'Depot Code', value: staff.depot.code },
                  { label: 'Depot City', value: staff.depot.city },
                  { label: 'Depot District', value: staff.depot.district },
                  { label: 'Depot State', value: staff.depot.state },
                  {
                    label: 'Depot Status',
                    value: staff.depot.isActive ? 'Active' : 'Inactive',
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="min-w-0 border-b border-dashed border-[#F0EBF5] py-2.5"
                  >
                    <p className="text-[13px] font-medium text-[#958AA1]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 break-words text-sm font-medium text-[#40364D]">
                      {item.value || '—'}
                    </p>
                  </div>
                ))}
              </>
            )}

            {staff.workLocationType === 'OTHER' && (
              <div className="min-w-0 border-b border-dashed border-[#F0EBF5] py-2.5">
                <p className="text-[13px] font-medium text-[#958AA1]">
                  Other Location
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#40364D]">
                  {staff.otherLocationName || '—'}
                </p>
              </div>
            )}
          </div>

          {staff.workLocationType === 'DEPOT' && staff.depot?.address && (
            <div className="border-t border-dashed border-[#E5D9F0] px-4 py-3">
              <p className="text-[13px] font-medium text-[#958AA1]">
                Depot Address
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#40364D]">
                {staff.depot.address}
              </p>
            </div>
          )}
        </div>
      </StaffInfoTicket>


      {/* EDUCATION INFORMATION */}

      <StaffInfoTicket
        title="Education Information"
        subtitle="Academic qualifications and educational background"
        sideLabel="EDUCATION"
        icon={GraduationCap}
      >
        {staff.education.length === 0 ? (
          <p className="px-4 py-5 text-sm text-[#958AA1]">
            No education details available.
          </p>
        ) : (
          <div>
            {staff.education.map((education, index) => {
              const educationFields = [
                { label: 'Qualification', value: education.qualificationName },
                { label: 'Specialization', value: education.specialization },
                { label: 'Stream', value: education.stream },
                { label: 'Institution', value: education.institutionName },
                { label: 'University', value: education.universityName },
                { label: 'Board', value: education.boardName },
                {
                  label: 'Issuing Organization',
                  value: education.issuingOrganization,
                },
                {
                  label: 'Percentage / Grade',
                  value: education.percentageGrade,
                },
              ].filter(
                (item) =>
                  item.value !== null &&
                  item.value !== undefined &&
                  String(item.value).trim() !== '',
              );

              return (
                <div
                  key={education.id}
                  className={
                    index > 0
                      ? 'border-t border-dashed border-[#E5D9F0]'
                      : ''
                  }
                >
                  {/* Qualification Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FBF9FD] px-4 py-2">
                    <h5 className="text-xs font-semibold text-[#6941A5]">
                      {education.level?.replaceAll('_', ' ') ||
                        `Qualification ${index + 1}`}
                    </h5>

                    {education.passingYear && (
                      <span className="rounded-md bg-[#F1EBFA] px-2.5 py-1 text-xs font-semibold text-[#6941A5]">
                        {education.passingYear}
                      </span>
                    )}
                  </div>

                  {/* Only Available Education Details */}
                  {educationFields.length > 0 ? (
                    <div className="grid grid-cols-1 gap-x-6 px-4 py-1 sm:grid-cols-2 lg:grid-cols-3">
                      {educationFields.map((item) => (
                        <div
                          key={item.label}
                          className="min-w-0 border-b border-dashed border-[#F0EBF5] py-2.5"
                        >
                          <p className="text-[13px] font-medium text-[#958AA1]">
                            {item.label}
                          </p>
                          <p className="mt-0.5 break-words text-sm font-medium text-[#40364D]">
                            {item.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="px-4 py-4 text-xs text-[#958AA1]">
                      No additional details available for this qualification.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </StaffInfoTicket>


      {/* STAFF DOCUMENTS */}
      <StaffInfoTicket
        title="Staff Documents"
        subtitle="Uploaded identity, education, and employment documents"
        sideLabel="DOCUMENTS"
        icon={FileText}
      >
        {/* Document Count */}


        {/* Error Message */}
        {documentActionError && (
          <div className="mx-4 mt-3 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {documentActionError}
          </div>
        )}

        {/* Empty State */}
        {staff.documents.length === 0 ? (
          <div className="px-4 py-10 text-center">
            <FileText
              size={30}
              className="mx-auto text-[#B7A9C8]"
            />
            <p className="mt-3 text-sm font-medium text-[#40364D]">
              No documents uploaded
            </p>
            <p className="mt-1 text-xs text-[#958AA1]">
              Documents uploaded during staff registration will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3 px-4 py-4">
            {staff.documents.map((doc) => {
              const isDownloading = downloadingDocumentId === doc.id;
              const isDeleting = deletingDocumentId === doc.id;

              const verificationStatus =
                doc.verificationStatus.replaceAll('_', ' ');

              const statusColor =
                doc.verificationStatus === 'VERIFIED'
                  ? 'bg-green-50 text-green-700'
                  : doc.verificationStatus === 'REJECTED'
                    ? 'bg-red-50 text-red-700'
                    : 'bg-amber-50 text-amber-700';

              const fileSize =
                doc.fileSize >= 1024 * 1024
                  ? `${(doc.fileSize / (1024 * 1024)).toFixed(2)} MB`
                  : `${(doc.fileSize / 1024).toFixed(1)} KB`;

              return (
                <div
                  key={doc.id}
                  className="rounded border border-[#F0EBF5] bg-white p-2"
                >
                  <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-start">
                    {/* File Details */}
                    <div className="flex min-w-0 gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#F1EBFA] text-[#6941A5]">
                        <FileText size={18} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="break-all text-sm font-medium text-[#40364D]">
                          {doc.originalFileName}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#958AA1]">
                          <span>{doc.documentType.replaceAll('_', ' ')}</span>
                          <span>|</span>
                          <span>{fileSize}</span>
                          <span>|</span>
                          <span>
                            Uploaded: {new Date(doc.uploadedAt).toLocaleDateString('en-IN')}
                          </span>
                        </div>


                      </div>
                    </div>

                    {/* Status and Actions */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded px-3 py-1 text-xs font-semibold ${statusColor}`}
                      >
                        {verificationStatus}
                      </span>

                      <button
                        type="button"
                        onClick={() => void handleDownloadDocument(doc.id)}
                        disabled={isDownloading || isDeleting}
                        className="flex items-center gap-2 rounded cursor-pointer border border-[#EAE2F3] px-3 py-2 text-xs font-medium text-[#6941A5] transition hover:bg-[#F8F5FC] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isDownloading ? (
                          <LoaderCircle size={14} className="animate-spin" />
                        ) : (
                          <Download size={14} />
                        )}
                        Download
                      </button>

                      <button
                        type="button"
                        onClick={() => void handleDeleteDocument(doc.id)}
                        disabled={isDeleting || isDownloading}
                        className="flex items-center gap-2 rounded border cursor-pointer border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isDeleting ? (
                          <LoaderCircle size={14} className="animate-spin" />
                        ) : (
                          <Trash2 size={14} />
                        )}
                        Delete
                      </button>
                    </div>
                  </div>

                  {/* Rejection Reason */}
                  {doc.rejectionReason && (
                    <div className="mt-3 rounded bg-red-50 px-3 py-2">
                      <p className="text-xs font-semibold text-red-700">
                        Rejection Reason
                      </p>
                      <p className="mt-1 text-xs text-red-600">
                        {doc.rejectionReason}
                      </p>
                    </div>
                  )}

                  {/* Review Information */}
                  {(doc.reviewer || doc.reviewedAt) && (
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 border-t border-dashed border-[#F0EBF5] pt-2.5">
                      {doc.reviewer && (
                        <p className="text-xs text-[#958AA1]">
                          Reviewed by: {doc.reviewer.officialEmail}
                        </p>
                      )}

                      {doc.reviewedAt && (
                        <p className="text-xs text-[#958AA1]">
                          Reviewed on:{' '}
                          {new Date(doc.reviewedAt).toLocaleDateString('en-IN')}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </StaffInfoTicket>

    </div>
  );
}

export default StaffDetailsPage;
