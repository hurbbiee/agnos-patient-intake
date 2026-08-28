import PatientClient from "@/components/patient/patient-client";
import { getMockPatientById } from "@/data/mock-patients";

interface PatientSessionPageProps {
  params: Promise<{
    sessionId: string;
  }>;
}

export default async function PatientSessionPage({
  params,
}: PatientSessionPageProps) {
  const { sessionId } = await params;
  const patient = getMockPatientById(sessionId);

  return (
    <PatientClient
      key={sessionId}
      sessionId={sessionId}
      initialData={patient?.data ?? null}
    />
  );
}
