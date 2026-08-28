interface PatientProgressProps {
  currentStep: number;
}

const steps = [
  {
    id: 1,
    label: "กรอกข้อมูล",
  },
  {
    id: 2,
    label: "ตรวจสอบ",
  },
  {
    id: 3,
    label: "เสร็จสิ้น",
  },
];

export default function PatientProgress({ currentStep }: PatientProgressProps) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {steps.map((step) => {
        const active = step.id <= currentStep;

        return (
          <div key={step.id} className="flex flex-col items-center gap-2">
            <div
              className={[
                "flex size-9 items-center justify-center rounded-full border text-sm font-medium transition",
                active
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-300 bg-white text-slate-400",
              ].join(" ")}
            >
              {step.id}
            </div>

            <span
              className={[
                "text-xs",
                active ? "font-medium text-slate-900" : "text-slate-400",
              ].join(" ")}
            >
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
