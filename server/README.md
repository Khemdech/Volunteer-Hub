# VolunteerHub server

## Setup

1. Copy `.env.example` to `.env` and set both PostgreSQL connection URLs.
2. Run `npm install`.
3. Run `npm run db:generate` and `npm run db:push`.
4. Run `npm run db:seed` to upsert the sample data.
5. Run `npm run dev` to start the API on port `3000`.

The database seed is repeatable and contains 8 organizations, 6 categories,
40 activities, and 29 registrations. Re-running it clears activities and
registrations first, so the data (ids 1–40) is identical every time.

## Handoff Notes (ส่วน A: Database & Express Base)

### สิ่งที่ดำเนินการเสร็จแล้ว (Branch: `a-db`)
- **Database Schema (`prisma/schema.prisma`):** สร้างครบ 4 ตาราง (`Organization`, `Category`, `Activity`, `Registration`) พร้อม enum `ActivityStatus`, unique constraint `@@unique([activityId, email])` และ `onDelete: Cascade`
- **Seed Data (`prisma/seed.ts`):** รันข้อมูลลง Supabase เรียบร้อยแล้ว (8 องค์กร, 6 หมวดหมู่ภาษาไทย, 40 กิจกรรมไม่ซ้ำกัน, 29 การสมัคร · อัปเดต 2 ธ.ค.) สามารถรันซ้ำได้ด้วย `npx tsx prisma/seed.ts`
- **Express Base (`src/`):** ตั้งค่า `app.ts`, `index.ts` (Port 3000), `lib/prisma.ts`, CORS (`http://localhost:5173`) และ `middlewares/errorHandler.ts` (ดัก Prisma `P2002` -> 409, `P2025` -> 404)

### วิธีเริ่มใช้งานสำหรับทีม (B, C, D)
1. ดึงโค้ดล่าสุดและเข้าไปที่โฟลเดอร์ `cd server`
2. รัน `npm install` และ `npx prisma generate`
3. สร้างไฟล์ `server/.env` (อ้างอิงโครงสร้างจาก `.env.example` และขอค่า `DATABASE_URL` / `DIRECT_URL` จริงจาก A ทางแชทส่วนตัว)
4. รันเซิร์ฟเวอร์ด้วย `npm run dev` (ไม่ต้องรัน `migrate` หรือ `seed` ซ้ำ เพราะข้อมูลอยู่บน Supabase กลางแล้ว)

### ข้อควรระวังสำหรับ B (API) และ C/D (Frontend) ตอนต่อระบบ
- **ชื่อฟิลด์ไม่ตรงกัน (Data Mapping):** ฝั่ง Database ใช้ `startDate`, `endDate`, `contactEmail` และนับจำนวนผู้สมัครผ่าน relation แต่ฝั่ง `client/src/types/` ใช้ `startAt`, `endAt`, `email` และ `registeredCount` — ให้ B แปลงฟิลด์และใช้ Prisma `_count` ในชั้น API ก่อนส่ง JSON ให้ Frontend
- **รูปภาพที่เป็น `null`:** กิจกรรมบางรายการใน Seed มี `imageUrl` เป็น `null` ตามโครงสร้าง Mock ของ `client` ให้ใช้คอมโพเนนต์ `ActivityImage` จัดการภาพสำรองตามปกติ
- **พอร์ตและ CORS:** เซิร์ฟเวอร์เปิดรับ CORS เฉพาะ `http://localhost:5173` หากฝั่ง Frontend เปิดรันบนพอร์ตอื่น (เช่น `5174`) ให้ปิดแท็บที่ซ้อนกันหรืออัปเดตค่า `CORS_ORIGIN`
- **การแชร์ฐานข้อมูลกลาง:** ทุกคนเชื่อมต่อฐานข้อมูล Supabase ชุดเดียวกัน หาก B หรือ C/D ทดสอบยิง `POST` / `DELETE` ข้อมูลจริงจะเปลี่ยนตาม (หากต้องการรีเซ็ตข้อมูลกลับเป็นค่าเริ่มต้น สามารถรัน `npx tsx prisma/seed.ts` ใหม่ได้)