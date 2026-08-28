import type { PatientSession } from "@/types/patient";

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export const PatientService = {
  createSession: async (): Promise<PatientSession> => {
    const response = await fetch("/api/patient-sessions", {
      method: "POST",
    });

    if (!response.ok) {
      throw new Error("ไม่สามารถสร้าง patient session ได้");
    }

    const result: ApiResponse<PatientSession> = await response.json();

    return result.data;
  },
};
