import { NextResponse } from "next/server";

import { createEmptyPatientFormData } from "@/lib/patient-form";
import type { PatientSession } from "@/types/patient";

export async function POST() {
  const sessionId = crypto.randomUUID();

  const now = new Date().toISOString();

  const session: PatientSession = {
    id: sessionId,
    status: "active",
    progress: 0,
    createdAt: now,
    updatedAt: now,
    data: createEmptyPatientFormData(),
  };

  return NextResponse.json(
    {
      success: true,
      data: session,
    },
    {
      status: 201,
    },
  );
}
