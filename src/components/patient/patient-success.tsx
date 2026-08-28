interface PatientSuccessProps {
  onReset: () => void;
}

export default function PatientSuccess({ onReset }: PatientSuccessProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center sm:px-10">
      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-green-100 text-2xl font-semibold text-green-700">
        ✓
      </div>

      <h2 className="mt-5 text-2xl font-semibold text-slate-900">
        ส่งข้อมูลเรียบร้อยแล้ว
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
        เจ้าหน้าที่ได้รับข้อมูลของคุณเรียบร้อยแล้ว
      </p>

      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
      >
        กลับไปหน้ากรอกข้อมูล
      </button>
    </div>
  );
}
