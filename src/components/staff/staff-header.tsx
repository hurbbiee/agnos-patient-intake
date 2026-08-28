import Link from "next/link";

interface StaffHeaderProps {
  title?: string;
}

export default function StaffHeader({
  title = "Staff Dashboard",
}: StaffHeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/staff" className="transition hover:opacity-70">
          <p className="text-lg font-semibold text-slate-900">AGNOS</p>

          <p className="text-xs text-slate-500">{title}</p>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-sm font-medium text-slate-500 transition hover:text-slate-900"
          >
            Demo Portal
          </Link>
          <div className="flex size-9 items-center justify-center rounded-full bg-slate-900 text-sm font-medium text-white">
            S
          </div>
        </div>
      </div>
    </header>
  );
}
