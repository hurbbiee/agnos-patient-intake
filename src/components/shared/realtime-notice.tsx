interface RealtimeNoticeProps {
  isAvailable: boolean;
}

export default function RealtimeNotice({
  isAvailable,
}: RealtimeNoticeProps) {
  if (isAvailable) {
    return null;
  }

  return (
    <div
      role="alert"
      className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-800"
    >
      <span className="font-medium">Realtime unavailable:</span>{" "}
      ยังไม่ได้ตั้งค่า Supabase environment variables หน้านี้ยังดูข้อมูลได้
      แต่การเปลี่ยนแปลงจะไม่ส่งข้ามระหว่าง Patient และ Staff
    </div>
  );
}
