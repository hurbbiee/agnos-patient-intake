# AGNOS Patient Intake

Front-end assignment สำหรับกรอกข้อมูลผู้ป่วย และให้ Staff ติดตามข้อมูลที่กำลังถูกแก้ไขแบบ realtime ผ่าน Supabase Broadcast

- [ภาษาไทย](#ภาษาไทย)
- [English](#english)

---

## ภาษาไทย

### โปรเจกต์นี้ทำอะไร

โปรเจกต์แบ่งเป็น 2 มุมมองหลัก:

- **Patient:** กรอกข้อมูล ตรวจสอบข้อมูล และกดยืนยัน
- **Staff:** ดูรายการผู้ป่วย เปิดรายละเอียด และเห็นข้อมูลที่ Patient กำลังแก้แบบ realtime โดยไม่ต้อง refresh

Flow หลัก:

```text
Patient Form → Review → Success
       │
       └── Supabase Realtime Broadcast ──→ Staff Patient Detail
```

### สิ่งที่ทำแล้ว

- Patient Form แบ่งข้อมูลเป็น Personal, Contact และ Emergency Contact
- Validation สำหรับ required fields และรูปแบบ email
- Review ข้อมูลก่อน Submit
- Success state หลัง Submit
- เปิด session ที่มี mock data แล้วนำข้อมูลเดิมมาใส่ในฟอร์มให้แก้ต่อได้
- ส่ง field ที่เปลี่ยนผ่าน Supabase Realtime โดย debounce ประมาณ 300ms
- Staff เห็น field ที่เปลี่ยนทันทีโดยไม่ต้อง refresh
- คำนวณ progress จาก required fields 9 ช่อง:
  - First Name
  - Last Name
  - Date of Birth
  - Gender
  - Phone Number
  - Email
  - Address
  - Preferred Language
  - Nationality
- Staff เห็นสถานะของ session แบบ realtime:
  - `In Progress` — Patient เปิดหน้าอยู่หรือกำลังแก้ข้อมูล
  - `Inactive` — ไม่มี activity ประมาณ 30 วินาที
  - `Submitted` — Patient ยืนยันและส่งข้อมูลแล้ว
- Cleanup inactivity timer และ Supabase channel ตอน component unmount
- Staff Detail แสดงข้อมูลทุก field พร้อม Progress, Status และ Last Updated
- ใช้ runtime guards เช็ก realtime payload ก่อนนำไปอัปเดต state

### ใช้อะไร และทำไมถึงใช้

| Technology | ใช้ทำอะไร | ทำไมถึงเลือกใช้ |
| --- | --- | --- |
| Next.js App Router | ทำ routing และแบ่ง Server/Client Components | Dynamic route อย่าง `/patient/[sessionId]` เขียนได้ตรงไปตรงมา และแยกส่วน server กับ interactive UI ได้ชัด |
| React | จัดการ form state, step และ realtime UI updates | เหมาะกับหน้าที่ข้อมูลเปลี่ยนตาม interaction ตลอดเวลา |
| TypeScript | กำหนด type ของ Patient, Status และ realtime payload | ลดความผิดพลาดระหว่าง Patient กับ Staff และช่วยให้ refactor ง่ายขึ้น |
| Tailwind CSS | จัด layout และ style | ทำ UI responsive ได้เร็ว โดยไม่ต้องเพิ่ม component library |
| Supabase Realtime Broadcast | ส่ง field, progress และ status แบบ realtime | งานนี้ยังไม่ต้องเก็บ database จึงใช้ Broadcast ส่งข้อมูลระหว่าง client ได้ตรงกับ scope และไม่ต้องสร้าง table |
| Custom Hooks | แยก debounce, timer และ subscription logic | ทำให้ component เน้น UI และอ่าน flow ได้ง่ายขึ้น |
| Service Layer | รวมการสร้าง channel และการส่ง event | UI ไม่ต้องเรียก Supabase โดยตรง และลด event name ที่เขียนซ้ำ |
| Mock Data | ใช้เป็นข้อมูลเริ่มต้นของ Staff และ session ตัวอย่าง | ทำให้ demo flow ได้โดยยังไม่เพิ่ม database persistence |

โปรเจกต์นี้ไม่ได้ใช้ shadcn, icon library, database หรือ authentication เพราะยังไม่จำเป็นสำหรับ scope ของ assignment

### Realtime ทำงานยังไง

Patient และ Staff ที่ใช้ `sessionId` เดียวกันจะเข้า channel เดียวกัน:

```text
patient:<sessionId>
```

ตัวอย่าง:

```text
patient:patient-001
```

Events ที่ใช้:

```text
patient:field-update
patient:status-update
patient:submitted
```

เมื่อ Patient แก้ field ระบบจะคำนวณ progress จาก form ล่าสุด แล้วส่ง `field`, `value` และ `progress` ไปพร้อมกัน จากนั้น Staff hook จะตรวจ payload และอัปเดตเฉพาะ patient state ของ session นั้น

### วิธีติดตั้งและใช้งาน

#### 1. Clone โปรเจกต์

```bash
git clone <repository-url>
cd agnos-patient-intake
```

แทน `<repository-url>` ด้วย URL ของ repository นี้

#### 2. เตรียม Node.js

แนะนำให้ใช้ **Node.js 22 ขึ้นไป** แล้วตรวจสอบเวอร์ชันด้วย:

```bash
node --version
npm --version
```

#### 3. ติดตั้ง dependencies

```bash
npm install
```

#### 4. เตรียม Supabase

สร้าง Supabase project แล้วนำ Project URL และ anon/publishable key มาใส่ในไฟล์ `.env.local` ที่ root ของโปรเจกต์:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_KEY=your-anon-or-publishable-key
```

โปรเจกต์นี้ใช้เฉพาะ Realtime Broadcast จึงไม่ต้องสร้าง database table หรือ migration

> ห้าม commit `.env.local` เพราะมีข้อมูลสำหรับเชื่อมต่อ Supabase

#### 5. เปิด Development Server

```bash
npm run dev
```

เปิดเว็บที่ [http://localhost:3001](http://localhost:3001)

หน้าแรกเป็น **Demo Portal** สำหรับเลือก Patient View, Staff View และกรอก Session ID โดยไม่ต้องจำ path เอง

### วิธีทดสอบ realtime

เปิด 2 URL นี้คนละแท็บ:

- Patient: [http://localhost:3001/patient/patient-001](http://localhost:3001/patient/patient-001)
- Staff: [http://localhost:3001/staff/patient/patient-001](http://localhost:3001/staff/patient/patient-001)

จากนั้นลองตามนี้:

1. แก้ First Name ในหน้า Patient
2. หน้า Staff ควรเปลี่ยนชื่อตามโดยไม่ต้อง refresh
3. Progress ควรเปลี่ยนตาม required fields ที่กรอกครบ
4. ขณะใช้งาน Staff จะแสดง `In Progress`
5. หยุดใช้งานประมาณ 30 วินาที Staff จะแสดง `Inactive`
6. กลับมาพิมพ์อีกครั้ง สถานะจะกลับเป็น `In Progress`
7. กด Review และ Submit
8. Staff จะแสดง `Submitted` และ Progress `100%`

ถ้าเปิด `/patient` ระบบจะสร้าง session ID ใหม่และพาไปยังหน้า form ว่าง ส่วน `patient-001`, `patient-002` และ `patient-003` เป็น session ตัวอย่างที่มี mock data

Staff Detail รองรับ Session ID อื่นด้วย ถึงแม้ ID นั้นจะไม่มีใน mock data โดยหน้าจะเริ่มจากข้อมูลว่างและรอรับ realtime event จาก Patient ที่ใช้ ID เดียวกัน

### Deploy บน Vercel

ก่อน deploy ให้เพิ่ม environment variables เหล่านี้ใน Vercel Project Settings:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_KEY=your-anon-or-publishable-key
```

ตั้งค่าให้ environment ที่ใช้งาน เช่น Production และ Preview แล้ว redeploy อีกครั้ง ถ้าไม่ได้ตั้งค่า หน้าเว็บจะยังเปิดดู UI ได้พร้อมข้อความแจ้งเตือน แต่ realtime จะไม่ทำงาน

### Commands ที่ใช้บ่อย

```bash
npm run dev          # เปิด dev server ที่ port 3001
npm run lint         # ตรวจ ESLint
npx tsc --noEmit     # ตรวจ TypeScript
npm run build        # ทดสอบ production build
npm run start        # เปิด production server หลัง build
```

### Structure ที่เลือกใช้

```text
src/
├── app/
│   ├── (user)/
│   │   └── patient/
│   │       ├── page.tsx                  # สร้าง session ใหม่
│   │       └── [sessionId]/page.tsx      # Patient form ตาม session
│   ├── (staff)/
│   │   └── staff/
│   │       ├── page.tsx                  # Staff dashboard
│   │       └── patient/[sessionId]/
│   │           └── page.tsx              # Staff patient detail
│   ├── api/patient-sessions/route.ts     # สร้าง session ID
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                          # Demo Portal และตัวเลือก session
├── components/
│   ├── patient/                          # Form, Review, Success, Step UI
│   ├── staff/                            # Dashboard cards, Status, Progress, Detail
│   └── shared/                           # Component ที่ใช้ร่วมกัน
├── data/
│   └── mock-patients.ts                  # ข้อมูลตัวอย่าง
├── hooks/
│   ├── use-field-debounce.ts             # ลดจำนวน event ตอนพิมพ์
│   ├── use-patient-realtime.ts           # ส่ง field/status/submitted
│   └── use-staff-patient-realtime.ts     # Subscribe และอัปเดต Staff state
├── lib/
│   ├── patient-form.ts                   # ค่าเริ่มต้นของ form
│   ├── patient-progress.ts               # สูตรคำนวณ progress
│   └── supabase.ts                       # Supabase client ตัวเดียวของโปรเจกต์
├── services/
│   ├── patient.service.ts                # เรียก API สร้าง session
│   └── realtime.service.ts               # สร้าง channel และส่ง event
└── types/
    ├── patient.ts                        # Patient และ status types
    └── realtime.ts                       # Event payloads, constants และ guards
```

เลือก structure แบบนี้เพื่อแยกหน้าที่ให้ชัด:

- `components` ดูแลการแสดงผล
- `hooks` ดูแล state, lifecycle และ realtime behavior
- `services` ติดต่อ API หรือ Supabase
- `lib` เก็บ utility และ shared client
- `types` เป็น contract กลางระหว่าง Patient และ Staff
- `data` เก็บ mock data แยกจาก UI

### ข้อจำกัดตอนนี้

- ยังไม่มี database persistence ดังนั้น realtime data จะหายเมื่อ refresh
- Staff ที่เปิดหน้าหลัง event ถูกส่งไปแล้วจะไม่ได้ event ย้อนหลัง
- Staff Dashboard ยังใช้ mock data ส่วน realtime subscription อยู่ที่หน้า Patient Detail
- ยังไม่มี authentication และ authorization
- Session ที่สร้างใหม่จาก `/patient` จะเริ่มจากข้อมูลว่าง

---

## English

### What this project does

This project has two main views:

- **Patient:** Fill in the form, review the information, and submit it
- **Staff:** View patient sessions, open a patient detail page, and see changes in realtime without refreshing

Main flow:

```text
Patient Form → Review → Success
       │
       └── Supabase Realtime Broadcast ──→ Staff Patient Detail
```

### Features

- Patient form grouped into Personal, Contact, and Emergency Contact sections
- Validation for required fields and email format
- Review step before submission
- Success state after submission
- Existing mock sessions are prefilled when opened from the Patient route
- Field updates are sent through Supabase Realtime with an approximately 300ms debounce
- Staff receives field updates without refreshing the page
- Progress is calculated from 9 required fields:
  - First Name
  - Last Name
  - Date of Birth
  - Gender
  - Phone Number
  - Email
  - Address
  - Preferred Language
  - Nationality
- Realtime session statuses:
  - `In Progress` — the Patient page is open or the user is editing
  - `Inactive` — no activity for approximately 30 seconds
  - `Submitted` — the form has been submitted
- Inactivity timers and Supabase channels are cleaned up on unmount
- Staff Detail displays every field together with Progress, Status, and Last Updated
- Runtime guards validate realtime payloads before updating state

### Tech stack and why it was used

| Technology | What it does | Why it was chosen |
| --- | --- | --- |
| Next.js App Router | Routing and Server/Client Component boundaries | It keeps dynamic routes such as `/patient/[sessionId]` simple and separates server work from interactive UI clearly |
| React | Form state, steps, and realtime UI updates | It works well for interfaces that react to frequent user input |
| TypeScript | Types for patients, statuses, and realtime payloads | It reduces mismatches between Patient and Staff and makes refactoring safer |
| Tailwind CSS | Layout and styling | It provides fast responsive styling without adding a component library |
| Supabase Realtime Broadcast | Realtime field, progress, and status events | The assignment does not require persistence, so Broadcast provides realtime communication without database tables |
| Custom Hooks | Debounce, inactivity timer, and subscriptions | Components can stay focused on UI while behavior remains reusable and easier to follow |
| Service Layer | Channel creation and event sending | UI components do not call Supabase directly, and event logic stays in one place |
| Mock Data | Initial Staff data and demo sessions | The complete flow can be demonstrated without adding database persistence |

This project intentionally does not use shadcn, an icon library, a database, or authentication because they are outside the assignment scope

### How realtime works

Patient and Staff pages with the same `sessionId` connect to the same channel:

```text
patient:<sessionId>
```

Example:

```text
patient:patient-001
```

Realtime events:

```text
patient:field-update
patient:status-update
patient:submitted
```

When a field changes, the Patient side calculates progress from the latest form data and sends the `field`, `value`, and `progress` together. The Staff hook validates the payload and updates the state for that session

### Installation and setup

#### 1. Clone the project

```bash
git clone <repository-url>
cd agnos-patient-intake
```

Replace `<repository-url>` with this repository's URL

#### 2. Prepare Node.js

**Node.js 22 or newer** is recommended. Check your installed versions with:

```bash
node --version
npm --version
```

#### 3. Install dependencies

```bash
npm install
```

#### 4. Set up Supabase

Create a Supabase project, then add its Project URL and anon/publishable key to a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_KEY=your-anon-or-publishable-key
```

This project only uses Realtime Broadcast, so no database table or migration is required

> Do not commit `.env.local` because it contains the Supabase connection settings

#### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001)

The home page is a **Demo Portal** where you can choose Patient View, Staff View, and enter a Session ID without memorizing route paths

### Testing the realtime flow

Open these URLs in separate browser tabs:

- Patient: [http://localhost:3001/patient/patient-001](http://localhost:3001/patient/patient-001)
- Staff: [http://localhost:3001/staff/patient/patient-001](http://localhost:3001/staff/patient/patient-001)

Then follow this flow:

1. Change the First Name on the Patient page
2. The Staff page should update without a refresh
3. Progress should update based on completed required fields
4. Staff should display `In Progress` while the Patient is active
5. Stop interacting for approximately 30 seconds; Staff should display `Inactive`
6. Type again; the status should return to `In Progress`
7. Continue to Review and Submit
8. Staff should display `Submitted` with `100%` progress

Opening `/patient` creates a new session ID and redirects to an empty form. `patient-001`, `patient-002`, and `patient-003` are demo sessions backed by mock data

Staff Detail also supports IDs that are not present in mock data. It starts with an empty patient and waits for realtime events from a Patient page using the same ID

### Deploying to Vercel

Before deploying, add these environment variables in the Vercel Project Settings:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_KEY=your-anon-or-publishable-key
```

Enable them for the required environments, such as Production and Preview, then redeploy. Without these values the UI will still open with a configuration notice, but realtime communication will be unavailable

### Useful commands

```bash
npm run dev          # Start the dev server on port 3001
npm run lint         # Run ESLint
npx tsc --noEmit     # Check TypeScript
npm run build        # Create and verify a production build
npm run start        # Start the production server after building
```

### Project structure

```text
src/
├── app/
│   ├── (user)/
│   │   └── patient/
│   │       ├── page.tsx                  # Create a new session
│   │       └── [sessionId]/page.tsx      # Patient form by session
│   ├── (staff)/
│   │   └── staff/
│   │       ├── page.tsx                  # Staff dashboard
│   │       └── patient/[sessionId]/
│   │           └── page.tsx              # Staff patient detail
│   ├── api/patient-sessions/route.ts     # Generate a session ID
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                          # Demo Portal and session launcher
├── components/
│   ├── patient/                          # Form, Review, Success, and Step UI
│   ├── staff/                            # Dashboard cards, Status, Progress, Detail
│   └── shared/                           # Shared components
├── data/
│   └── mock-patients.ts                  # Demo data
├── hooks/
│   ├── use-field-debounce.ts             # Reduce events while typing
│   ├── use-patient-realtime.ts           # Send field/status/submitted events
│   └── use-staff-patient-realtime.ts     # Subscribe and update Staff state
├── lib/
│   ├── patient-form.ts                   # Initial form values
│   ├── patient-progress.ts               # Progress calculation
│   └── supabase.ts                       # Shared Supabase client
├── services/
│   ├── patient.service.ts                # Call the session API
│   └── realtime.service.ts               # Create channels and send events
└── types/
    ├── patient.ts                        # Patient and status types
    └── realtime.ts                       # Event payloads, constants, and guards
```

The structure separates responsibilities clearly:

- `components` handle presentation
- `hooks` handle state, lifecycle, and realtime behavior
- `services` communicate with APIs or Supabase
- `lib` contains utilities and the shared client
- `types` define the contract shared by Patient and Staff
- `data` keeps mock data outside UI components

### Current limitations

- There is no database persistence, so realtime changes are lost after a refresh
- Staff pages opened after an event was sent cannot replay that event
- The Staff Dashboard uses mock data; realtime subscription currently runs on Patient Detail
- Authentication and authorization are not included
- Sessions created from `/patient` start with an empty form
