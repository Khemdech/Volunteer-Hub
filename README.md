# VolunteerHub

เว็บรวมกิจกรรมจิตอาสาจากองค์กรในชุมชน ค้นหาตามหมวด บันทึกเก็บไว้ และสมัครเข้าร่วมได้ ส่วนแอดมินเพิ่ม แก้ไข และลบกิจกรรมได้
Final Project รายวิชา CS319 · ส่งงาน 3 ธ.ค. 2026

> **สถานะ (1 ธ.ค.):** รวมงานของทั้ง 4 คนเข้า `main` แล้ว (`a-db`, `b-api`, `d-frontend`) · `tsc --noEmit` ผ่านทั้ง client และ server
> ดู [วิธีเริ่มต้นใช้งาน](#เริ่มต้นใช้งาน) และ [งานของแต่ละคน](#งานของแต่ละคน)

---

## เริ่มต้นใช้งาน

ต้องมี Git และ **Node.js 20.19 ขึ้นไปในสาย 20 หรือ 22.12 ขึ้นไป** ตามที่ Vite รองรับ

### รัน frontend ด้วยข้อมูลตัวอย่าง

จากโฟลเดอร์หลักของ repo ให้รันใน PowerShell

```powershell
cd client
npm.cmd ci
npm.cmd run dev
```

เปิด [http://localhost:5173](http://localhost:5173) เมื่อ `VITE_API_BASE_URL` ว่าง เว็บจะใช้ข้อมูลตัวอย่าง การเพิ่ม แก้ไข ลบ และสมัครในโหมดนี้จะกลับเป็นข้อมูลตัวอย่างเดิมเมื่อรีเฟรช

### เชื่อมต่อ Express และ PostgreSQL

1. รัน Express ในโฟลเดอร์ `server/` ตาม [server/README.md](server/README.md) ทีมใช้ฐานข้อมูลกลางบน Supabase ให้ขอ `DATABASE_URL` / `DIRECT_URL` จาก Dream ทางแชทส่วนตัว แล้วใส่ใน `server/.env` (ห้าม commit)
   ```powershell
   cd server
   npm install
   npx prisma generate
   npm run dev          # VolunteerHub server listening on port 3000.
   ```
2. สร้าง `client/.env.local` จาก [client/.env.example](client/.env.example) แล้วกำหนด URL ของ API

   ```dotenv
   VITE_API_BASE_URL=http://localhost:3000/api
   ```

3. หยุด Vite แล้วรัน `npm.cmd run dev` ใหม่ เปิดเว็บผ่าน `http://localhost:5173` ตามค่า CORS ของ Express จากนั้นเช็กว่าหน้ารายการดึงข้อมูลได้จาก `http://localhost:3000/api/activities`

### ตรวจโค้ด

| คำสั่ง (ในโฟลเดอร์ `client/`) | ใช้ทำอะไร |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | ตรวจ TypeScript ⚠ ต้องใส่ `-p tsconfig.app.json` เสมอ ถ้าไม่ใส่จะไม่มีไฟล์ไหนถูกตรวจ |
| `npm run lint` | ตรวจด้วย ESLint |
| `npm run build` | build สำหรับ production |

ห้ามลบ `package-lock.json` (ล็อก React Router ไว้ที่ v7 ตามโจทย์)

---

## โครงโฟลเดอร์

```
client/src/
├── api/          ← เชื่อมต่อ Express และจัดการข้อมูลตัวอย่าง
├── hooks/        ← useActivities(), useActivity(id), ACTIVITIES_QUERY_KEY
├── stores/       ← Zustand: useThemeStore, useSavedStore, useFilterStore
├── types/        ← รูปแบบข้อมูลกิจกรรมที่หน้าเว็บใช้
├── components/   ← คอมโพเนนต์ร่วม
├── pages/        ← หน้ากิจกรรม รายละเอียด รายการบันทึก และหน้าจัดการ
├── constants/    ← หมวด, สถานะ (ชื่อไทย + สี)
├── utils/        ← จัดรูปแบบวันที่, กรองกิจกรรม
├── mocks/        ← ข้อมูลจำลอง 40 รายการ (ชุดเดียวกับ seed)
└── router.tsx    ← เพิ่มหน้าใหม่ที่นี่
server/
├── prisma/       ← schema.prisma, migrations/, seed.ts (40 กิจกรรม)
└── src/          ← app.ts, routes/, controllers/, schemas/ (Zod), middlewares/, types/
Docs_finalProject_CS319/Design/   ← DESIGN.md (สเปก) + mockups/screenshots/*.png (ภาพทุกหน้า)
```

**ก่อนเขียนหน้าใหม่:** อ่าน [DESIGN.md](Docs_finalProject_CS319/Design/DESIGN.md) แล้วดูภาพใน [mockups/screenshots/](Docs_finalProject_CS319/Design/mockups/screenshots/) (ไฟล์ `.dc.html` เปิดตรงๆ ไม่ได้ และห้ามคัดลอกโค้ดมาใช้)

---

## ทีม

| บทบาท | ผู้รับผิดชอบ | ขอบเขต |
|---|---|---|
| A – ฐานข้อมูล | Dream | Prisma schema, seed, ตั้งโครง Express |
| B – API | Mix | routes, Zod, status code, ไฟล์ types ของ response |
| C – Frontend ดึงข้อมูล + UX/UI | Ton | ธีม, คอมโพเนนต์ร่วม, หน้ารายการ + รายละเอียด, ต่อ API |
| D – Frontend จัดการ | Tle | stores, `/saved`, `/admin` + ฟอร์ม, ฟอร์มสมัคร, mutations |

ทำงานใน branch ของตัวเอง แล้ว merge เข้า `main` ทุกเย็น · แก้ schema หรือ types ต้องบอกทีมก่อน

---

## งานของแต่ละคน

### A – Dream (ฐานข้อมูล)
- [x] `server/prisma/schema.prisma`: Organization, Category, Activity, Registration (`@@unique([activityId, email])`, `onDelete: Cascade`)
- [x] `prisma/seed.ts`: องค์กร 8, หมวด 6, กิจกรรม 40 (ไม่ซ้ำกัน), การสมัคร 29 · `npm run db:seed` ล้างกิจกรรมเดิมแล้วใส่ใหม่ ได้ id 1–40 ทุกครั้ง (รันก่อนอัดคลิป)
- [x] Express: `cors` (`http://localhost:5173`), `dotenv`, `express.json()`, error handler กลาง
- [x] `server/.env.example`
- [x] error handler จัดการ `P2003` (foreign key) → `400` / `409` แทน `500` *(เพิ่มตอนรวมงาน)*

### B – Mix (API)
- [x] ไฟล์ types ของ response: `server/src/types/api.types.ts`
- [x] routes + controllers + Zod + status code ตามตารางนี้
- [x] `validate.ts` ใช้ `ZodType` (Zod v4 ไม่มี `AnyZodObject`) · `GET /activities/:id` ไม่ส่งรายชื่อผู้สมัครออกไป · `PUT` ตรวจวันสิ้นสุดหลังวันเริ่ม *(แก้ตอนรวมงาน)*

| Method | Path | ตอบกลับ |
|---|---|---|
| GET | `/api/activities` | `200` รายการ (มี `organization` ซ้อนมา + จำนวนผู้สมัคร) |
| GET | `/api/activities/:id` | `200` / **`404`** |
| POST · PUT · DELETE | `/api/activities[/:id]` | `201` · `200` · `204` / `400` / `404` |
| POST | `/api/registrations` | `201` / `400` / `404` / **`409`** อีเมลซ้ำหรือเต็ม |

### C – Ton (Frontend ดึงข้อมูล + UX/UI)
**เสร็จแล้ว:** ธีม (สว่าง/มืด), คอมโพเนนต์ร่วม, `/activities` (ค้นหา, กรอง, loading/error/empty), `/activities/:id` (skeleton, error, 404, โครงหน้า 2 คอลัมน์)

**ทำต่อ**
- [x] แปลงข้อมูลจาก API ให้ตรงกับ types ของ client (`toActivity()` ใน `api/activities.ts` ดูตารางด้านล่าง)
- [x] รวม branch ของทุกคนเข้า `main`
- [ ] ทดสอบการเชื่อมต่อ API กับฐานข้อมูลกลาง (Supabase) ตาม checklist Live Demo
- [x] หน้า `/saved` และ `/admin` มีสถานะโหลด โหลดล้มเหลว และรายการว่าง
- [ ] โฟลเดอร์ `screenshots/` + อัด Live Demo + รวมคลิป

### D – Tle (Frontend จัดการ)

- [x] **Zustand** เก็บ ID กิจกรรมที่บันทึก ตัวกรอง และธีมด้วย `persist` คีย์ในเบราว์เซอร์คือ `vh-saved`, `vh-filters` และ `vh-theme`
- [x] **หน้ารายละเอียดและ `/saved`** มีปุ่มบันทึกและแสดงรายการจาก ID ที่เก็บไว้ เมื่อกิจกรรมตอบ `404` สามารถเอาออกจากรายการได้
- [x] **หน้าจัดการและฟอร์ม** `/admin` ค้นหาและกรองได้ ใช้ฟอร์มร่วมกันที่ `/admin/new` กับ `/admin/:id/edit` และยืนยันก่อนลบ
- [x] **สมัครเข้าร่วม** ส่งชื่อและอีเมลพร้อม `activityId` ไปที่ `POST /api/registrations` ตาม `b-api` ฟิลด์เบอร์โทรในแบบยังรอ API และฐานข้อมูลรองรับ
- [x] **Mutations** เพิ่ม แก้ ลบ และสมัครเข้าร่วมเรียก `invalidateQueries({ queryKey: ACTIVITIES_QUERY_KEY })` เมื่อสำเร็จ

#### ผลทดสอบกับ Backend

- ทดสอบด้วย Express จาก `origin/b-api` (`f9a618b`) กับ PostgreSQL 17.12 ชั่วคราวในเครื่อง หลังรัน migration และ seed ของทีม มีข้อมูลเริ่มต้น 45 กิจกรรม
- เพิ่ม แก้ไข และลบผ่านหน้าเว็บได้ `201`, `200` และ `204` ตามลำดับ ตรวจข้อมูลใน PostgreSQL และกด F5 เพื่อยืนยันว่าผลยังตรงกัน
- สมัครเข้าร่วมได้ `201` และจำนวนผู้สมัครเพิ่มทันที พอสมัครซ้ำหรือที่นั่งเต็ม API ตอบ `409` โดยหน้าเว็บแสดงข้อความตรงกับแต่ละกรณี
- TypeScript และ ESLint ฝั่ง client ผ่าน การทดสอบกับ Supabase กลางรอทีมยืนยัน branch และสภาพแวดล้อมสำหรับเดโม

---

## จุดที่ types ฝั่ง client ต่างจากแผนฐานข้อมูล

`client/src/api/activities.ts` แปลงข้อมูลจาก `b-api` เป็นรูปแบบที่หน้าเว็บใช้อยู่

| ข้อมูล | ฟิลด์จาก API | ฟิลด์ใน client |
|---|---|---|
| หมวด | `categoryId` | `category` จากรหัสหมวดที่รองรับ เช่น `ENVIRONMENT` |
| วันและเวลา | `startDate`, `endDate` | `startAt`, `endAt` |
| อีเมลองค์กร | `organization.contactEmail` | `organization.email` |
| จำนวนผู้สมัคร | `_count.registrations` | `registeredCount` |

---

## กติกาของทีม (client)

1. ห้าม `any`, `@ts-ignore` และพยายามไม่ใช้ `as` (ใช้ narrowing แทน)
2. ข้อมูลจาก server → **TanStack Query** · ธีม / id ที่บันทึก / ตัวกรอง → **Zustand** · **ห้ามเก็บข้อมูลกิจกรรมใน Zustand**
3. ทุกหน้าที่ดึงข้อมูลต้องมี loading (skeleton) · error (`ErrorAlert` + `refetch`) · ว่าง (`EmptyState`)
4. สีใช้ token ของธีม (`bg-base-100`, `text-primary`, `text-muted` ฯลฯ) ห้ามใส่ hex ตรงๆ จะได้รองรับธีมมืด
5. ปุ่มสูงอย่างน้อย 44px · ปุ่มที่มีแค่ไอคอนต้องมี `aria-label`
6. ก่อน push: `tsc` + `npm run lint` ต้องผ่าน

## ทดสอบงานส่วน D

1. ตั้งคำค้น หมวดหมู่ และสถานะบน `/activities` แล้วกด F5 ค่าที่เลือกควรอยู่ครบ
2. เปิดหน้ารายละเอียดแล้วกดบันทึก ไปที่ `/saved` แล้วกด F5 รายการควรยังอยู่ จากนั้นลองเอาออกจากรายการ
3. ที่ `/admin` ให้เพิ่มกิจกรรมทดสอบ แก้ชื่อ แล้วลบรายการนั้น ตารางควรอัปเดตทันที เมื่อเชื่อมกับ API ให้กด F5 เพื่อเช็กว่าผลยังตรงกับฐานข้อมูล
4. เปิดกิจกรรมที่เปิดรับและเหลืออย่างน้อย 2 ที่ กรอกชื่อและอีเมลแล้วสมัคร จำนวนผู้สมัครควรเพิ่ม ลองส่งอีเมลเดิมซ้ำเพื่อเช็กข้อความแจ้งเตือน

- ในโหมดตัวอย่าง เปิด `/activities?mockError=1` เพื่อดูสถานะโหลดกิจกรรมล้มเหลวและลองใหม่
- เปิด `/activities/abc` เพื่อทดสอบหน้าไม่พบกิจกรรม
- ทดสอบจอมือถือที่ความกว้าง 390px ผ่าน DevTools
- ดูค่าที่บันทึกไว้ใน **DevTools → Application → Local Storage** ที่คีย์ `vh-saved`, `vh-filters` และ `vh-theme`

## ก่อนส่งงาน
- [ ] ลบ `node_modules/`, `dist/` · ไม่ใส่ `.env` จริง (ใส่ `.env.example`)
- [ ] ZIP `final_proj_รหัสนักศึกษา.zip` มี `client/`, `server/`, `prisma/schema.prisma`, `prisma/seed.ts`
- [ ] `screenshots/` (รวมจอมือถือ 1 ภาพ) · ภาพ schema · สไลด์ · ลิงก์ Playlist · ลิงก์ GitHub
- [ ] `tsc --noEmit` ผ่านทั้ง client และ server · ไม่มี Console Error
