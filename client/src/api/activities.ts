import { CATEGORIES, CATEGORY_META } from '../constants/categories'
import { MOCK_ACTIVITIES, MOCK_ORGANIZATIONS } from '../mocks/activities'
import type { Activity, ActivityStatus, Category, Organization } from '../types/activity'

export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export function isNotFoundError(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404
}

export interface ActivityInput {
  title: string
  description: string
  categoryId: Category
  organizationId: number
  location: string
  startDate: string
  endDate: string
  capacity: number
  status: ActivityStatus
  imageUrl: string | null
}

interface RegistrationInput {
  activityId: number
  name: string
  email: string
}

export interface ActivityFormOptions {
  categories: { id: Category; name: string }[]
  organizations: Pick<Organization, 'id' | 'name'>[]
}

interface ActivityResponse extends Omit<ActivityInput, 'categoryId' | 'organizationId'> {
  id: number
  categoryId: string
  organization: Omit<Organization, 'email'> & { contactEmail: string }
  _count?: { registrations: number }
}

const configuredApiUrl: string | undefined = import.meta.env.VITE_API_BASE_URL
const apiBaseUrl = configuredApiUrl?.trim().replace(/\/+$/, '')
export const isUsingMockActivities = !apiBaseUrl

const DUPLICATE_REGISTRATION_MESSAGE = 'อีเมลนี้สมัครกิจกรรมนี้ไปแล้ว'
const FULL_REGISTRATION_MESSAGE = 'กิจกรรมนี้มีผู้สมัครเต็มแล้ว'
const CLOSED_REGISTRATION_MESSAGE = 'กิจกรรมนี้ปิดรับสมัครแล้ว'

const mockRegistrationEmails = new Map<number, Set<string>>()
let mockActivities = MOCK_ACTIVITIES
let nextMockActivityId = Math.max(0, ...MOCK_ACTIVITIES.map((activity) => activity.id)) + 1
let mockFailuresLeft = new URLSearchParams(window.location.search).has('mockError') ? 2 : 0

async function simulateNetwork(): Promise<void> {
  await new Promise<void>((resolve) => setTimeout(resolve, 800))
  if (mockFailuresLeft > 0) {
    mockFailuresLeft -= 1
    throw new ApiError(503, 'จำลอง: เชื่อมต่อเซิร์ฟเวอร์ไม่ได้')
  }
}

async function requestApi(path: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(`${apiBaseUrl}${path}`, init).catch(() => {
    throw new ApiError(0, 'เชื่อมต่อ API ไม่สำเร็จ')
  })

  if (!response.ok) {
    const body: unknown = await response.json().catch(() => null)
    const message =
      typeof body === 'object' && body !== null && 'error' in body && typeof body.error === 'string'
        ? body.error
        : 'เซิร์ฟเวอร์ไม่สามารถทำรายการได้'
    throw new ApiError(response.status, message)
  }

  return response
}

async function fetchJson<T>(path: string): Promise<T> {
  const response = await requestApi(path)
  return response.json()
}

function toActivity(item: ActivityResponse): Activity {
  const category = CATEGORIES.find((value) => value === item.categoryId)
  if (!category) throw new ApiError(500, `ไม่รองรับหมวดหมู่ ${item.categoryId}`)

  const { contactEmail, ...organization } = item.organization
  return {
    id: item.id,
    title: item.title,
    description: item.description,
    category,
    organization: { ...organization, email: contactEmail },
    location: item.location,
    startAt: item.startDate,
    endAt: item.endDate,
    capacity: item.capacity,
    registeredCount: item._count?.registrations ?? 0,
    status: item.status,
    imageUrl: item.imageUrl,
  }
}

export async function fetchActivities(): Promise<Activity[]> {
  if (!isUsingMockActivities) {
    const data = await fetchJson<ActivityResponse[]>('/activities')
    return data.map(toActivity)
  }

  await simulateNetwork()
  return mockActivities
}

export async function fetchActivity(id: number): Promise<Activity> {
  if (!isUsingMockActivities) {
    return toActivity(await fetchJson<ActivityResponse>(`/activities/${id}`))
  }

  await simulateNetwork()
  return getMockActivity(id)
}

export async function fetchActivityFormOptions(): Promise<ActivityFormOptions> {
  if (!isUsingMockActivities) {
    const [categories, organizations] = await Promise.all([
      fetchJson<{ id: string; name: string }[]>('/categories'),
      fetchJson<ActivityFormOptions['organizations']>('/organizations'),
    ])

    return {
      categories: categories.flatMap(({ id, name }) => {
        const category = CATEGORIES.find((value) => value === id)
        return category ? [{ id: category, name }] : []
      }),
      organizations,
    }
  }

  return {
    categories: CATEGORIES.map((id) => ({ id, name: CATEGORY_META[id].label })),
    organizations: MOCK_ORGANIZATIONS,
  }
}

export async function createActivity(input: ActivityInput): Promise<void> {
  if (!isUsingMockActivities) {
    await saveActivity('/activities', 'POST', input)
    return
  }

  await simulateNetwork()
  const activity = toMockActivity(input, nextMockActivityId, 0)
  nextMockActivityId += 1
  mockActivities = [...mockActivities, activity]
}

export async function updateActivity(id: number, input: ActivityInput): Promise<void> {
  if (!isUsingMockActivities) {
    await saveActivity(`/activities/${id}`, 'PUT', input)
    return
  }

  await simulateNetwork()
  const currentActivity = getMockActivity(id)
  const updatedActivity = toMockActivity(input, id, currentActivity.registeredCount)
  mockActivities = mockActivities.map((activity) => activity.id === id ? updatedActivity : activity)
}

export async function deleteActivity(id: number): Promise<void> {
  if (!isUsingMockActivities) {
    await requestApi(`/activities/${id}`, { method: 'DELETE' })
    return
  }

  await simulateNetwork()
  getMockActivity(id)
  mockActivities = mockActivities.filter((activity) => activity.id !== id)
  mockRegistrationEmails.delete(id)
}

export async function createRegistration(input: RegistrationInput): Promise<void> {
  if (!isUsingMockActivities) {
    try {
      await requestApi('/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })
    } catch (error) {
      if (!(error instanceof ApiError)) throw error
      if (error.status === 409 && error.message === 'A record with the same unique value already exists.') {
        throw new ApiError(409, DUPLICATE_REGISTRATION_MESSAGE)
      }
      if (error.status === 409 && error.message === 'This activity has reached its maximum capacity.') {
        throw new ApiError(409, FULL_REGISTRATION_MESSAGE)
      }
      if (error.status === 400 && error.message === 'This activity is not open for registration.') {
        throw new ApiError(400, CLOSED_REGISTRATION_MESSAGE)
      }
      if (error.status === 404) throw new ApiError(404, 'ไม่พบกิจกรรมนี้')
      throw new ApiError(error.status, 'สมัครเข้าร่วมไม่สำเร็จ กรุณาลองอีกครั้ง')
    }
    return
  }

  await simulateNetwork()
  const activity = getMockActivity(input.activityId)
  if (activity.status !== 'OPEN') throw new ApiError(400, CLOSED_REGISTRATION_MESSAGE)
  if (activity.registeredCount >= activity.capacity) throw new ApiError(409, FULL_REGISTRATION_MESSAGE)

  const emails = mockRegistrationEmails.get(activity.id) ?? new Set<string>()
  if (emails.has(input.email)) throw new ApiError(409, DUPLICATE_REGISTRATION_MESSAGE)
  emails.add(input.email)
  mockRegistrationEmails.set(activity.id, emails)
  mockActivities = mockActivities.map((item) =>
    item.id === activity.id ? { ...item, registeredCount: item.registeredCount + 1 } : item,
  )
}

function getMockActivity(id: number): Activity {
  const activity = mockActivities.find((item) => item.id === id)
  if (!activity) throw new ApiError(404, `ไม่พบกิจกรรม id ${id}`)
  return activity
}

async function saveActivity(path: string, method: 'POST' | 'PUT', input: ActivityInput): Promise<void> {
  await requestApi(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
}

function toMockActivity(input: ActivityInput, id: number, registeredCount: number): Activity {
  const organization = MOCK_ORGANIZATIONS.find((item) => item.id === input.organizationId)
  if (!organization) throw new ApiError(400, 'ไม่พบองค์กรที่เลือก')

  const { title, description, categoryId, location, startDate, endDate, capacity, status, imageUrl } = input
  return {
    id,
    title,
    description,
    category: categoryId,
    organization,
    location,
    startAt: startDate,
    endAt: endDate,
    capacity,
    registeredCount,
    status,
    imageUrl,
  }
}
