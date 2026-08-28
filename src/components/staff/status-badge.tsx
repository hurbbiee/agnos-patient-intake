import type { PatientStatus } from "@/types/patient";

interface StatusBadgeProps {
  status: PatientStatus;
}

const statusConfig = {
  active: {
    label: "In Progress",

    dotClassName: "bg-emerald-500",

    badgeClassName: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  },

  inactive: {
    label: "Inactive",

    dotClassName: "bg-slate-400",

    badgeClassName: "bg-slate-100 text-slate-600 ring-slate-500/20",
  },

  submitted: {
    label: "Submitted",

    dotClassName: "bg-blue-500",

    badgeClassName: "bg-blue-50 text-blue-700 ring-blue-600/20",
  },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`
        inline-flex
        items-center
        gap-1.5
        rounded-full
        px-2.5
        py-1
        text-xs
        font-medium
        ring-1
        ring-inset
        ${config.badgeClassName}
      `}
    >
      <span
        className={`
          size-1.5
          rounded-full
          ${config.dotClassName}
        `}
      />

      {config.label}
    </span>
  );
}
