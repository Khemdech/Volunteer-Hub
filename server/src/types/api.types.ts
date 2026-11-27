export type ActivityStatus = 'OPEN' | 'CLOSED' | 'CANCELLED'

export interface OrganizationResponse {
  id: number
  name: string
  contactEmail: string
  phone: string
  description: string
  createdAt: string
  updatedAt: string
}

export interface CategoryResponse {
  id: string
  name: string
  createdAt: string
  updatedAt: string
}

export interface ActivityResponse {
  id: number
  title: string
  description: string
  categoryId: string
  organizationId: number
  location: string
  startDate: string
  endDate: string
  capacity: number
  status: ActivityStatus
  imageUrl: string | null
  category?: CategoryResponse
  organization?: OrganizationResponse
  _count?: {
    registrations: number
  }
  createdAt: string
  updatedAt: string
}

export interface RegistrationResponse {
  id: number
  activityId: number
  name: string
  email: string
  activity?: ActivityResponse
  createdAt: string
}

export interface ErrorResponse {
  error: string
  details?: Record<string, string[]>
}