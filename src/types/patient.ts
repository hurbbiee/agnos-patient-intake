export interface PatientFormData {
  firstName: string;
  middleName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phoneNumber: string;
  email: string;
  address: string;
  preferredLanguage: string;
  nationality: string;
  emergencyContactName: string;
  emergencyContactRelationship: string;
  religion: string;
}

export type PatientFormErrors = Partial<Record<keyof PatientFormData, string>>;

export type PatientStatus = "active" | "inactive" | "submitted";

export interface PatientSession {
  id: string;
  status: PatientStatus;
  progress: number;
  createdAt: string;
  updatedAt: string;
  data: PatientFormData;
}

