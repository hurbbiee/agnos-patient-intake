import Link from "next/link";

import ProgressBar from "@/components/staff/progress-bar";
import StatusBadge from "@/components/staff/status-badge";

import type { PatientSession } from "@/types/patient";

interface PatientSessionCardProps {
  patient: PatientSession;
}

export default function PatientSessionCard({
  patient,
}: PatientSessionCardProps) {
  const fullName = [
    patient.data.firstName,
    patient.data.middleName,
    patient.data.lastName,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Link
      href={`/staff/patient/${patient.id}`}
      className="
        block
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-5
        transition
        hover:border-slate-300
        hover:shadow-sm
      "
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_220px] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-semibold text-slate-900">
              {fullName || "Unnamed Patient"}
            </h2>

            <StatusBadge status={patient.status} />
          </div>

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
            <span>{patient.data.email || "-"}</span>

            <span>{patient.data.phoneNumber || "-"}</span>
          </div>

          <p className="mt-3 text-xs text-slate-400">
            Updated {formatUpdatedAt(patient.updatedAt)}
          </p>
        </div>

        <ProgressBar progress={patient.progress} />
      </div>
    </Link>
  );
}

function formatUpdatedAt(value: string) {
  const date = new Date(value);

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}
