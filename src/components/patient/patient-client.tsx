"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";

import { useFieldDebounce } from "@/hooks/use-field-debounce";
import PatientForm from "@/components/patient/patient-form";
import PatientReview from "@/components/patient/patient-review";
import PatientSuccess from "@/components/patient/patient-success";
import RealtimeNotice from "@/components/shared/realtime-notice";
import { createEmptyPatientFormData } from "@/lib/patient-form";
import { calculatePatientProgress } from "@/lib/patient-progress";
import type { PatientFormData } from "@/types/patient";
import PatientProgress from "./patient-form-progress";
import { usePatientRealtime } from "@/hooks/use-patient-realtime";

type PatientStep = "form" | "review" | "success";

interface PatientClientProps {
  sessionId: string;
  initialData: PatientFormData | null;
}

export default function PatientClient({
  sessionId,
  initialData,
}: PatientClientProps) {
  const startingData = initialData ?? createEmptyPatientFormData();
  const [step, setStep] = useState<PatientStep>("form");
  const [draftData, setDraftData] = useState(startingData);
  const [patientData, setPatientData] = useState<PatientFormData | null>(null);
  const latestDataRef = useRef(startingData);
  const {
    isRealtimeAvailable,
    markActivity,
    restartActivity,
    sendFieldUpdate,
    sendSubmitted,
  } = usePatientRealtime(sessionId);
  const handleReview = (data: PatientFormData) => {
    latestDataRef.current = data;
    setDraftData(data);
    setPatientData(data);
    setStep("review");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleBack = () => {
    setStep("form");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSubmit = () => {
    if (!patientData) {
      return;
    }

    sendSubmitted();
    setStep("success");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleReset = () => {
    const emptyData = createEmptyPatientFormData();

    latestDataRef.current = emptyData;
    setDraftData(emptyData);
    setPatientData(null);
    setStep("form");
    restartActivity();
  };

  const getCurrentStep = () => {
    switch (step) {
      case "form":
        return 1;

      case "review":
        return 2;

      case "success":
        return 3;
    }
  };

  const handleRealtimeFieldChange = useCallback(
    (
      field: keyof PatientFormData,
      update: { value: string; progress: number },
    ) => {
      void sendFieldUpdate({ field, ...update });
    },
    [sendFieldUpdate],
  );

  const sendDebouncedFieldChange = useFieldDebounce<
    keyof PatientFormData,
    { value: string; progress: number }
  >(
    handleRealtimeFieldChange,
    300,
  );

  const handleFieldChange = (
    field: keyof PatientFormData,
    value: string,
  ) => {
    const data = {
      ...latestDataRef.current,
      [field]: value,
    };

    latestDataRef.current = data;
    markActivity();
    sendDebouncedFieldChange(field, {
      value,
      progress: calculatePatientProgress(data),
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link href="/" className="transition hover:opacity-70">
            <p className="text-lg font-semibold text-slate-900">AGNOS</p>
            <p className="text-xs text-slate-500">Patient Intake</p>
          </Link>

          <div className="text-right">
            <p className="text-xs text-slate-400">Session ID</p>
            <p className="text-sm font-medium text-slate-700">{sessionId}</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="text-sm font-medium text-slate-500 transition hover:text-slate-900"
          >
            ← Back to Demo Portal
          </Link>
          <Link
            href={`/staff/patient/${encodeURIComponent(sessionId)}`}
            className="text-sm font-medium text-blue-600 transition hover:text-blue-700"
          >
            Open matching Staff View →
          </Link>
        </div>

        {!isRealtimeAvailable && (
          <div className="mb-6">
            <RealtimeNotice isAvailable={isRealtimeAvailable} />
          </div>
        )}

        {step !== "success" && (
          <div className="mb-8">
            <h1 className="mt-2 text-2xl font-semibold text-slate-900 sm:text-3xl">
              {step === "form" ? "กรอกข้อมูลส่วนตัว" : "ตรวจสอบข้อมูล"}
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              {step === "form"
                ? "กรุณากรอกข้อมูลให้ครบถ้วน"
                : "กรุณาตรวจสอบข้อมูลก่อนยืนยัน"}
            </p>
          </div>
        )}

        <div className="mb-8">
          <PatientProgress currentStep={getCurrentStep()} />
        </div>

        {step === "form" && (
          <PatientForm
            initialData={draftData}
            onReview={handleReview}
            onFieldChange={handleFieldChange}
          />
        )}

        {step === "review" && patientData && (
          <PatientReview
            data={patientData}
            onBack={handleBack}
            onSubmit={handleSubmit}
          />
        )}

        {step === "success" && <PatientSuccess onReset={handleReset} />}
      </main>
    </div>
  );
}
