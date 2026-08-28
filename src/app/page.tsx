import Link from "next/link";

import SessionLauncher from "@/components/shared/session-launcher";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
          <p className="text-lg font-semibold text-slate-900">AGNOS</p>
          <p className="text-xs text-slate-500">Patient Intake Demo</p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-16">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-600">Choose your view</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            เลือกมุมมองที่ต้องการเปิด
          </h1>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            Patient ใช้กรอกข้อมูล ส่วน Staff ใช้ติดตามข้อมูลแบบ realtime
            ทั้งสองหน้าต้องใช้ Session ID เดียวกัน
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm font-medium text-blue-600">Patient View</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900">
              กรอกข้อมูลผู้ป่วย
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              เริ่ม session ใหม่ด้วยฟอร์มว่าง หรือใช้ session ตัวอย่างด้านล่าง
              เพื่อดูข้อมูลที่มีอยู่แล้ว
            </p>
            <Link
              href="/patient"
              className="mt-5 inline-flex rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Start New Patient Form
            </Link>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm font-medium text-emerald-600">Staff View</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900">
              ติดตาม Patient Sessions
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              เปิด dashboard เพื่อดู session ตัวอย่าง หรือเปิด Staff Detail
              ด้วย Session ID ที่ตรงกับหน้า Patient
            </p>
            <Link
              href="/staff"
              className="mt-5 inline-flex rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Open Staff Dashboard
            </Link>
          </section>
        </div>

        <div className="mt-6">
          <SessionLauncher />
        </div>

        <section className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5 text-sm leading-6 text-blue-900">
          <p className="font-medium">Quick realtime test</p>
          <p className="mt-1 text-blue-800">
            เปิด Patient Form และ Staff Detail ด้วย ID เดียวกันคนละแท็บ เช่น{" "}
            <code className="font-medium">patient-001</code> แล้วลองแก้ชื่อในหน้า
            Patient
          </p>
        </section>
      </main>
    </div>
  );
}
