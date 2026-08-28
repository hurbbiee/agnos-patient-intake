"use client";

import Link from "next/link";
import { useState } from "react";

const DEFAULT_SESSION_ID = "patient-001";

export default function SessionLauncher() {
  const [sessionId, setSessionId] = useState(DEFAULT_SESSION_ID);
  const normalizedSessionId = sessionId.trim();
  const sessionPath = encodeURIComponent(normalizedSessionId);
  const canOpenSession = /^[a-zA-Z0-9_-]+$/.test(normalizedSessionId);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div>
        <p className="text-sm font-medium text-blue-600">Open same session</p>
        <h2 className="mt-1 text-xl font-semibold text-slate-900">
          ใช้ Session ID เดียวกันทั้งสองมุมมอง
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          ลองใช้ <code className="font-medium text-slate-700">patient-001</code>{" "}
          สำหรับ demo หรือกรอก ID อื่นเพื่อเปิด Patient และ Staff ใน channel เดียวกัน
        </p>
      </div>

      <label className="mt-5 block text-sm font-medium text-slate-700">
        Session ID
        <input
          type="text"
          value={sessionId}
          onChange={(event) => setSessionId(event.target.value)}
          placeholder={DEFAULT_SESSION_ID}
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
        />
      </label>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {canOpenSession ? (
          <>
            <Link
              href={`/patient/${sessionPath}`}
              className="rounded-xl bg-slate-900 px-4 py-3 text-center text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Open Patient Form
            </Link>
            <Link
              href={`/staff/patient/${sessionPath}`}
              className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Open Staff Detail
            </Link>
          </>
        ) : (
          <p className="sm:col-span-2 text-sm text-red-600">
            Session ID ต้องมีเฉพาะตัวอักษร ตัวเลข เครื่องหมายขีดกลาง
            หรือขีดล่าง
          </p>
        )}
      </div>
    </section>
  );
}
