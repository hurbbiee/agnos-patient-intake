import PatientDetailClient from "@/components/staff/patient-detail-client";
import { getMockPatientById } from "@/data/mock-patients";
import { createEmptyPatientSession } from "@/lib/patient-form";

interface StaffPatientDetailPageProps {
  params: Promise<{
    sessionId: string;
  }>;
}

export default async function StaffPatientDetailPage({
  params,
}: StaffPatientDetailPageProps) {
  const { sessionId } = await params;

  const patient =
    getMockPatientById(sessionId) ??
    createEmptyPatientSession(sessionId, "inactive");

  return <PatientDetailClient initialPatient={patient} />;
}
