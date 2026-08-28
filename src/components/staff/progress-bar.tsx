interface ProgressBarProps {
  progress: number;
}

export default function ProgressBar({ progress }: ProgressBarProps) {
  const value = Math.min(100, Math.max(0, progress));

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm text-slate-500">Progress</span>

        <span className="text-sm font-medium text-slate-700">{value}%</span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-slate-900 transition-all duration-300"
          style={{
            width: `${value}%`,
          }}
        />
      </div>
    </div>
  );
}
