import PatientSessionCard from "@/components/staff/patient-session-card";
import StaffHeader from "@/components/staff/staff-header";
import SummaryCard from "@/components/staff/summary-card";
import Link from "next/link";

import { mockPatients } from "@/data/mock-patients";

export default function StaffPage() {
  const activeCount = mockPatients.filter(
    (patient) => patient.status === "active",
  ).length;

  const inactiveCount = mockPatients.filter(
    (patient) => patient.status === "inactive",
  ).length;

  const submittedCount = mockPatients.filter(
    (patient) => patient.status === "submitted",
  ).length;

  return (
    <div className="min-h-screen bg-slate-50">
      <StaffHeader />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-600">Staff View</p>

            <h1 className="mt-1 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Patient Sessions
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Monitor patient form activity, completion progress and submission
              status.
            </p>
          </div>

          <p className="text-sm text-slate-500">
            {mockPatients.length} patients
          </p>
        </div>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard
            label="Total"
            value={mockPatients.length}
            description="All sessions"
          />

          <SummaryCard
            label="In Progress"
            value={activeCount}
            description="Currently filling"
          />

          <SummaryCard
            label="Inactive"
            value={inactiveCount}
            description="No recent activity"
          />

          <SummaryCard
            label="Submitted"
            value={submittedCount}
            description="Completed forms"
          />
        </section>

        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Patients</h2>

            <span className="text-xs text-slate-400">Latest activity</span>
          </div>

          {mockPatients.length === 0 ? (
            <EmptyPatients />
          ) : (
            <div className="space-y-3">
              {mockPatients.map((patient) => (
                <PatientSessionCard key={patient.id} patient={patient} />
              ))}
            </div>
          )}
        </section>

        <section className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-5 text-sm leading-6 text-blue-900">
          <p className="font-medium">How to open the Patient view</p>
          <p className="mt-1 text-blue-800">
            กด patient card เพื่อดู Session ID แล้วเปิด Patient Form ด้วย ID
            เดียวกัน หรือกลับไปเลือกทั้งสองมุมมองจาก Demo Portal
          </p>
          <Link
            href="/"
            className="mt-3 inline-flex font-medium text-blue-700 underline underline-offset-4"
          >
            Open Demo Portal
          </Link>
        </section>
      </main>
    </div>
  );
}

function EmptyPatients() {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <p className="font-medium text-slate-700">No patient sessions</p>

      <p className="mt-1 text-sm text-slate-500">
        Patient sessions will appear here when they become available.
      </p>
    </div>
  );
}
