import 'dotenv/config' // โหลด DATABASE_URL จาก server/.env (tsx ไม่โหลดให้เอง)
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

interface OrganizationSeed {
  id: number
  name: string
  contactEmail: string
  phone: string
  description: string
}

interface CategorySeed {
  id: string
  name: string
}

interface ActivityTemplate {
  title: string
  description: string
  categoryId: string
  organizationId: number
  location: string
  startHour: number
  durationHours: number
  capacity: number
  status: 'OPEN' | 'CLOSED' | 'CANCELLED'
  imageUrl: string | null
}

const organizations: readonly OrganizationSeed[] = [
  {
    id: 1,
    name: 'มูลนิธิทะเลสะอาด',
    contactEmail: 'contact@cleansea.example',
    phone: '02-111-2233',
    description: 'ดูแลชายฝั่งและฟื้นฟูสิ่งแวดล้อมทางทะเล',
  },
  {
    id: 2,
    name: 'ชมรมพี่ช่วยน้อง',
    contactEmail: 'hello@phichuaynong.example',
    phone: '081-234-5678',
    description: 'สนับสนุนการเรียนรู้ของเด็กและเยาวชน',
  },
  {
    id: 3,
    name: 'เครือข่ายบ้านอุ่นใจ',
    contactEmail: 'info@ban-ounjai.example',
    phone: '02-222-3344',
    description: 'ส่งเสริมคุณภาพชีวิตและการดูแลผู้สูงอายุ',
  },
  {
    id: 4,
    name: 'บ้านพักสัตว์เพื่อนซี้',
    contactEmail: 'care@puenzee.example',
    phone: '089-765-4321',
    description: 'ช่วยเหลือและหาบ้านให้สัตว์ที่ต้องการการดูแล',
  },
  {
    id: 5,
    name: 'กลุ่ม อสม. รวมใจ',
    contactEmail: 'osm@ruamjai.example',
    phone: '02-333-4455',
    description: 'ร่วมดูแลสุขภาพและความเป็นอยู่ของชุมชน',
  },
  {
    id: 6,
    name: 'ศูนย์อาสาเตรียมพร้อม',
    contactEmail: 'ops@readycenter.example',
    phone: '02-444-5566',
    description: 'เตรียมความพร้อมและช่วยเหลือชุมชนเมื่อเกิดภัยพิบัติ',
  },
  {
    id: 7,
    name: 'ห้องสมุดเคลื่อนที่ใจดี',
    contactEmail: 'books@jaidee.example',
    phone: '086-111-2222',
    description: 'ส่งเสริมการอ่านและกิจกรรมสร้างสรรค์ในชุมชน',
  },
  {
    id: 8,
    name: 'เครือข่ายอาสาชุมชนร่วมแรง',
    contactEmail: 'volunteer@ruamrang.example',
    phone: '082-456-7890',
    description: 'ประสานงานอาสาสมัครเพื่อพัฒนาชุมชน',
  },
]

const categories: readonly CategorySeed[] = [
  { id: 'ENVIRONMENT', name: 'สิ่งแวดล้อม' },
  { id: 'EDUCATION', name: 'การศึกษา' },
  { id: 'ELDERLY', name: 'ผู้สูงอายุ' },
  { id: 'ANIMALS', name: 'สัตว์' },
  { id: 'HEALTH', name: 'สุขภาพ' },
  { id: 'DISASTER', name: 'ภัยพิบัติ' },
]

const activityTemplates: readonly ActivityTemplate[] = [
  {
    title: 'เก็บขยะชายหาดบางแสน',
    description: 'ร่วมกันเก็บขยะพลาสติกและคัดแยกขยะริมชายหาด มีอุปกรณ์และอาหารว่างให้',
    categoryId: 'ENVIRONMENT',
    organizationId: 1,
    location: 'หาดบางแสน ชลบุรี',
    startHour: 7,
    durationHours: 4,
    capacity: 50,
    status: 'OPEN',
    imageUrl: 'https://picsum.photos/seed/vh-beach/640/300',
  },
  {
    title: 'สอนการบ้านน้องประถม',
    description: 'ช่วยสอนการบ้านวิชาคณิตศาสตร์และภาษาอังกฤษให้นักเรียนชั้นประถม',
    categoryId: 'EDUCATION',
    organizationId: 2,
    location: 'โรงเรียนวัดลาดพร้าว',
    startHour: 9,
    durationHours: 3,
    capacity: 20,
    status: 'OPEN',
    imageUrl: null,
  },
  {
    title: 'เยี่ยมบ้านผู้สูงอายุ',
    description: 'พูดคุย ทำกิจกรรมนันทนาการ และช่วยทำความสะอาดบ้านผู้สูงอายุที่อยู่ลำพัง',
    categoryId: 'ELDERLY',
    organizationId: 3,
    location: 'ชุมชนคลองเตย',
    startHour: 10,
    durationHours: 5,
    capacity: 15,
    status: 'CLOSED',
    imageUrl: null,
  },
  {
    title: 'อาบน้ำและพาน้องหมาเดินเล่น',
    description: 'ช่วยอาบน้ำ แปรงขน และพาสุนัขในบ้านพักออกไปเดินเล่น เหมาะกับคนรักสัตว์',
    categoryId: 'ANIMALS',
    organizationId: 4,
    location: 'ปทุมธานี',
    startHour: 8,
    durationHours: 4,
    capacity: 25,
    status: 'OPEN',
    imageUrl: 'https://picsum.photos/seed/vh-dog/640/300',
  },
  {
    title: 'ตรวจสุขภาพเบื้องต้นในชุมชน',
    description: 'ช่วยลงทะเบียน วัดความดัน และชั่งน้ำหนักร่วมกับเจ้าหน้าที่ อสม.',
    categoryId: 'HEALTH',
    organizationId: 5,
    location: 'ศาลาประชาคมบางกะปิ',
    startHour: 8,
    durationHours: 6,
    capacity: 30,
    status: 'OPEN',
    imageUrl: null,
  },
  {
    title: 'แพ็กถุงยังชีพผู้ประสบภัย',
    description: 'คัดแยกและบรรจุสิ่งของจำเป็นลงถุงยังชีพ เพื่อส่งต่อให้ผู้ประสบภัยน้ำท่วม',
    categoryId: 'DISASTER',
    organizationId: 6,
    location: 'คลังสินค้ารังสิต',
    startHour: 9,
    durationHours: 7,
    capacity: 40,
    status: 'CLOSED',
    imageUrl: null,
  },
  {
    title: 'ปลูกป่าชายเลน',
    description: 'ปลูกต้นโกงกางเพื่อฟื้นฟูป่าชายเลนและป้องกันการกัดเซาะชายฝั่ง',
    categoryId: 'ENVIRONMENT',
    organizationId: 1,
    location: 'บางขุนเทียน กรุงเทพฯ',
    startHour: 7,
    durationHours: 5,
    capacity: 60,
    status: 'OPEN',
    imageUrl: null,
  },
  {
    title: 'อ่านหนังสือให้น้องฟัง',
    description: 'อ่านนิทานและชวนน้องทำกิจกรรมศิลปะในห้องสมุดชุมชน',
    categoryId: 'EDUCATION',
    organizationId: 7,
    location: 'ห้องสมุดชุมชนบางซื่อ',
    startHour: 13,
    durationHours: 3,
    capacity: 10,
    status: 'CANCELLED',
    imageUrl: null,
  },
  {
    title: 'สอนผู้สูงอายุใช้สมาร์ตโฟน',
    description: 'สอนการใช้แอปสื่อสาร การวิดีโอคอล และวิธีสังเกตข้อความหลอกลวง',
    categoryId: 'ELDERLY',
    organizationId: 3,
    location: 'ศูนย์ผู้สูงอายุดินแดง',
    startHour: 13,
    durationHours: 3,
    capacity: 20,
    status: 'OPEN',
    imageUrl: null,
  },
  {
    title: 'ซ้อมรับมือน้ำท่วมในชุมชน',
    description: 'ร่วมซ้อมแผนอพยพ ทำแผนที่จุดเสี่ยง และเตรียมกระสอบทรายกับคนในชุมชน',
    categoryId: 'DISASTER',
    organizationId: 6,
    location: 'ชุมชนริมคลองบางบัว',
    startHour: 9,
    durationHours: 6,
    capacity: 35,
    status: 'OPEN',
    imageUrl: null,
  },
]

function activityDates(dayOffset: number, startHour: number, durationHours: number): {
  startDate: Date
  endDate: Date
} {
  const startDate = new Date(Date.UTC(2026, 11, 6 + dayOffset, startHour - 7))
  const endDate = new Date(startDate.getTime() + durationHours * 60 * 60 * 1000)
  return { startDate, endDate }
}

async function seed(): Promise<void> {
  const organizationIds = new Map<number, number>()

  for (const organization of organizations) {
    const savedOrganization = await prisma.organization.upsert({
      where: { contactEmail: organization.contactEmail },
      update: {
        name: organization.name,
        phone: organization.phone,
        description: organization.description,
      },
      create: {
        name: organization.name,
        contactEmail: organization.contactEmail,
        phone: organization.phone,
        description: organization.description,
      },
    })
    organizationIds.set(organization.id, savedOrganization.id)
  }

  for (const category of categories) {
    await prisma.category.upsert({
      where: { id: category.id },
      update: category,
      create: category,
    })
  }

  const activityIds: number[] = []

  for (let index = 0; index < 45; index += 1) {
    const template = activityTemplates[index % activityTemplates.length]
    if (template === undefined) {
      throw new Error('Activity templates must not be empty')
    }

    const organizationId = organizationIds.get(template.organizationId)
    if (organizationId === undefined) {
      throw new Error(`Missing seeded organization ${template.organizationId}`)
    }

    const round = index + 1
    const { startDate, endDate } = activityDates(
      index,
      template.startHour,
      template.durationHours,
    )
    const data = {
      title: `${template.title} (รอบที่ ${round})`,
      description: template.description,
      categoryId: template.categoryId,
      organizationId,
      location: template.location,
      startDate,
      endDate,
      capacity: template.capacity,
      status: template.status,
      imageUrl: template.imageUrl,
    }

    const existingActivity = await prisma.activity.findFirst({
      where: { title: data.title },
      select: { id: true },
    })
    const savedActivity = existingActivity === null
      ? await prisma.activity.create({ data })
      : await prisma.activity.update({ where: { id: existingActivity.id }, data })
    activityIds.push(savedActivity.id)
  }

  for (let index = 0; index < 25; index += 1) {
    const activityId = activityIds[index]
    if (activityId === undefined) {
      throw new Error(`Missing seeded activity at position ${index + 1}`)
    }
    const email = `volunteer${String(index + 1).padStart(2, '0')}@example.com`
    const data = {
      activityId,
      name: `ผู้สมัครอาสา ${String(index + 1).padStart(2, '0')}`,
      email,
    }

    await prisma.registration.upsert({
      where: { activityId_email: { activityId, email } },
      update: data,
      create: data,
    })
  }
}

try {
  await seed()
  console.log('Seed complete: 8 organizations, 6 categories, 45 activities, 25 registrations.')
} catch (error: unknown) {
  console.error('Seed failed:', error)
  process.exitCode = 1
} finally {
  await prisma.$disconnect()
}
