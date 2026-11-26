import { createBrowserRouter, Navigate } from 'react-router'
import { Layout } from './components/Layout'
import { ActivitiesPage } from './pages/ActivitiesPage'
import { ActivityDetailPage } from './pages/ActivityDetailPage'
import { NotFoundPage } from './pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    element: <Layout />, // route แม่ไม่มี path → ครอบทุกหน้าด้วย Layout
    children: [
      { path: '/', element: <Navigate to="/activities" replace /> },
      { path: '/activities', element: <ActivitiesPage /> },
      { path: '/activities/:id', element: <ActivityDetailPage /> }, // :id = ส่วนที่เปลี่ยนได้ของ URL
      { path: '*', element: <NotFoundPage /> }, // path อื่นทั้งหมด
    ],
  },
])