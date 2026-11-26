import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router/dom'
import { router } from './router'

// สร้าง QueryClient ครั้งเดียวนอกคอมโพเนนต์ (ถ้าสร้างข้างใน cache จะหายทุกครั้งที่ App render)
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000, // ข้อมูลถือว่า "ใหม่" 30 วินาที → สลับหน้าไปมาไม่ต้องโหลดซ้ำ
      retry: 1,          // ล้มเหลวแล้วลองใหม่อัตโนมัติ 1 ครั้ง (ค่าเริ่มต้นคือ 3 ทำให้รอ error นาน)
    },
  },
})

/**
 * คอมโพเนนต์บนสุดของแอป: รวม Provider ทั้งหมดไว้ที่นี่ที่เดียว
 * QueryClientProvider อยู่นอกสุด เพื่อให้ทุกหน้าใน Router เรียก useQuery ได้
 */
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}

export default App