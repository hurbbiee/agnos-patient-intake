import type { PatientFormData } from "@/types/patient";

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
