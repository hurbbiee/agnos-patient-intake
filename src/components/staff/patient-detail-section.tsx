import type { ReactNode } from "react";

interface PatientDetailSectionProps {
  title: string;

  children: ReactNode;
}

export default function PatientDetailSection({
  title,
  children,
}: PatientDetailSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>

      <div className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2">{children}</div>
    </section>
  );
}

interface DetailFieldProps {
  label: string;

  value?: string;
}

export function DetailField({ label, value }: DetailFieldProps) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-1 wrap-break-word text-sm text-slate-900">
        {value?.trim() || "-"}
      </p>
    </div>
  );
}
