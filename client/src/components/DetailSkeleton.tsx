/**
 * โครงหน้ารายละเอียดระหว่างโหลด: วางตำแหน่งและขนาดเท่า ActivityDetailView ทุกส่วน
 * พอข้อมูลมาแล้วหน้าจริงมาแทนที่ เลย์เอาต์จะไม่กระโดด
 */
export function DetailSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="กำลังโหลดข้อมูลกิจกรรม">
      {/* breadcrumb */}
      <div className="skeleton h-5 w-64 max-w-full" aria-hidden="true" />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]" aria-hidden="true">
        {/* ===== คอลัมน์ซ้าย ===== */}
        <div className="flex min-w-0 flex-col gap-5">
          {/* รูป 320px */}
          <div className="skeleton h-80 w-full" />

          <div className="flex gap-2">
            {/* ป้ายสถานะ */}
            <div className="skeleton h-6 w-24 rounded-full" />
            {/* ป้ายหมวด */}
            <div className="skeleton h-6 w-20 rounded-full" />
          </div>

          {/* ชื่อกิจกรรม (h1) */}
          <div className="skeleton h-10 w-3/4 sm:h-11" />

          {/* กล่องข้อมูล 3 ช่อง */}
          <div className="grid gap-3 sm:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="flex flex-col gap-2 rounded-box border border-base-300 bg-base-100 p-4">
                <div className="skeleton h-4 w-16" />
                <div className="skeleton h-6 w-4/5" />
              </div>
            ))}
          </div>

          {/* รายละเอียดกิจกรรม */}
          <div className="flex flex-col gap-3 rounded-box border border-base-300 bg-base-100 p-6">
            <div className="skeleton h-7 w-48" />
            <div className="skeleton h-4 w-full" />
            <div className="skeleton h-4 w-full" />
            <div className="skeleton h-4 w-2/3" />
          </div>

          {/* กล่ององค์กร */}
          <div className="flex items-center gap-4 rounded-box border border-base-300 bg-base-100 p-6">
            <div className="skeleton size-12 shrink-0 rounded-xl" />
            <div className="flex flex-1 flex-col gap-2">
              <div className="skeleton h-4 w-16" />
              <div className="skeleton h-6 w-48 max-w-full" />
              <div className="skeleton h-4 w-64 max-w-full" />
            </div>
          </div>
        </div>

        {/* ===== คอลัมน์ขวา (ที่ของการ์ดสมัครเข้าร่วม ส่วน D) ===== */}
        <div className="skeleton h-80 w-full" />
      </div>
    </div>
  )
}
