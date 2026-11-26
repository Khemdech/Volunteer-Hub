# VolunteerHub

เว็บรวมกิจกรรมจิตอาสาจากองค์กรในชุมชน ค้นหาตามหมวด บันทึกเก็บไว้ และสมัครเข้าร่วมได้ ส่วนแอดมินเพิ่ม แก้ไข และลบกิจกรรมได้
Final Project รายวิชา CS319 · ส่งงาน 3 ธ.ค. 2026

> **สถานะ:** `client/` มีหน้า `/activities` และ `/activities/:id` แล้ว (ใช้ mock data) · `server/` ยังไม่เริ่ม
> **มารับงานต่อ?** ข้ามไปที่ [งานของแต่ละคน](#งานของแต่ละคน) แล้วอ่านส่วนของตัวเอง

---

## เริ่มต้นใช้งาน

ต้องมี **Node.js 20.19+ หรือ 22.12+** และ Git

```powershell
git clone <URL ของ repo>
cd final_project/client
npm install
npm run dev          # เปิด http://localhost:5173
```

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
├── api/          ← fetchActivities(), fetchActivity(id), ApiError   (จุดเดียวที่ต้องแก้ตอนต่อ API)
├── hooks/        ← useActivities(), useActivity(id), ACTIVITIES_QUERY_KEY
├── stores/       ← Zustand: useThemeStore, useSavedStore, useFilterStore
├── types/        ← ⚠ DRAFT: รอเทียบกับไฟล์ types ของ B
├── components/   ← คอมโพเนนต์ร่วม
├── pages/        ← ActivitiesPage, ActivityDetailPage, NotFoundPage
├── constants/    ← หมวด, สถานะ (ชื่อไทย + สี)
├── utils/        ← จัดรูปแบบวันที่, กรองกิจกรรม
├── mocks/        ← ข้อมูลจำลอง 10 รายการ
└── router.tsx    ← เพิ่มหน้าใหม่ที่นี่
server/           ← ยังไม่เริ่ม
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
**ทำต่อ**
- [ ] `server/prisma/schema.prisma`: Organization, Category, Activity, Registration (`@@unique([activityId, email])` ไว้กันสมัครซ้ำ)
- [ ] `prisma/seed.ts`: องค์กร 8, หมวด 6, กิจกรรม **40+**, การสมัคร 20–30 (ดูตัวอย่างข้อมูลได้ที่ `client/src/mocks/activities.ts`)
- [ ] Express: `cors` (อนุญาต `http://localhost:5173`), `dotenv`, `express.json()`, error handler กลาง
- [ ] `server/.env.example` (ห้าม commit `.env` จริง `.gitignore` กันไว้แล้ว)

### B – Mix (API)
**ทำต่อ**
- [ ] **ส่งไฟล์ types ของ response ให้ C เร็วที่สุด** เพราะ client ใช้ DRAFT อยู่ ([จุดที่ต่างกัน](#จุดที่-types-ฝั่ง-client-ต่างจากแผนฐานข้อมูล))
- [ ] routes + Zod + status code ตามตารางนี้ (เป็น**ข้อเสนอ**จาก client ถ้าเปลี่ยนให้บอก C)

| Method | Path | ตอบกลับ |
|---|---|---|
| GET | `/api/activities` | `200` รายการ (มี `organization` ซ้อนมา + จำนวนผู้สมัคร) |
| GET | `/api/activities/:id` | `200` / **`404`** |
| POST · PUT · DELETE | `/api/activities[/:id]` | `201` · `200` · `204` / `400` / `404` |
| POST | `/api/activities/:id/registrations` | `201` / `400` / **`409`** อีเมลซ้ำ |

### C – Ton (Frontend ดึงข้อมูล + UX/UI)
**เสร็จแล้ว:** ธีม (สว่าง/มืด), คอมโพเนนต์ร่วม, `/activities` (ค้นหา, กรอง, loading/error/empty), `/activities/:id` (skeleton, error, 404, โครงหน้า 2 คอลัมน์)

**ทำต่อ**
- [ ] ปรับ `client/src/types/` ให้ตรงกับไฟล์ของ B
- [ ] ต่อ API จริง: แก้แค่ `client/src/api/activities.ts` (เปลี่ยน mock เป็น `fetch` และ `throw new ApiError(response.status, ...)` เมื่อ `!response.ok`)
- [ ] ช่วย D ใส่ skeleton/error ในหน้า `/saved`, `/admin`
- [ ] โฟลเดอร์ `screenshots/` + อัด Live Demo + รวมคลิป

### D – Tle (Frontend จัดการ)
**ได้อะไรไปแล้ว:** Zustand stores 3 ตัวใน `client/src/stores/` (C เขียนไว้ก่อน เพราะ Navbar และการ์ดต้องใช้) **รับไปดูแลต่อได้เลย** ถ้ามีชุดของตัวเองใน branch อื่น ให้คุยกับ C ก่อน merge จะได้ไม่ซ้ำ

**ทำต่อตามลำดับ**
1. [ ] **ปุ่มบันทึก + การ์ดสมัคร ในหน้ารายละเอียด:** เปิด `pages/ActivityDetailPage.tsx` แล้วค้น `TODO(ส่วน D)`
   ```tsx
   <ActivityDetailView
     activity={data}
     actions={<SaveButton activityId={data.id} />}      // ข้างชื่อกิจกรรม
     aside={<RegistrationCard activity={data} />}       // คอลัมน์ขวา (แทน SlotPlaceholder)
   />
   ```
   - ปุ่มบันทึก: `useSavedStore` → `savedIds.includes(id)` + `toggleSaved(id)` (ดูตัวอย่างใน `ActivityCard.tsx`)
   - ฟอร์มสมัคร: `useMutation` → สำเร็จแล้วเรียก `invalidateQueries({ queryKey: ACTIVITIES_QUERY_KEY })` · เช็ค 409 ด้วย `error instanceof ApiError && error.status === 409`
2. [ ] **หน้า `/saved`:** อ่าน `savedIds` แล้วใช้ `useQueries` ดึงทีละ id (`queryKey: ['activities', id]`, `queryFn: () => fetchActivity(id)`) · ได้ 404 → การ์ด "ถูกลบแล้ว" + `removeSaved(id)` (เช็คด้วย `isNotFoundError`) · ว่าง → `EmptyState`
3. [ ] **หน้า `/admin` + ฟอร์ม (`/admin/new`, `/admin/:id/edit`):** ใช้ `useActivities()`, `filterActivities()`, `StatusBadge` ได้เลย · สร้าง `ConfirmDialog`, `FormField`, Toast ตามสเปก
4. [ ] **ทุก mutation** เรียก `invalidateQueries({ queryKey: ACTIVITIES_QUERY_KEY })` ใน `onSuccess` (หน้ารายการและหน้ารายละเอียดจะอัปเดตเอง)
5. [ ] เพิ่ม route ใน `router.tsx` · ตัดสินใจว่าจะ persist ตัวกรองไหม (แผนบอกให้ persist แต่ตอนนี้ยังไม่ได้ทำ)

**ของที่ใช้ได้เลย:** `EmptyState`, `ErrorAlert`, `CardSkeleton`, `StatusBadge`, `ActivityImage`, ไอคอนใน `icons.tsx`, `formatDateTime()`, `CATEGORIES` / `STATUSES` (สำหรับ select ในฟอร์ม)

---

## จุดที่ types ฝั่ง client ต่างจากแผนฐานข้อมูล

| เรื่อง | client ตอนนี้ | แผนฐานข้อมูล |
|---|---|---|
| หมวด | key อังกฤษคงที่ `'ENVIRONMENT' \| ...` | ตาราง `Category` → ขอให้ส่งมาเป็น `{ id, name }` (ชื่อไทย 6 ชื่อที่ seed ตายตัว) จะแก้ฝั่ง client น้อยที่สุด |
| วันที่ | `startAt`, `endAt` | `startDate`, `endDate` |
| องค์กร | `email` | `contactEmail` (+ `description`) |
| จำนวนผู้สมัคร | `registeredCount` | ไม่มี field → ขอให้ API นับส่งมา (Prisma `_count`) |

---

## กติกาของทีม (client)

1. ห้าม `any`, `@ts-ignore` และพยายามไม่ใช้ `as` (ใช้ narrowing แทน)
2. ข้อมูลจาก server → **TanStack Query** · ธีม / id ที่บันทึก / ตัวกรอง → **Zustand** · **ห้ามเก็บข้อมูลกิจกรรมใน Zustand**
3. ทุกหน้าที่ดึงข้อมูลต้องมี loading (skeleton) · error (`ErrorAlert` + `refetch`) · ว่าง (`EmptyState`)
4. สีใช้ token ของธีม (`bg-base-100`, `text-primary`, `text-muted` ฯลฯ) ห้ามใส่ hex ตรงๆ จะได้รองรับธีมมืด
5. ปุ่มสูงอย่างน้อย 44px · ปุ่มที่มีแค่ไอคอนต้องมี `aria-label`
6. ก่อน push: `tsc` + `npm run lint` ต้องผ่าน

## Tips ทดสอบ
- ต่อท้าย URL ด้วย `?mockError=1` เพื่อดูสถานะ error (ใช้ได้ตอนใช้ mock data)
- `/activities/999` และ `/activities/abc` → หน้า "ไม่พบกิจกรรมนี้"
- มือถือ: F12 → Toggle device toolbar → 390px
- ค่าที่ persist: F12 → Application → Local Storage → `vh-theme`, `vh-saved`

## ก่อนส่งงาน
- [ ] ลบ `node_modules/`, `dist/` · ไม่ใส่ `.env` จริง (ใส่ `.env.example`)
- [ ] ZIP `final_proj_รหัสนักศึกษา.zip` มี `client/`, `server/`, `prisma/schema.prisma`, `prisma/seed.ts`
- [ ] `screenshots/` (รวมจอมือถือ 1 ภาพ) · ภาพ schema · สไลด์ · ลิงก์ Playlist · ลิงก์ GitHub
- [ ] `tsc --noEmit` ผ่านทั้ง client และ server · ไม่มี Console Error
