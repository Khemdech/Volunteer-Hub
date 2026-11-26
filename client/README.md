# client/ — Frontend ของ VolunteerHub

Vite + React + TypeScript · React Router v7 · Tailwind CSS v4 + DaisyUI v5 · Zustand · TanStack Query

## รันในเครื่อง

```powershell
npm install
npm run dev
```

เปิด http://localhost:5173

## คำสั่ง

| คำสั่ง | ใช้ทำอะไร |
|---|---|
| `npm run dev` | เปิด dev server |
| `npx tsc --noEmit -p tsconfig.app.json` | ตรวจ TypeScript (ต้องใส่ `-p tsconfig.app.json` ไม่อย่างนั้นจะไม่มีไฟล์ไหนถูกตรวจ) |
| `npm run lint` | ตรวจด้วย ESLint |
| `npm run build` | build สำหรับ production |

ภาพรวมโปรเจกต์ โครงโฟลเดอร์ สถานะงาน และกติกาที่ทีมใช้ร่วมกัน อยู่ใน [README.md ที่ root](../README.md)
