"use client";

import { useCallback, useEffect, useRef } from "react";

import type { RealtimeChannel } from "@supabase/supabase-js";

import { RealtimeService } from "@/services/realtime.service";

import type {
  PatientField,
  PatientFieldUpdatePayload,
} from "@/types/realtime";

const INACTIVITY_TIMEOUT_MS = 30_000;

export function usePatientRealtime(sessionId: string) {
  const channelRef = useRef<RealtimeChannel | null>(null);
  const inactivityTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isSubscribedRef = useRef(false);
  const pendingFieldUpdatesRef = useRef(
    new Map<PatientField, Omit<PatientFieldUpdatePayload, "sessionId">>(),
  );
  const statusRef = useRef<"active" | "inactive" | "submitted">("active");

  const clearInactivityTimer = useCallback(() => {
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
      inactivityTimerRef.current = null;
    }
  }, []);

  const sendStatus = useCallback(
    (status: "active" | "inactive") => {
      const channel = channelRef.current;

      if (!channel || !isSubscribedRef.current) {
        return;
      }

      statusRef.current = status;
      void RealtimeService.sendStatusUpdate(channel, { sessionId, status });
    },
    [sessionId],
  );

  const scheduleInactiveStatus = useCallback(() => {
    clearInactivityTimer();

    inactivityTimerRef.current = setTimeout(() => {
      sendStatus("inactive");
    }, INACTIVITY_TIMEOUT_MS);
  }, [clearInactivityTimer, sendStatus]);

  useEffect(() => {
    const channel = RealtimeService.createPatientChannel(sessionId);

    if (!channel) {
      return;
    }

    channel.subscribe((status) => {
      if (status === "SUBSCRIBED") {
        isSubscribedRef.current = true;
        sendStatus("active");
        scheduleInactiveStatus();

        pendingFieldUpdatesRef.current.forEach((payload) => {
          void RealtimeService.sendFieldUpdate(channel, {
            sessionId,
            ...payload,
          });
        });
        pendingFieldUpdatesRef.current.clear();
      } else {
        isSubscribedRef.current = false;
      }
    });

    channelRef.current = channel;

    return () => {
      clearInactivityTimer();
      isSubscribedRef.current = false;
      channelRef.current = null;

      void RealtimeService.removeChannel(channel);
    };
  }, [clearInactivityTimer, scheduleInactiveStatus, sendStatus, sessionId]);

  const sendFieldUpdate = useCallback(
    async ({ field, value, progress }: Omit<PatientFieldUpdatePayload, "sessionId">) => {
      const channel = channelRef.current;

      if (!channel || !isSubscribedRef.current) {
        pendingFieldUpdatesRef.current.set(field, {
          field,
          value,
          progress,
        });
        return;
      }

      await RealtimeService.sendFieldUpdate(channel, {
        sessionId,
        field,
        value,
        progress,
      });
    },
    [sessionId],
  );

  const markActivity = useCallback(() => {
    if (statusRef.current === "inactive") {
      sendStatus("active");
    }

    if (statusRef.current !== "submitted") {
      scheduleInactiveStatus();
    }
  }, [scheduleInactiveStatus, sendStatus]);

  const sendSubmitted = useCallback(() => {
    const channel = channelRef.current;

    if (!channel) {
      return;
    }

    clearInactivityTimer();
    statusRef.current = "submitted";
    void RealtimeService.sendSubmitted(channel, {
      sessionId,
      status: "submitted",
      progress: 100,
    });
  }, [clearInactivityTimer, sessionId]);

  const restartActivity = useCallback(() => {
    statusRef.current = "active";
    sendStatus("active");
    scheduleInactiveStatus();
  }, [scheduleInactiveStatus, sendStatus]);

  return {
    isRealtimeAvailable: RealtimeService.isConfigured(),
    markActivity,
    restartActivity,
    sendFieldUpdate,
    sendSubmitted,
  };
}
