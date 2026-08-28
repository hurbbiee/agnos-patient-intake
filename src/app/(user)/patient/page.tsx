"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { PatientService } from "@/services/patient.service";

export default function PatientPage() {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const createSession = async () => {
      try {
        const session = await PatientService.createSession();

        router.replace(`/patient/${session.id}`);
      } catch (error) {
        console.error(error);

        setError("ไม่สามารถเตรียมแบบฟอร์มได้ กรุณาลองใหม่อีกครั้ง");
      }
    };

    void createSession();
  }, [router]);

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="text-center">
          <p className="text-sm text-red-500">{error}</p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
          >
            ลองใหม่
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <p className="text-sm text-slate-500">กำลังเตรียมแบบฟอร์ม...</p>
    </div>
  );
}
