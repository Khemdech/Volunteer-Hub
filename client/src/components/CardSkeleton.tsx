/**
 * โครงการ์ดระหว่างโหลด: ขนาดและระยะห่างเท่า ActivityCard จริงทุกส่วน
 * พอข้อมูลมาแล้วการ์ดจริงมาแทนที่ เลย์เอาต์จะไม่กระโดด
 */
export function CardSkeleton() {
  return (
    <div className="card overflow-hidden border border-base-300 bg-base-100" aria-hidden="true">
      <div className="skeleton h-[150px] rounded-none" />          {/* กล่องรูป 150px */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="skeleton h-6 w-24 rounded-full" />  {/* ป้ายสถานะ */}
        <div className="skeleton h-6 w-11/12" />                  {/* ชื่อกิจกรรม */}
        <div className="skeleton h-5 w-2/3" />                    {/* องค์กร */}
        <div className="skeleton h-5 w-1/2" />                    {/* วันที่ */}
        <div className="skeleton h-5 w-3/5" />                    {/* สถานที่ */}
        <div className="mt-auto flex flex-col gap-1.5 pt-2">
          <div className="skeleton h-[18px] w-full" />            {/* "สมัครแล้ว x / y คน" */}
          <div className="skeleton h-1.5 w-full" />               {/* แถบความคืบหน้า */}
        </div>
      </div>
    </div>
  )
}