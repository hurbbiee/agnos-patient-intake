import type { RealtimeChannel } from "@supabase/supabase-js";

import { supabase } from "@/lib/supabase";

import {
  RealtimeEvent,
  type PatientFieldUpdatePayload,
  type PatientStatusUpdatePayload,
  type PatientSubmittedPayload,
} from "@/types/realtime";

function sendBroadcast<TPayload>(
  channel: RealtimeChannel,
  event: string,
  payload: TPayload,
) {
  return channel.send({
    type: "broadcast",
    event,
    payload,
  });
}

export const RealtimeService = {
  createPatientChannel(sessionId: string): RealtimeChannel {
    return supabase.channel(`patient:${sessionId}`);
  },

  async sendFieldUpdate(
    channel: RealtimeChannel,
    payload: PatientFieldUpdatePayload,
  ) {
    return sendBroadcast(channel, RealtimeEvent.fieldUpdate, payload);
  },

  sendStatusUpdate(
    channel: RealtimeChannel,
    payload: PatientStatusUpdatePayload,
  ) {
    return sendBroadcast(channel, RealtimeEvent.statusUpdate, payload);
  },

  sendSubmitted(
    channel: RealtimeChannel,
    payload: PatientSubmittedPayload,
  ) {
    return sendBroadcast(channel, RealtimeEvent.patientSubmitted, payload);
  },

  removeChannel(channel: RealtimeChannel) {
    return supabase.removeChannel(channel);
  },
};
