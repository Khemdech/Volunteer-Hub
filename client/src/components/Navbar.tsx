import { Link, NavLink } from 'react-router'
import { useSavedStore } from '../stores/useSavedStore'
import { useThemeStore } from '../stores/useThemeStore'
import { HeartIcon, MoonIcon, SunIcon } from './icons'

interface NavItem {
  to: string
  label: string
  showSavedCount?: boolean // แสดง badge จำนวนที่บันทึกไว้
}

const NAV_ITEMS: NavItem[] = [
  { to: '/activities', label: 'กิจกรรมทั้งหมด' },
  { to: '/saved', label: 'ที่บันทึกไว้', showSavedCount: true },
  { to: '/admin', label: 'จัดการระบบ' },
]

export function Navbar() {
  const savedCount = useSavedStore((state) => state.savedIds.length)
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const isDark = theme === 'volunteerhub-dark'

  return (
    <header className="border-b border-base-300 bg-base-100">
      <div className="navbar mx-auto max-w-[1200px] flex-wrap justify-between gap-x-6 gap-y-2 px-6">
        {/* โลโก้ */}
        <Link to="/activities" className="flex min-h-11 items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-[10px] bg-primary text-primary-content">
            <HeartIcon className="size-5" />
          </span>
          <span className="font-heading text-xl font-semibold">VolunteerHub</span>
        </Link>

        {/* เมนู + ปุ่มธีม */}
        <nav aria-label="เมนูหลัก" className="flex flex-wrap items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex min-h-11 items-center gap-2 rounded-[10px] px-3.5 text-[15px] ${
                  isActive
                    ? 'bg-primary-soft font-semibold text-primary'
                    : 'font-medium text-base-content/80 hover:bg-base-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {item.showSavedCount && savedCount > 0 && (
                    <span
                      className={`badge badge-sm ${isActive ? 'badge-primary' : 'badge-soft badge-neutral'}`}
                    >
                      {savedCount}
                      <span className="sr-only"> รายการ</span>
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'สลับเป็นธีมสว่าง' : 'สลับเป็นธีมมืด'}
            className="btn btn-square btn-ghost ml-1 size-11 border-base-300"
          >
            {isDark ? <SunIcon className="size-[18px]" /> : <MoonIcon className="size-[18px]" />}
          </button>
        </nav>
      </div>
    </header>
  )
}