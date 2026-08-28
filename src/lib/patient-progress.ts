import type { PatientFormData } from "@/types/patient";

export const REQUIRED_PATIENT_FIELDS = [
  "firstName",
  "lastName",
  "dateOfBirth",
  "gender",
  "phoneNumber",
  "email",
  "address",
  "preferredLanguage",
  "nationality",
] as const satisfies readonly (keyof PatientFormData)[];

export function calculatePatientProgress(data: PatientFormData) {
  const completedFields = REQUIRED_PATIENT_FIELDS.filter((field) =>
    data[field].trim(),
  ).length;

  return Math.round(
    (completedFields / REQUIRED_PATIENT_FIELDS.length) * 100,
  );
}
