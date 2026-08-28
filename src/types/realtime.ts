import type { PatientFormData, PatientStatus } from "@/types/patient";

export type PatientField = keyof PatientFormData;

export interface PatientFieldUpdatePayload {
  sessionId: string;
  field: PatientField;
  value: string;
  progress: number;
}

export interface PatientStatusUpdatePayload {
  sessionId: string;
  status: PatientStatus;
}

export interface PatientSubmittedPayload {
  sessionId: string;
  status: "submitted";
  progress: 100;
}

export const RealtimeEvent = {
  fieldUpdate: "patient:field-update",
  statusUpdate: "patient:status-update",
  patientSubmitted: "patient:submitted",
} as const;

const patientFields = new Set<string>([
  "firstName",
  "middleName",
  "lastName",
  "dateOfBirth",
  "gender",
  "phoneNumber",
  "email",
  "address",
  "preferredLanguage",
  "nationality",
  "emergencyContactName",
  "emergencyContactRelationship",
  "religion",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function isPatientFieldUpdatePayload(
  value: unknown,
): value is PatientFieldUpdatePayload {
  return (
    isRecord(value) &&
    typeof value.sessionId === "string" &&
    typeof value.field === "string" &&
    patientFields.has(value.field) &&
    typeof value.value === "string" &&
    typeof value.progress === "number"
  );
}

export function isPatientStatusUpdatePayload(
  value: unknown,
): value is PatientStatusUpdatePayload {
  return (
    isRecord(value) &&
    typeof value.sessionId === "string" &&
    (value.status === "active" || value.status === "inactive")
  );
}

export function isPatientSubmittedPayload(
  value: unknown,
): value is PatientSubmittedPayload {
  return (
    isRecord(value) &&
    typeof value.sessionId === "string" &&
    value.status === "submitted" &&
    value.progress === 100
  );
}
