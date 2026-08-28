import type { PatientSession } from "@/types/patient";

export const mockPatients: PatientSession[] = [
  {
    id: "patient-001",

    status: "active",

    progress: 100,

    data: {
      firstName: "Somchai",
      middleName: "",
      lastName: "Jaidee",

      dateOfBirth: "1995-05-20",

      gender: "male",

      phoneNumber: "0812345678",

      email: "somchai@example.com",

      address: "123 ถนนสุขุมวิท เขตวัฒนา กรุงเทพมหานคร",

      preferredLanguage: "th",

      nationality: "Thai",

      emergencyContactName: "Somsri Jaidee",

      emergencyContactRelationship: "Mother",

      religion: "Buddhism",
    },

    createdAt: "2026-08-28T07:30:00.000Z",

    updatedAt: "2026-08-28T08:20:00.000Z",
  },

  {
    id: "patient-002",

    status: "inactive",

    progress: 100,

    data: {
      firstName: "Jane",
      middleName: "",
      lastName: "Doe",

      dateOfBirth: "1998-11-10",

      gender: "female",

      phoneNumber: "0891234567",

      email: "jane@example.com",

      address: "Bangkok, Thailand",

      preferredLanguage: "en",

      nationality: "British",

      emergencyContactName: "",

      emergencyContactRelationship: "",

      religion: "",
    },

    createdAt: "2026-08-28T06:50:00.000Z",

    updatedAt: "2026-08-28T08:15:00.000Z",
  },

  {
    id: "patient-003",

    status: "submitted",

    progress: 100,

    data: {
      firstName: "John",
      middleName: "William",
      lastName: "Smith",

      dateOfBirth: "1990-03-15",

      gender: "male",

      phoneNumber: "0869876543",

      email: "john@example.com",

      address: "Chiang Mai, Thailand",

      preferredLanguage: "en",

      nationality: "American",

      emergencyContactName: "Sarah Smith",

      emergencyContactRelationship: "Spouse",

      religion: "Christianity",
    },

    createdAt: "2026-08-28T05:20:00.000Z",

    updatedAt: "2026-08-28T08:00:00.000Z",
  },
];

export function getMockPatientById(id: string) {
  return mockPatients.find((patient) => patient.id === id);
}
