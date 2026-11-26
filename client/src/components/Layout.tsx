import { Outlet, ScrollRestoration } from 'react-router'
import { Navbar } from './Navbar'

/** โครงที่ทุกหน้าใช้ร่วมกัน: Navbar บน, เนื้อหาหน้ากลาง, Footer ล่าง */
export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-6 pb-16 pt-10">
        <Outlet />
      </main>

      <footer className="border-t border-base-300 bg-base-100">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-2 px-6 py-6 text-sm text-muted">
          <span>VolunteerHub · โปรเจกต์รายวิชา CS319</span>
          <span>ข้อมูลทั้งหมดเป็นข้อมูลสมมติ</span>
        </div>
      </footer>

      <ScrollRestoration />
    </div>
  )
}