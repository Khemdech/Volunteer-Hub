# VolunteerHub — สเปก UX/UI (ส่วน C)

เอกสารนี้คือแบบหน้าเว็บที่ทีมตกลงกันแล้ว ใช้เป็นแหล่งอ้างอิงเดียวตอนเขียน `client/`
ไฟล์ `*.dc.html` ในโฟลเดอร์ `mockups/` เป็น **ภาพอ้างอิงหน้าตาเท่านั้น** (ใช้ syntax เฉพาะของเครื่องมือออกแบบ เช่น `{{...}}`, `<sc-for>`, `<sc-if>`, `<dc-import>`) ห้ามคัดลอกโค้ดมาใช้ตรงๆ ให้เขียนใหม่เป็น React + TypeScript + Tailwind + DaisyUI ตามสเปกด้านล่าง

## Tech ที่ต้องใช้ (ตามโจทย์)
Vite + React + TypeScript, React Router v7, Tailwind CSS v4 + DaisyUI v5, Zustand (client state, persist), TanStack Query (server state)
ห้ามใช้ `any` และ `@ts-ignore` · `tsc --noEmit` ต้องผ่าน · ต้องไม่มี Console Error

## ธีม — `client/src/index.css`
```css
@import "tailwindcss";
@plugin "daisyui" { themes: volunteerhub --default, volunteerhub-dark --prefersdark; }
@plugin "daisyui/theme" {
  name: "volunteerhub";
  --color-base-100: #FFFFFF;  --color-base-200: #F7F6F2;  --color-base-300: #E4E2DA;
  --color-base-content: #1D2522;
  --color-primary: #0F6E5C;   --color-primary-content: #FFFFFF;
  --color-secondary: #C2410C; --color-secondary-content: #FFFFFF;
  --color-neutral: #1D2522;   --color-neutral-content: #FFFFFF;
  --color-success: #0F6E5C;   --color-error: #B42318;  --color-error-content: #FFFFFF;
  --radius-field: 0.625rem;   --radius-box: 1rem;
}
```
- พื้นหลังหน้า `base-200` · การ์ด/ฟอร์ม `base-100` · เส้นขอบ `base-300`
- ตัวอักษรรอง `#5C6661` (ผ่าน contrast 4.5:1) · สีอ่อนของ primary `#E3F1EC` · พื้น error alert `#FEF3F2`
- `secondary` (ส้ม) ใช้กับไอคอน/ปุ่ม "บันทึก" เท่านั้น
- ธีมมืด: ค่าธีมเก็บใน Zustand (persist) แล้วตั้ง `data-theme` ที่ `<html>`

## ตัวอักษร
โหลดใน `index.html`: Google Fonts `Prompt` (500/600/700) และ `IBM Plex Sans Thai` (400/500/600)
- หัวข้อ: Prompt 600 · h1 32–36px · h2 20–22px · ชื่อการ์ด 18px
- เนื้อหา: IBM Plex Sans Thai · ปกติ 16px · รอง 14–15px · ป้าย 13px
- ช่องกรอกใช้ 16px เสมอ (กัน iOS ซูม)

## กติกาทั่วไป
- Responsive ทุกหน้า: กล่องเนื้อหา `max-w-[1200px] mx-auto px-6` · grid การ์ด `grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5`
- ปุ่ม/ลิงก์ที่กดได้สูงอย่างน้อย 44px · ปุ่มไอคอนอย่างเดียวต้องมี `aria-label`
- ทุกหน้าที่ดึงข้อมูลต้องมี 3 สถานะ: `isLoading` → Skeleton, `isError` → ErrorAlert + ปุ่ม "ลองอีกครั้ง" (เรียก `refetch()`), ข้อมูลว่าง → EmptyState ห้ามจอขาว
- หลังเพิ่ม/แก้/ลบ ต้องเรียก `queryClient.invalidateQueries()` ให้หน้าจออัปเดตโดยไม่ต้องรีเฟรช

## คอมโพเนนต์ร่วม (`client/src/components/`)
| คอมโพเนนต์ | หน้าที่ | DaisyUI |
|---|---|---|
| `Layout` | Navbar + `<Outlet />` + Footer | `navbar` |
| `Navbar` | โลโก้ VolunteerHub, ลิงก์ กิจกรรมทั้งหมด / ที่บันทึกไว้ (badge จำนวนจาก Zustand) / จัดการระบบ, ปุ่มสลับธีม · ลิงก์หน้าปัจจุบันพื้น `#E3F1EC` ตัวหนา · จอแคบให้ wrap | `navbar`, `badge` |
| `ActivityCard` | กล่องรูป 150px (มีชิปหมวดมุมซ้ายบน, ปุ่มบันทึกมุมขวาบน), ป้ายสถานะ, ชื่อ (ลิงก์ไป `/activities/:id`), องค์กร, วันที่, สถานที่, แถบ "สมัครแล้ว x / y คน" | `card`, `progress` |
| `StatusBadge` | OPEN "เปิดรับสมัคร" · CLOSED "ปิดรับสมัคร" · CANCELLED "ยกเลิก" | `badge badge-soft` success / neutral / error |
| `CategoryChips` | ชิปเลือกหมวด "ทั้งหมด" + 6 หมวด, ตัวที่เลือกพื้น primary, ใช้ `aria-pressed` | `btn btn-sm rounded-full` |
| `CardSkeleton` | ขนาดเท่า `ActivityCard` จริง (กันเลย์เอาต์กระโดด) | `skeleton` |
| `ErrorAlert` | หัวข้อ + คำอธิบาย + ปุ่มลองอีกครั้ง, `role="alert"` | `alert alert-error` |
| `EmptyState` | ไอคอน + หัวข้อ + คำแนะนำ + ปุ่ม 1 ปุ่ม (ใช้กับ ค้นไม่เจอ, /saved ว่าง, 404) | — |
| `ConfirmDialog` | หัวข้อเป็นคำถาม บอกผลที่ย้อนไม่ได้ ปุ่มอันตรายอยู่ขวาสุด | `modal`, `btn-error` |
| `FormField` | รับ `label`, `hint`, `error`, children · **ชื่อช่องกับ hint อยู่บรรทัดเดียวกันเสมอ** (กันช่องในแถวเดียวกันไม่ตรงกัน) · error สีแดงใต้ช่อง | `fieldset`, `input-error` |
| Toast | แจ้งผลหลังเพิ่ม/แก้/ลบ มุมขวาล่าง พื้นเข้ม | `toast toast-end` |

สีกล่องรูปประจำหมวด (ใช้เมื่อไม่มีรูป หรือรูปโหลดไม่ได้ผ่าน `onError` ของ `<img>`):
สิ่งแวดล้อม `#DDEFE3` · การศึกษา `#E1E9F7` · ผู้สูงอายุ `#F6E7D8` · สัตว์ `#F3E3EC` · สุขภาพ `#DDEFF1` · ภัยพิบัติ `#ECE6F6`

## หน้า
### 1. `/activities` — หน้ารายการ (mockups/Main.dc.html)
- หัวข้อ "หากิจกรรมจิตอาสาที่ใช่สำหรับคุณ" + คำอธิบายสั้น
- กล่องค้นหา (การ์ดขาว): ช่องค้นหา (ไอคอนแว่นขยาย) + select สถานะ · แถวล่างเป็น `CategoryChips`
- "พบ N กิจกรรม" แล้วตามด้วย grid ของ `ActivityCard`
- สถานะ: loading = `CardSkeleton` 8 ใบ · error = `ErrorAlert` · ไม่พบ = `EmptyState` + ปุ่ม "ล้างตัวกรอง"
- ตัวกรอง (หมวด, สถานะ, คำค้น) เก็บใน Zustand

### 2. `/activities/:id` — หน้ารายละเอียด (mockups/Detail.dc.html)
- breadcrumb "กิจกรรมทั้งหมด / ชื่อกิจกรรม"
- 2 คอลัมน์ (จอแคบเรียงลงล่าง): ซ้าย = รูป 320px, ป้ายสถานะ + หมวด, ชื่อ h1 + ปุ่ม "บันทึกกิจกรรม"/"บันทึกแล้ว", กล่องข้อมูล 3 ช่อง (วันและเวลา, สถานที่, รับสมัคร/เหลือกี่ที่), รายละเอียด, กล่ององค์กร (ชื่อ อีเมล เบอร์)
- ขวา = การ์ด "สมัครเข้าร่วม": แถบจำนวน, ฟอร์ม ชื่อ (จำเป็น) / อีเมล (จำเป็น) / เบอร์โทร, ปุ่ม "ยืนยันการสมัคร"
- สถานะฟอร์ม: กำลังส่ง (ปุ่ม disabled + spinner) · สำเร็จ (alert-success) · 409 อีเมลซ้ำ (alert-error "อีเมลนี้สมัครกิจกรรมนี้ไปแล้ว") · validation (ข้อความแดงใต้ช่อง)
- id ที่ไม่มีอยู่จริง → `EmptyState` แบบ 404

### 3. `/saved` — ที่บันทึกไว้ (mockups/Saved.dc.html)
- อ่าน id จาก Zustand แล้วดึงข้อมูลผ่าน TanStack Query (ห้ามเก็บข้อมูลกิจกรรมซ้ำใน Zustand)
- หัวข้อ + "บันทึกไว้ในเบราว์เซอร์นี้" + ปุ่ม "ล้างทั้งหมด"
- การ์ดย่อ: ชื่อ, วันที่ · สถานที่, ปุ่ม "ดูรายละเอียด" + ปุ่มถังขยะ
- **id ที่บันทึกไว้แต่กิจกรรมถูกลบแล้ว (API ตอบ 404)** → การ์ด "กิจกรรมนี้ถูกลบไปแล้ว" + ปุ่ม "เอาออกจากรายการ" (ห้ามปล่อยให้เกิด Console Error)
- ว่าง → `EmptyState` + ลิงก์ "ดูกิจกรรมทั้งหมด"

### 4. `/admin` — หน้าจัดการ (mockups/Admin.dc.html)
- หัวข้อ "จัดการกิจกรรม" + ปุ่ม "เพิ่มกิจกรรม" (ไป `/admin/new`)
- ช่องค้นหา + select สถานะ
- ตาราง (ห่อด้วย `overflow-x-auto`): กิจกรรม (ชื่อ + องค์กรบรรทัดล่าง), หมวด, วันที่, ผู้สมัคร x/y, สถานะ, จัดการ (ปุ่มแก้ไข → `/admin/:id/edit`, ปุ่มลบ → `ConfirmDialog`)
- loading = แถว skeleton 6 แถว · ลบสำเร็จ = Toast "ลบกิจกรรมเรียบร้อยแล้ว"
- ไม่มีล็อกอิน (อยู่นอกขอบเขต)

### 5. `/admin/new` และ `/admin/:id/edit` — ฟอร์ม (mockups/Form.dc.html)
- คอมโพเนนต์เดียวกันทั้ง 2 โหมด: หัวข้อ "เพิ่มกิจกรรมใหม่"/"แก้ไขกิจกรรม", ปุ่ม "เพิ่มกิจกรรม"/"บันทึกการแก้ไข"
- กล่องกว้างสุด 880px แบ่ง 3 กลุ่ม (fieldset + legend):
  1. ข้อมูลกิจกรรม: ชื่อ (จำเป็น · 5–120 ตัวอักษร), รายละเอียด (textarea, จำเป็น), หมวด + องค์กร (select, 2 คอลัมน์)
  2. วัน เวลา และสถานที่: สถานที่, เริ่ม + สิ้นสุด (`datetime-local`, 2 คอลัมน์)
  3. การรับสมัครและรูปภาพ: จำนวนที่รับ (≥1) + สถานะ (2 คอลัมน์), ลิงก์รูปภาพ `imageUrl` แล้ว **ตัวอย่างรูป 16:9 (กว้างสุด 480px) อยู่ใต้ช่องลิงก์**
- ใช้ลิงก์รูป ไม่มีระบบอัปโหลด (ทีมตัดสินใจแล้ว)
- validation ไม่ผ่าน: alert ด้านบน "บันทึกไม่ได้ มี N ช่องที่ต้องแก้ไข" + ข้อความแดงใต้แต่ละช่อง (เช่น "เวลาสิ้นสุดต้องอยู่หลังเวลาเริ่ม")
- ปุ่มท้ายฟอร์ม: "ยกเลิก" (กลับ `/admin`) + ปุ่มหลัก

## มือถือ
ทุกหน้าต้องใช้ได้ที่ความกว้าง 390px: การ์ดเหลือคอลัมน์เดียว, กล่องค้นหาเรียงลง, 2 คอลัมน์ในหน้ารายละเอียด/ฟอร์มกลายเป็นคอลัมน์เดียว, ตารางเลื่อนแนวนอน, เมนู Navbar wrap
