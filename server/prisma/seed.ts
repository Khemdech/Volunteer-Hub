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

interface ActivitySeed {
  title: string
  description: string
  categoryId: string
  organizationId: number
  location: string
  dayOffset: number      // จำนวนวันนับจาก 6 ธ.ค. 2569
  startHour: number      // เวลาไทย
  durationHours: number
  capacity: number
  status: 'OPEN' | 'CLOSED' | 'CANCELLED'
  imageUrl: string | null
  registrations: number  // จำนวนผู้สมัครที่ seed ใส่ให้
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

// 40 กิจกรรมไม่ซ้ำกัน (ชุดเดียวกับ client/src/mocks/activities.ts: id, วันที่ และจำนวนผู้สมัครตรงกัน)
const activities: readonly ActivitySeed[] = [
  {
    title: 'เก็บขยะชายหาดบางแสน',
    description: 'ร่วมกันเก็บขยะพลาสติกและคัดแยกขยะริมชายหาด มีถุงมือ ที่คีบขยะ และอาหารว่างให้',
    categoryId: 'ENVIRONMENT',
    organizationId: 1,
    location: 'หาดบางแสน ชลบุรี',
    dayOffset: 0,
    startHour: 7,
    durationHours: 4,
    capacity: 50,
    status: 'OPEN',
    imageUrl: 'https://picsum.photos/seed/vh-beach/640/300',
    registrations: 3,
  },
  {
    title: 'ปลูกป่าชายเลนบางขุนเทียน',
    description: 'ปลูกต้นโกงกางเพื่อฟื้นฟูป่าชายเลนและป้องกันการกัดเซาะชายฝั่ง ควรใส่รองเท้าที่ลุยโคลนได้',
    categoryId: 'ENVIRONMENT',
    organizationId: 1,
    location: 'บางขุนเทียน กรุงเทพฯ',
    dayOffset: 6,
    startHour: 7,
    durationHours: 4,
    capacity: 60,
    status: 'OPEN',
    imageUrl: null,
    registrations: 2,
  },
  {
    title: 'คัดแยกขยะรีไซเคิลในตลาดชุมชน',
    description: 'ช่วยแม่ค้าคัดแยกขวด กระป๋อง และกล่องกระดาษ พร้อมทำป้ายบอกจุดทิ้งขยะแต่ละประเภท',
    categoryId: 'ENVIRONMENT',
    organizationId: 8,
    location: 'ตลาดคลองเตย กรุงเทพฯ',
    dayOffset: 13,
    startHour: 8,
    durationHours: 5,
    capacity: 25,
    status: 'OPEN',
    imageUrl: null,
    registrations: 1,
  },
  {
    title: 'ทำความสะอาดคลองแสนแสบ',
    description: 'เก็บผักตบชวาและขยะลอยน้ำริมคลอง ทำงานร่วมกับเจ้าหน้าที่เขต มีเสื้อชูชีพให้ทุกคน',
    categoryId: 'ENVIRONMENT',
    organizationId: 8,
    location: 'ท่าเรือประตูน้ำ กรุงเทพฯ',
    dayOffset: 20,
    startHour: 8,
    durationHours: 4,
    capacity: 30,
    status: 'CLOSED',
    imageUrl: null,
    registrations: 1,
  },
  {
    title: 'ปลูกต้นไม้ในสวนรถไฟ',
    description: 'ปลูกต้นไม้ยืนต้นและรดน้ำแปลงดอกไม้ในสวนสาธารณะ เหมาะกับครอบครัวและเด็ก',
    categoryId: 'ENVIRONMENT',
    organizationId: 8,
    location: 'สวนรถไฟ จตุจักร',
    dayOffset: 27,
    startHour: 7,
    durationHours: 3,
    capacity: 80,
    status: 'OPEN',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'เก็บขยะใต้ทะเลเกาะล้าน',
    description: 'ดำน้ำตื้นเก็บขยะบริเวณแนวปะการัง ต้องว่ายน้ำเป็น มีอุปกรณ์ดำน้ำและเรือรับส่ง',
    categoryId: 'ENVIRONMENT',
    organizationId: 1,
    location: 'เกาะล้าน ชลบุรี',
    dayOffset: 34,
    startHour: 8,
    durationHours: 6,
    capacity: 20,
    status: 'OPEN',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'รณรงค์ลดใช้ถุงพลาสติก',
    description: 'แจกถุงผ้าและชวนผู้ซื้อลดใช้ถุงพลาสติก ยกเลิกเนื่องจากพื้นที่ปิดปรับปรุง',
    categoryId: 'ENVIRONMENT',
    organizationId: 1,
    location: 'ตลาดนัดจตุจักร กรุงเทพฯ',
    dayOffset: 48,
    startHour: 10,
    durationHours: 5,
    capacity: 15,
    status: 'CANCELLED',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'สอนการบ้านน้องประถม',
    description: 'ช่วยสอนการบ้านวิชาคณิตศาสตร์และภาษาอังกฤษให้นักเรียนชั้นประถม',
    categoryId: 'EDUCATION',
    organizationId: 2,
    location: 'โรงเรียนวัดลาดพร้าว',
    dayOffset: 1,
    startHour: 9,
    durationHours: 3,
    capacity: 20,
    status: 'OPEN',
    imageUrl: null,
    registrations: 2,
  },
  {
    title: 'อ่านนิทานให้น้องฟัง',
    description: 'อ่านนิทานและชวนน้องทำกิจกรรมศิลปะในห้องสมุดชุมชน',
    categoryId: 'EDUCATION',
    organizationId: 7,
    location: 'ห้องสมุดชุมชนบางซื่อ',
    dayOffset: 8,
    startHour: 13,
    durationHours: 3,
    capacity: 10,
    status: 'OPEN',
    imageUrl: null,
    registrations: 1,
  },
  {
    title: 'ติวคณิตศาสตร์ ม.ต้น ก่อนสอบ',
    description: 'ทบทวนเนื้อหาและฝึกทำโจทย์คณิตศาสตร์กับนักเรียนมัธยมต้นก่อนสอบปลายภาค',
    categoryId: 'EDUCATION',
    organizationId: 2,
    location: 'โรงเรียนบ้านสวนหลวง',
    dayOffset: 15,
    startHour: 9,
    durationHours: 4,
    capacity: 15,
    status: 'OPEN',
    imageUrl: null,
    registrations: 1,
  },
  {
    title: 'สอนภาษาอังกฤษผ่านเกม',
    description: 'ใช้บอร์ดเกมและเพลงช่วยให้เด็กกล้าพูดภาษาอังกฤษ ไม่จำเป็นต้องเก่งภาษามาก',
    categoryId: 'EDUCATION',
    organizationId: 2,
    location: 'ศูนย์การเรียนรู้ชุมชนบางเขน',
    dayOffset: 22,
    startHour: 13,
    durationHours: 3,
    capacity: 12,
    status: 'CLOSED',
    imageUrl: null,
    registrations: 1,
  },
  {
    title: 'จัดหนังสือห้องสมุดโรงเรียน',
    description: 'คัดแยก ซ่อมปก และติดเลขหมู่หนังสือบริจาค เพื่อเปิดมุมอ่านหนังสือใหม่ให้นักเรียน',
    categoryId: 'EDUCATION',
    organizationId: 7,
    location: 'โรงเรียนวัดสุทธิวราราม',
    dayOffset: 29,
    startHour: 9,
    durationHours: 5,
    capacity: 25,
    status: 'OPEN',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'ห้องสมุดเคลื่อนที่เข้าชุมชน',
    description: 'นำรถห้องสมุดเข้าชุมชน ช่วยเด็กยืมหนังสือและจัดกิจกรรมเล่าเรื่อง',
    categoryId: 'EDUCATION',
    organizationId: 7,
    location: 'ชุมชนริมทางรถไฟมักกะสัน',
    dayOffset: 36,
    startHour: 14,
    durationHours: 3,
    capacity: 18,
    status: 'OPEN',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'สอนเขียนโปรแกรมเบื้องต้นให้เยาวชน',
    description: 'สอนแนวคิดการเขียนโปรแกรมด้วย Scratch ให้เยาวชนอายุ 10–15 ปี มีคอมพิวเตอร์ให้',
    categoryId: 'EDUCATION',
    organizationId: 2,
    location: 'ศูนย์เยาวชนดินแดง',
    dayOffset: 50,
    startHour: 9,
    durationHours: 6,
    capacity: 20,
    status: 'OPEN',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'เยี่ยมบ้านผู้สูงอายุ',
    description: 'พูดคุย ทำกิจกรรมนันทนาการ และช่วยทำความสะอาดบ้านผู้สูงอายุที่อยู่ลำพัง',
    categoryId: 'ELDERLY',
    organizationId: 3,
    location: 'ชุมชนคลองเตย',
    dayOffset: 2,
    startHour: 10,
    durationHours: 5,
    capacity: 15,
    status: 'OPEN',
    imageUrl: null,
    registrations: 2,
  },
  {
    title: 'สอนผู้สูงอายุใช้สมาร์ตโฟน',
    description: 'สอนการใช้แอปสื่อสาร การวิดีโอคอล และวิธีสังเกตข้อความหลอกลวง',
    categoryId: 'ELDERLY',
    organizationId: 3,
    location: 'ศูนย์ผู้สูงอายุดินแดง',
    dayOffset: 9,
    startHour: 13,
    durationHours: 3,
    capacity: 20,
    status: 'OPEN',
    imageUrl: null,
    registrations: 1,
  },
  {
    title: 'ออกกำลังกายยามเช้ากับผู้สูงวัย',
    description: 'นำยืดเหยียดและรำไม้พลองร่วมกับชมรมผู้สูงอายุ ช่วยดูแลความปลอดภัยระหว่างออกกำลังกาย',
    categoryId: 'ELDERLY',
    organizationId: 3,
    location: 'สวนลุมพินี กรุงเทพฯ',
    dayOffset: 16,
    startHour: 6,
    durationHours: 2,
    capacity: 30,
    status: 'OPEN',
    imageUrl: null,
    registrations: 1,
  },
  {
    title: 'ทำอาหารกลางวันให้บ้านพักคนชรา',
    description: 'ช่วยเตรียมวัตถุดิบ ทำอาหารอ่อน และเสิร์ฟมื้อกลางวันให้ผู้สูงอายุ',
    categoryId: 'ELDERLY',
    organizationId: 8,
    location: 'บ้านบางแค กรุงเทพฯ',
    dayOffset: 23,
    startHour: 9,
    durationHours: 4,
    capacity: 12,
    status: 'CLOSED',
    imageUrl: null,
    registrations: 1,
  },
  {
    title: 'ซ่อมแซมบ้านผู้สูงอายุที่อยู่ลำพัง',
    description: 'ติดราวจับในห้องน้ำ ซ่อมหลังคารั่ว และทาสีบ้าน มีช่างคอยแนะนำ',
    categoryId: 'ELDERLY',
    organizationId: 8,
    location: 'ชุมชนบ่อนไก่ กรุงเทพฯ',
    dayOffset: 37,
    startHour: 8,
    durationHours: 7,
    capacity: 10,
    status: 'OPEN',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'ร้องเพลงคืนความสุขให้ผู้สูงวัย',
    description: 'ร่วมร้องเพลงลูกกรุงและเล่นเกมกับผู้สูงอายุ ยกเลิกเนื่องจากศูนย์ปิดซ่อมแซมอาคาร',
    categoryId: 'ELDERLY',
    organizationId: 3,
    location: 'ศูนย์ผู้สูงอายุบางแค',
    dayOffset: 44,
    startHour: 14,
    durationHours: 2,
    capacity: 25,
    status: 'CANCELLED',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'อาบน้ำและพาน้องหมาเดินเล่น',
    description: 'ช่วยอาบน้ำ แปรงขน และพาสุนัขในบ้านพักออกไปเดินเล่น เหมาะกับคนรักสัตว์',
    categoryId: 'ANIMALS',
    organizationId: 4,
    location: 'ปทุมธานี',
    dayOffset: 3,
    startHour: 8,
    durationHours: 3,
    capacity: 25,
    status: 'OPEN',
    imageUrl: 'https://picsum.photos/seed/vh-dog/640/300',
    registrations: 2,
  },
  {
    title: 'ทำความสะอาดคอกแมวจร',
    description: 'ล้างกระบะทราย เปลี่ยนผ้าปูนอน และเติมอาหารให้แมวในบ้านพัก',
    categoryId: 'ANIMALS',
    organizationId: 4,
    location: 'บ้านพักสัตว์เพื่อนซี้ ปทุมธานี',
    dayOffset: 10,
    startHour: 9,
    durationHours: 4,
    capacity: 15,
    status: 'OPEN',
    imageUrl: null,
    registrations: 1,
  },
  {
    title: 'ให้อาหารสุนัขจรในวัด',
    description: 'ให้อาหาร หยอดยากันเห็บหมัด และจดบันทึกสุขภาพสุนัขจรร่วมกับสัตวแพทย์อาสา',
    categoryId: 'ANIMALS',
    organizationId: 4,
    location: 'วัดบางพลีใหญ่ใน สมุทรปราการ',
    dayOffset: 17,
    startHour: 7,
    durationHours: 3,
    capacity: 20,
    status: 'OPEN',
    imageUrl: null,
    registrations: 1,
  },
  {
    title: 'วันรับเลี้ยงสัตว์ (Adoption Day)',
    description: 'ดูแลบูธ แนะนำสัตว์ที่รอบ้านใหม่ และช่วยผู้สนใจกรอกแบบฟอร์มรับเลี้ยง',
    categoryId: 'ANIMALS',
    organizationId: 4,
    location: 'ลานกิจกรรมห้างย่านรัตนาธิเบศร์ นนทบุรี',
    dayOffset: 24,
    startHour: 10,
    durationHours: 6,
    capacity: 30,
    status: 'OPEN',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'ทำของเล่นจากวัสดุเหลือใช้ให้น้องแมว',
    description: 'ประดิษฐ์ที่ลับเล็บและของเล่นจากกล่องกระดาษและเชือกเหลือใช้',
    categoryId: 'ANIMALS',
    organizationId: 4,
    location: 'บ้านพักสัตว์เพื่อนซี้ ปทุมธานี',
    dayOffset: 38,
    startHour: 13,
    durationHours: 3,
    capacity: 12,
    status: 'CLOSED',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'สร้างบ้านนกและที่ให้น้ำสัตว์ป่า',
    description: 'ประกอบบ้านนกจากไม้เหลือใช้และติดตั้งจุดให้น้ำสัตว์ป่าในสวน',
    categoryId: 'ANIMALS',
    organizationId: 8,
    location: 'สวนศรีนครเขื่อนขันธ์ สมุทรปราการ',
    dayOffset: 52,
    startHour: 8,
    durationHours: 4,
    capacity: 20,
    status: 'OPEN',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'ตรวจสุขภาพเบื้องต้นในชุมชน',
    description: 'ช่วยลงทะเบียน วัดความดัน และชั่งน้ำหนักร่วมกับเจ้าหน้าที่ อสม.',
    categoryId: 'HEALTH',
    organizationId: 5,
    location: 'ศาลาประชาคมบางกะปิ',
    dayOffset: 4,
    startHour: 8,
    durationHours: 6,
    capacity: 30,
    status: 'OPEN',
    imageUrl: null,
    registrations: 2,
  },
  {
    title: 'รับบริจาคโลหิตเคลื่อนที่',
    description: 'ต้อนรับผู้บริจาค ช่วยกรอกแบบสอบถาม และแจกน้ำหวานหลังบริจาคโลหิต',
    categoryId: 'HEALTH',
    organizationId: 5,
    location: 'ศาลาประชาคมห้วยขวาง',
    dayOffset: 11,
    startHour: 9,
    durationHours: 6,
    capacity: 40,
    status: 'OPEN',
    imageUrl: null,
    registrations: 1,
  },
  {
    title: 'อบรมปฐมพยาบาลและ CPR',
    description: 'เรียนการปั๊มหัวใจและการใช้เครื่อง AED กับหุ่นจำลอง ได้ใบประกาศหลังอบรม',
    categoryId: 'HEALTH',
    organizationId: 5,
    location: 'ศูนย์บริการสาธารณสุข คลองเตย',
    dayOffset: 18,
    startHour: 9,
    durationHours: 4,
    capacity: 25,
    status: 'OPEN',
    imageUrl: null,
    registrations: 1,
  },
  {
    title: 'วัดความดันและแนะนำโภชนาการ',
    description: 'ตั้งจุดวัดความดันในตลาดและแจกแผ่นพับเรื่องการลดเค็ม ลดหวาน',
    categoryId: 'HEALTH',
    organizationId: 5,
    location: 'ตลาดยิ่งเจริญ บางเขน',
    dayOffset: 25,
    startHour: 7,
    durationHours: 4,
    capacity: 15,
    status: 'CLOSED',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'ทำเจลล้างมือแจกชุมชน',
    description: 'ผสมเจลแอลกอฮอล์ตามสูตรมาตรฐาน บรรจุขวด และแจกจ่ายให้บ้านในชุมชน',
    categoryId: 'HEALTH',
    organizationId: 5,
    location: 'ชุมชนวัดสามพระยา',
    dayOffset: 32,
    startHour: 13,
    durationHours: 3,
    capacity: 20,
    status: 'OPEN',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'เดิน-วิ่งการกุศลเพื่อโรงพยาบาลชุมชน',
    description: 'ช่วยจุดลงทะเบียน จุดให้น้ำ และดูแลเส้นทางวิ่ง รายได้มอบให้โรงพยาบาลชุมชน',
    categoryId: 'HEALTH',
    organizationId: 8,
    location: 'สวนเบญจกิติ กรุงเทพฯ',
    dayOffset: 46,
    startHour: 6,
    durationHours: 3,
    capacity: 100,
    status: 'OPEN',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'ให้ความรู้ป้องกันไข้เลือดออก',
    description: 'เดินเคาะประตูแนะนำการกำจัดลูกน้ำยุงลาย ยกเลิกเพราะเลื่อนไปรวมกับงานของเขต',
    categoryId: 'HEALTH',
    organizationId: 5,
    location: 'ชุมชนหลังวัดลาดพร้าว',
    dayOffset: 55,
    startHour: 9,
    durationHours: 3,
    capacity: 20,
    status: 'CANCELLED',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'แพ็กถุงยังชีพผู้ประสบภัย',
    description: 'คัดแยกและบรรจุสิ่งของจำเป็นลงถุงยังชีพ เพื่อส่งต่อให้ผู้ประสบภัยน้ำท่วม',
    categoryId: 'DISASTER',
    organizationId: 6,
    location: 'คลังสินค้ารังสิต ปทุมธานี',
    dayOffset: 5,
    startHour: 9,
    durationHours: 7,
    capacity: 40,
    status: 'OPEN',
    imageUrl: null,
    registrations: 2,
  },
  {
    title: 'ซ้อมรับมือน้ำท่วมในชุมชน',
    description: 'ร่วมซ้อมแผนอพยพ ทำแผนที่จุดเสี่ยง และเตรียมกระสอบทรายกับคนในชุมชน',
    categoryId: 'DISASTER',
    organizationId: 6,
    location: 'ชุมชนริมคลองบางบัว',
    dayOffset: 12,
    startHour: 9,
    durationHours: 6,
    capacity: 35,
    status: 'OPEN',
    imageUrl: null,
    registrations: 1,
  },
  {
    title: 'กรอกกระสอบทรายกันน้ำ',
    description: 'กรอกและวางกระสอบทรายตามแนวคันกั้นน้ำ งานใช้แรงพอสมควร ควรเตรียมชุดที่เลอะได้',
    categoryId: 'DISASTER',
    organizationId: 6,
    location: 'สำนักงานเขตดอนเมือง',
    dayOffset: 19,
    startHour: 8,
    durationHours: 5,
    capacity: 50,
    status: 'CLOSED',
    imageUrl: null,
    registrations: 1,
  },
  {
    title: 'อบรมอาสาดับเพลิงเบื้องต้น',
    description: 'ฝึกใช้ถังดับเพลิงและการอพยพคนออกจากอาคาร โดยเจ้าหน้าที่ดับเพลิง',
    categoryId: 'DISASTER',
    organizationId: 6,
    location: 'สถานีดับเพลิงบางเขน',
    dayOffset: 26,
    startHour: 9,
    durationHours: 4,
    capacity: 25,
    status: 'OPEN',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'ทำแผนที่จุดเสี่ยงภัยในชุมชน',
    description: 'เดินสำรวจและปักหมุดจุดน้ำท่วมขังและเส้นทางอพยพ เพื่อทำแผนที่ให้ชุมชน',
    categoryId: 'DISASTER',
    organizationId: 8,
    location: 'บางกระเจ้า สมุทรปราการ',
    dayOffset: 33,
    startHour: 9,
    durationHours: 5,
    capacity: 15,
    status: 'OPEN',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'คัดแยกเสื้อผ้ากันหนาวบริจาค',
    description: 'คัดแยกเสื้อผ้ากันหนาวตามไซซ์และแพ็กลงกล่อง เพื่อส่งให้ผู้ประสบภัยหนาวทางภาคเหนือ',
    categoryId: 'DISASTER',
    organizationId: 6,
    location: 'ศูนย์อาสาเตรียมพร้อม ลาดพร้าว',
    dayOffset: 40,
    startHour: 10,
    durationHours: 5,
    capacity: 30,
    status: 'OPEN',
    imageUrl: null,
    registrations: 0,
  },
  {
    title: 'ซ่อมแซมบ้านหลังน้ำลด',
    description: 'ล้างโคลน ซ่อมประตู และทาสีบ้านหลังน้ำลด ยกเลิกเพราะระดับน้ำยังไม่ลดตามกำหนด',
    categoryId: 'DISASTER',
    organizationId: 8,
    location: 'อำเภอบางบาล พระนครศรีอยุธยา',
    dayOffset: 58,
    startHour: 8,
    durationHours: 8,
    capacity: 20,
    status: 'CANCELLED',
    imageUrl: null,
    registrations: 0,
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

  // ล้างกิจกรรมและการสมัครเดิมทั้งหมด แล้วเริ่มนับ id ใหม่จาก 1
  // → รัน seed ซ้ำกี่ครั้งก็ได้ข้อมูลชุดเดียวกัน (id 1–40 ตรงกับ mock ของ client)
  await prisma.$executeRaw`TRUNCATE TABLE "Registration", "Activity" RESTART IDENTITY CASCADE`

  let registrationCount = 0

  for (const activity of activities) {
    const organizationId = organizationIds.get(activity.organizationId)
    if (organizationId === undefined) {
      throw new Error(`Missing seeded organization ${activity.organizationId}`)
    }

    const { startDate, endDate } = activityDates(
      activity.dayOffset,
      activity.startHour,
      activity.durationHours,
    )
    const savedActivity = await prisma.activity.create({
      data: {
        title: activity.title,
        description: activity.description,
        categoryId: activity.categoryId,
        organizationId,
        location: activity.location,
        startDate,
        endDate,
        capacity: activity.capacity,
        status: activity.status,
        imageUrl: activity.imageUrl,
      },
    })

    for (let index = 0; index < activity.registrations; index += 1) {
      registrationCount += 1
      const number = String(registrationCount).padStart(2, '0')
      await prisma.registration.create({
        data: {
          activityId: savedActivity.id,
          name: `ผู้สมัครอาสา ${number}`,
          email: `volunteer${number}@example.com`,
        },
      })
    }
  }

  console.log(
    `Seed complete: ${organizations.length} organizations, ${categories.length} categories, ` +
      `${activities.length} activities, ${registrationCount} registrations.`,
  )
}

try {
  await seed()
} catch (error: unknown) {
  console.error('Seed failed:', error)
  process.exitCode = 1
} finally {
  await prisma.$disconnect()
}
