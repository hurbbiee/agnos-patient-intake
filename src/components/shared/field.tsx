import type { ReactNode } from "react";

interface PatientFieldProps {
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}

export default function Field({
  label,
  required = false,
  optional = false,
  error,
  children,
}: PatientFieldProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">
        {label}

        {required && <span className="ml-1 text-red-500">*</span>}

        {optional && (
          <span className="ml-1 text-xs font-normal text-slate-400">
            (ไม่บังคับ)
          </span>
        )}
      </label>

      {children}

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
