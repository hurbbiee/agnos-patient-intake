import { NextResponse } from "next/server";

import { createEmptyPatientSession } from "@/lib/patient-form";

export async function POST() {
  const sessionId = crypto.randomUUID();

  const session = createEmptyPatientSession(sessionId);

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
