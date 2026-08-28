"use client";

import { useEffect, useState } from "react";

import { RealtimeService } from "@/services/realtime.service";

import type { PatientSession } from "@/types/patient";
import {
  isPatientFieldUpdatePayload,
  isPatientStatusUpdatePayload,
  isPatientSubmittedPayload,
  RealtimeEvent,
} from "@/types/realtime";

interface UseStaffPatientRealtimeProps {
  initialPatient: PatientSession;
}

export function useStaffPatientRealtime({
  initialPatient,
}: UseStaffPatientRealtimeProps) {
  const [patient, setPatient] = useState(initialPatient);
  const sessionId = initialPatient.id;

  useEffect(() => {
    const channel = RealtimeService.createPatientChannel(sessionId);

    if (!channel) {
      return;
    }

    channel
      .on(
        "broadcast",
        {
          event: RealtimeEvent.fieldUpdate,
        },
        ({ payload }) => {
          if (
            !isPatientFieldUpdatePayload(payload) ||
            payload.sessionId !== sessionId
          ) {
            return;
          }

          setPatient((current) => ({
            ...current,
            data: {
              ...current.data,
              [payload.field]: payload.value,
            },
            progress:
              current.status === "submitted" ? 100 : payload.progress,
            updatedAt: new Date().toISOString(),
          }));
        },
      )
      .on(
        "broadcast",
        { event: RealtimeEvent.statusUpdate },
        ({ payload }) => {
          if (
            !isPatientStatusUpdatePayload(payload) ||
            payload.sessionId !== sessionId
          ) {
            return;
          }

          setPatient((current) => ({
            ...current,
            status: payload.status,
            updatedAt: new Date().toISOString(),
          }));
        },
      )
      .on(
        "broadcast",
        { event: RealtimeEvent.patientSubmitted },
        ({ payload }) => {
          if (
            !isPatientSubmittedPayload(payload) ||
            payload.sessionId !== sessionId
          ) {
            return;
          }

          setPatient((current) => ({
            ...current,
            status: payload.status,
            progress: payload.progress,
            updatedAt: new Date().toISOString(),
          }));
        },
      )
      .subscribe();

    return () => {
      void RealtimeService.removeChannel(channel);
    };
  }, [sessionId]);

  return {
    isRealtimeAvailable: RealtimeService.isConfigured(),
    patient,
  };
}
