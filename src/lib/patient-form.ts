import type {
  PatientFormData,
  PatientSession,
  PatientStatus,
} from "@/types/patient";

export function createEmptyPatientFormData(): PatientFormData {
  return {
    firstName: "",
    middleName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    phoneNumber: "",
    email: "",
    address: "",
    preferredLanguage: "th",
    nationality: "",
    emergencyContactName: "",
    emergencyContactRelationship: "",
    religion: "",
  };
}

export function createEmptyPatientSession(
  sessionId: string,
  status: PatientStatus = "active",
): PatientSession {
  const now = new Date().toISOString();

  return {
    id: sessionId,
    status,
    progress: 0,
    createdAt: now,
    updatedAt: now,
    data: createEmptyPatientFormData(),
  };
}
