"use client";

import Link from "next/link";

import { useStaffPatientRealtime } from "@/hooks/use-staff-patient-realtime";

import PatientDetailSection, {
  DetailField,
} from "@/components/staff/patient-detail-section";

import ProgressBar from "@/components/staff/progress-bar";
import StaffHeader from "@/components/staff/staff-header";
import StatusBadge from "@/components/staff/status-badge";
import RealtimeNotice from "@/components/shared/realtime-notice";

import type { PatientSession } from "@/types/patient";

interface PatientDetailClientProps {
  initialPatient: PatientSession;
}

export default function PatientDetailClient({
  initialPatient,
}: PatientDetailClientProps) {
  const { isRealtimeAvailable, patient } = useStaffPatientRealtime({
    initialPatient,
  });

  const { data, status, progress } = patient;

  const fullName = [data.firstName, data.middleName, data.lastName]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="min-h-screen bg-slate-50">
      <StaffHeader title="Patient Detail" />

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
        <Link
          href="/staff"
          className="text-sm font-medium text-slate-500 transition hover:text-slate-900"
        >
          ← Back to patients
        </Link>

        <Link
          href={`/patient/${encodeURIComponent(patient.id)}`}
          className="ml-4 text-sm font-medium text-blue-600 transition hover:text-blue-700"
        >
          Open matching Patient Form →
        </Link>

        {!isRealtimeAvailable && (
          <div className="mt-6">
            <RealtimeNotice isAvailable={isRealtimeAvailable} />
          </div>
        )}

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-semibold text-slate-950">
                {fullName || "Unnamed Patient"}
              </h1>

              <StatusBadge status={status} />
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Session ID: {patient.id}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Last updated {formatUpdatedAt(patient.updatedAt)}
            </p>
          </div>

          <div className="w-full lg:max-w-xs">
            <ProgressBar progress={progress} />
          </div>
        </div>
      </section>

      <div className="mt-6 space-y-6">
        <PatientDetailSection title="Personal Information">
          <DetailField label="First Name" value={data.firstName} />

          <DetailField label="Middle Name" value={data.middleName} />

          <DetailField label="Last Name" value={data.lastName} />

          <DetailField label="Date of Birth" value={data.dateOfBirth} />

          <DetailField label="Gender" value={getGenderLabel(data.gender)} />

          <DetailField label="Nationality" value={data.nationality} />

          <DetailField label="Religion" value={data.religion} />
        </PatientDetailSection>

        <PatientDetailSection title="Contact Information">
          <DetailField label="Phone Number" value={data.phoneNumber} />

          <DetailField label="Email" value={data.email} />

          <DetailField
            label="Preferred Language"
            value={getLanguageLabel(data.preferredLanguage)}
          />

          <div className="md:col-span-2">
            <DetailField label="Address" value={data.address} />
          </div>
        </PatientDetailSection>

        <PatientDetailSection title="Emergency Contact">
          <DetailField label="Name" value={data.emergencyContactName} />

          <DetailField
            label="Relationship"
            value={data.emergencyContactRelationship}
          />
        </PatientDetailSection>
        </div>
      </main>
    </div>
  );
}

function getGenderLabel(value: string) {
  const labels: Record<string, string> = {
    male: "Male",
    female: "Female",
    other: "Other",
  };

  return labels[value] ?? value;
}

function getLanguageLabel(value: string) {
  const labels: Record<string, string> = {
    th: "Thai",
    en: "English",
  };

  return labels[value] ?? value;
}

function formatUpdatedAt(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Bangkok",
  }).format(new Date(value));
}
