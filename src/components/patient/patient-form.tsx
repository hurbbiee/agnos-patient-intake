"use client";

import { FormEvent, useState } from "react";

import { createEmptyPatientFormData } from "@/lib/patient-form";
import type { PatientFormData, PatientFormErrors } from "@/types/patient";
import Field from "../shared/field";

interface PatientFormProps {
  initialData?: PatientFormData | null;

  onReview: (data: PatientFormData) => void;

  onFieldChange?: (field: keyof PatientFormData, value: string) => void;
}

export default function PatientForm({
  initialData,
  onReview,
  onFieldChange,
}: PatientFormProps) {
  const [form, setForm] = useState<PatientFormData>(() =>
    initialData ?? createEmptyPatientFormData(),
  );
  const [errors, setErrors] = useState<PatientFormErrors>({});

  const handleChange = (field: keyof PatientFormData, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
    onFieldChange?.(field, value);

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const validateForm = () => {
    const newErrors: PatientFormErrors = {};

    if (!form.firstName.trim()) {
      newErrors.firstName = "กรุณากรอกชื่อ";
    }

    if (!form.lastName.trim()) {
      newErrors.lastName = "กรุณากรอกนามสกุล";
    }

    if (!form.dateOfBirth) {
      newErrors.dateOfBirth = "กรุณาเลือกวันเกิด";
    }

    if (!form.gender) {
      newErrors.gender = "กรุณาเลือกเพศ";
    }

    if (!form.phoneNumber.trim()) {
      newErrors.phoneNumber = "กรุณากรอกเบอร์โทรศัพท์";
    }

    if (!form.email.trim()) {
      newErrors.email = "กรุณากรอกอีเมล";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    }

    if (!form.address.trim()) {
      newErrors.address = "กรุณากรอกที่อยู่";
    }

    if (!form.preferredLanguage) {
      newErrors.preferredLanguage = "กรุณาเลือกภาษา";
    }

    if (!form.nationality.trim()) {
      newErrors.nationality = "กรุณากรอกสัญชาติ";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    onReview(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900">
            ข้อมูลส่วนตัว
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            กรุณากรอกข้อมูลพื้นฐานของคุณ
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Field label="ชื่อ" required error={errors.firstName}>
            <input
              type="text"
              value={form.firstName}
              onChange={(event) =>
                handleChange("firstName", event.target.value)
              }
              placeholder="กรอกชื่อ"
              className={getInputClass(!!errors.firstName)}
            />
          </Field>

          <Field label="ชื่อกลาง" optional>
            <input
              type="text"
              value={form.middleName}
              onChange={(event) =>
                handleChange("middleName", event.target.value)
              }
              placeholder="กรอกชื่อกลาง"
              className={getInputClass(false)}
            />
          </Field>

          <Field label="นามสกุล" required error={errors.lastName}>
            <input
              type="text"
              value={form.lastName}
              onChange={(event) => handleChange("lastName", event.target.value)}
              placeholder="กรอกนามสกุล"
              className={getInputClass(!!errors.lastName)}
            />
          </Field>

          <Field label="วันเกิด" required error={errors.dateOfBirth}>
            <input
              type="date"
              value={form.dateOfBirth}
              onChange={(event) =>
                handleChange("dateOfBirth", event.target.value)
              }
              className={getInputClass(!!errors.dateOfBirth)}
            />
          </Field>

          <Field label="เพศ" required error={errors.gender}>
            <select
              value={form.gender}
              onChange={(event) => handleChange("gender", event.target.value)}
              className={getInputClass(!!errors.gender)}
            >
              <option value="">เลือกเพศ</option>

              <option value="male">ชาย</option>

              <option value="female">หญิง</option>

              <option value="other">อื่น ๆ</option>
            </select>
          </Field>

          <Field label="สัญชาติ" required error={errors.nationality}>
            <input
              type="text"
              value={form.nationality}
              onChange={(event) =>
                handleChange("nationality", event.target.value)
              }
              placeholder="เช่น ไทย"
              className={getInputClass(!!errors.nationality)}
            />
          </Field>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900">ข้อมูลติดต่อ</h2>

          <p className="mt-1 text-sm text-slate-500">
            ช่องทางสำหรับให้เจ้าหน้าที่ติดต่อคุณ
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field label="เบอร์โทรศัพท์" required error={errors.phoneNumber}>
            <input
              type="tel"
              value={form.phoneNumber}
              onChange={(event) =>
                handleChange("phoneNumber", event.target.value)
              }
              placeholder="08X-XXX-XXXX"
              className={getInputClass(!!errors.phoneNumber)}
            />
          </Field>

          <Field label="อีเมล" required error={errors.email}>
            <input
              type="email"
              value={form.email}
              onChange={(event) => handleChange("email", event.target.value)}
              placeholder="name@example.com"
              className={getInputClass(!!errors.email)}
            />
          </Field>

          <div className="md:col-span-2">
            <Field label="ที่อยู่" required error={errors.address}>
              <textarea
                rows={4}
                value={form.address}
                onChange={(event) =>
                  handleChange("address", event.target.value)
                }
                placeholder="กรอกที่อยู่ปัจจุบัน"
                className={getInputClass(!!errors.address)}
              />
            </Field>
          </div>

          <Field
            label="ภาษาที่ต้องการใช้"
            required
            error={errors.preferredLanguage}
          >
            <select
              value={form.preferredLanguage}
              onChange={(event) =>
                handleChange("preferredLanguage", event.target.value)
              }
              className={getInputClass(!!errors.preferredLanguage)}
            >
              <option value="th">ภาษาไทย</option>

              <option value="en">English</option>
            </select>
          </Field>

          <Field label="ศาสนา" optional>
            <input
              type="text"
              value={form.religion}
              onChange={(event) => handleChange("religion", event.target.value)}
              placeholder="ระบุศาสนา"
              className={getInputClass(false)}
            />
          </Field>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900">
            ผู้ติดต่อฉุกเฉิน
          </h2>

          <p className="mt-1 text-sm text-slate-500">ข้อมูลส่วนนี้ไม่บังคับ</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field label="ชื่อผู้ติดต่อ">
            <input
              type="text"
              value={form.emergencyContactName}
              onChange={(event) =>
                handleChange("emergencyContactName", event.target.value)
              }
              placeholder="ชื่อ - นามสกุล"
              className={getInputClass(false)}
            />
          </Field>

          <Field label="ความสัมพันธ์">
            <input
              type="text"
              value={form.emergencyContactRelationship}
              onChange={(event) =>
                handleChange("emergencyContactRelationship", event.target.value)
              }
              placeholder="เช่น บิดา มารดา คู่สมรส"
              className={getInputClass(false)}
            />
          </Field>
        </div>
      </section>

      <div className="flex justify-end border-t border-slate-200 pt-5">
        <button
          type="submit"
          className="w-full rounded-xl bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800 sm:w-auto"
        >
          ตรวจสอบข้อมูล
        </button>
      </div>
    </form>
  );
}

function getInputClass(hasError: boolean) {
  const base =
    "w-full rounded-xl border bg-white px-3 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400";

  if (hasError) {
    return `${base} border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100`;
  }

  return `${base} border-slate-300 focus:border-slate-500 focus:ring-2 focus:ring-slate-200`;
}
