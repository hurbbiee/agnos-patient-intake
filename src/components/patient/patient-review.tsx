import type { PatientFormData } from "@/types/patient";

interface PatientReviewProps {
  data: PatientFormData;
  onBack: () => void;
  onSubmit: () => void;
}

export default function PatientReview({
  data,
  onBack,
  onSubmit,
}: PatientReviewProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900">
            ข้อมูลส่วนตัว
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            กรุณาตรวจสอบข้อมูลก่อนยืนยัน
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
          <ReviewField label="ชื่อ" value={data.firstName} />

          <ReviewField label="ชื่อกลาง" value={data.middleName} />

          <ReviewField label="นามสกุล" value={data.lastName} />

          <ReviewField label="วันเกิด" value={data.dateOfBirth} />

          <ReviewField label="เพศ" value={getGenderLabel(data.gender)} />

          <ReviewField label="สัญชาติ" value={data.nationality} />
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="mb-6 text-lg font-semibold text-slate-900">
          ข้อมูลติดต่อ
        </h2>

        <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
          <ReviewField label="เบอร์โทรศัพท์" value={data.phoneNumber} />

          <ReviewField label="อีเมล" value={data.email} />

          <div className="md:col-span-2">
            <ReviewField label="ที่อยู่" value={data.address} />
          </div>

          <ReviewField
            label="ภาษาที่ต้องการใช้"
            value={getLanguageLabel(data.preferredLanguage)}
          />

          <ReviewField label="ศาสนา" value={data.religion} />
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="mb-6 text-lg font-semibold text-slate-900">
          ผู้ติดต่อฉุกเฉิน
        </h2>

        <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
          <ReviewField
            label="ชื่อผู้ติดต่อ"
            value={data.emergencyContactName}
          />

          <ReviewField
            label="ความสัมพันธ์"
            value={data.emergencyContactRelationship}
          />
        </div>
      </section>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          กลับไปแก้ไข
        </button>

        <button
          type="button"
          onClick={onSubmit}
          className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          ยืนยันและส่งข้อมูล
        </button>
      </div>
    </div>
  );
}

function ReviewField({ label, value }: { label: string; value?: string }) {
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

function getGenderLabel(value: string) {
  switch (value) {
    case "male":
      return "ชาย";

    case "female":
      return "หญิง";

    case "other":
      return "อื่น ๆ";

    default:
      return "-";
  }
}

function getLanguageLabel(value: string) {
  switch (value) {
    case "th":
      return "ภาษาไทย";

    case "en":
      return "English";

    default:
      return "-";
  }
}
