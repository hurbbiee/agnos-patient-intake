import { notFound } from "next/navigation";

import PatientDetailClient from "@/components/staff/patient-detail-client";
import { getMockPatientById } from "@/data/mock-patients";

interface StaffPatientDetailPageProps {
  params: Promise<{
    sessionId: string;
  }>;
}

export default async function StaffPatientDetailPage({
  params,
}: StaffPatientDetailPageProps) {
  const { sessionId } = await params;

  const patient = getMockPatientById(sessionId);

  if (!patient) {
    notFound();
  }

  return <PatientDetailClient initialPatient={patient} />;
}
