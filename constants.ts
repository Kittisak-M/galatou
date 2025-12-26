
import { Service, Project, PricingTier, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'uxui',
    title: { en: 'Premium UX/UI', th: 'การออกแบบ UX/UI ระดับพรีเมียม' },
    description: { 
      en: 'World-class interface design that converts visitors into loyal customers.',
      th: 'การออกแบบอินเทอร์เฟซระดับโลกที่เปลี่ยนผู้เข้าชมให้เป็นลูกค้าประจำ'
    },
    icon: 'Palette',
    tags: ['Figma', 'Prototyping', 'User Journeys']
  },
  {
    id: 'webapp',
    title: { en: 'Advanced Development', th: 'การพัฒนาขั้นสูง' },
    description: { 
      en: 'Robust, scalable web systems engineered for performance and reliability.',
      th: 'ระบบเว็บที่แข็งแกร่งและขยายได้ซึ่งออกแบบมาเพื่อประสิทธิภาพและความน่าเชื่อถือ'
    },
    icon: 'Code',
    tags: ['Next.js', 'React', 'TypeScript']
  },
  {
    id: 'features',
    title: { en: 'Feature Integration', th: 'การรวมฟีเจอร์ที่หลากหลาย' },
    description: { 
      en: 'Specialized features including Payment systems, AI Chatbots, CRM sync, and custom automation.',
      th: 'ฟีเจอร์เฉพาะทางรวมถึงระบบการชำระเงิน, แชทบอท AI, การซิงค์ CRM และระบบอัตโนมัติที่กำหนดเอง'
    },
    icon: 'Zap',
    tags: ['Stripe', 'Gemini AI', 'Automation']
  }
];

export const PORTFOLIO: Project[] = [
  { id: 1, title: 'E-Commerce Platform', category: { en: 'Web App', th: 'เว็บแอป' }, image: 'https://picsum.photos/seed/agency1/600/400' },
  { id: 2, title: 'Crypto Dashboard', category: { en: 'Fintech', th: 'การเงินดิจิทัล' }, image: 'https://picsum.photos/seed/agency2/600/600' },
  { id: 3, title: 'Wellness Tracker', category: { en: 'AI Tool', th: 'เครื่องมือ AI' }, image: 'https://picsum.photos/seed/agency3/400/600' },
  { id: 4, title: 'Modern Real Estate', category: { en: 'Web App', th: 'เว็บแอป' }, image: 'https://picsum.photos/seed/agency4/600/400' },
  { id: 5, title: 'SaaS Analytics', category: { en: 'Dashboard', th: 'แดชบอร์ด' }, image: 'https://picsum.photos/seed/agency5/600/500' },
  { id: 6, title: 'AI Copywriter', category: { en: 'AI Tool', th: 'เครื่องมือ AI' }, image: 'https://picsum.photos/seed/agency6/500/600' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: { en: 'Sarah Jenkins', th: 'ซาร่า เจนกินส์' },
    role: { en: 'CEO at TechFlow', th: 'ซีอีโอที่ TechFlow' },
    content: { en: "NovaDev transformed our vision into a reality faster than we thought possible.", th: "NovaDev เปลี่ยนวิสัยทัศน์ของเราให้เป็นจริงได้เร็วกว่าที่คิด" },
    avatar: 'https://i.pravatar.cc/150?u=1',
    rating: 5
  },
  {
    id: 2,
    name: { en: 'Marcus Chen', th: 'มาร์คัส เฉิน' },
    role: { en: 'Product Lead at FinX', th: 'หัวหน้าผลิตภัณฑ์ที่ FinX' },
    content: { en: "The AI integration was seamless. Efficiency increased by 60%.", th: "การรวม AI นั้นไร้รอยต่อ ประสิทธิภาพเพิ่มขึ้น 60%" },
    avatar: 'https://i.pravatar.cc/150?u=2',
    rating: 5
  },
  {
    id: 3,
    name: { en: 'Elena Rodriguez', th: 'เอเลน่า โรดริเกซ' },
    role: { en: 'Founder of HealthStack', th: 'ผู้ก่อตั้ง HealthStack' },
    content: { en: "Professional, agile, and results-driven. Highly recommended.", th: "มืออาชีพ คล่องตัว และเน้นผลลัพธ์ แนะนำเป็นอย่างยิ่ง" },
    avatar: 'https://i.pravatar.cc/150?u=3',
    rating: 5
  },
  {
    id: 4,
    name: { en: 'David Smith', th: 'เดวิด สมิธ' },
    role: { en: 'CTO at CloudBase', th: 'CTO ที่ CloudBase' },
    content: { en: "Their code quality is exceptional. Scalability is no longer a worry.", th: "คุณภาพโค้ดของพวกเขายอดเยี่ยมมาก ไม่ต้องกังวลเรื่องการขยายระบบอีกต่อไป" },
    avatar: 'https://i.pravatar.cc/150?u=4',
    rating: 5
  },
  {
    id: 5,
    name: { en: 'Anya Petrova', th: 'อันยา เปโตรว่า' },
    role: { en: 'UX Director', th: 'ผู้อำนวยการ UX' },
    content: { en: "The best design-to-code workflow I have seen in the industry.", th: "กระบวนการจากดีไซน์สู่โค้ดที่ยอดเยี่ยมที่สุดที่ฉันเคยเห็นมา" },
    avatar: 'https://i.pravatar.cc/150?u=5',
    rating: 5
  },
  {
    id: 6,
    name: { en: 'James Wilson', th: 'เจมส์ วิลสัน' },
    role: { en: 'Marketing head', th: 'หัวหน้าฝ่ายการตลาด' },
    content: { en: "User engagement doubled after we launched the new web app.", th: "การมีส่วนร่วมของผู้ใช้เพิ่มขึ้นเป็นเท่าตัวหลังจากเปิดตัวเว็บแอปใหม่" },
    avatar: 'https://i.pravatar.cc/150?u=6',
    rating: 5
  },
  {
    id: 7,
    name: { en: 'Linda Wu', th: 'ลินดา อู๋' },
    role: { en: 'Startup Founder', th: 'ผู้ก่อตั้งสตาร์ทอัพ' },
    content: { en: "They built our MVP in just 4 weeks. Simply incredible.", th: "พวกเขาสร้าง MVP ของเราในเวลาเพียง 4 สัปดาห์ น่าเหลือเชื่อมาก" },
    avatar: 'https://i.pravatar.cc/150?u=7',
    rating: 5
  },
  {
    id: 8,
    name: { en: 'Robert Fox', th: 'โรเบิร์ต ฟ็อกซ์' },
    role: { en: 'DevOps Lead', th: 'หัวหน้าทีม DevOps' },
    content: { en: "Backend optimization was top notch. Latency dropped significantly.", th: "การเพิ่มประสิทธิภาพหลังบ้านยอดเยี่ยมมาก ความหน่วงลดลงอย่างเห็นได้ชัด" },
    avatar: 'https://i.pravatar.cc/150?u=8',
    rating: 5
  },
  {
    id: 9,
    name: { en: 'Sophia Loren', th: 'โซเฟีย ลอเรน' },
    role: { en: 'Project Manager', th: 'ผู้จัดการโปรเจกต์' },
    content: { en: "Communication was smooth and the milestones were always met.", th: "การสื่อสารราบรื่นและบรรลุเป้าหมายตามกำหนดการเสมอ" },
    avatar: 'https://i.pravatar.cc/150?u=9',
    rating: 5
  },
  {
    id: 10,
    name: { en: 'Kenji Sato', th: 'เคนจิ ซาโต้' },
    role: { en: 'AI Researcher', th: 'นักวิจัย AI' },
    content: { en: "Innovative implementation of LLMs for real-world scenarios.", th: "การนำ LLM มาใช้งานจริงได้อย่างสร้างสรรค์และทรงพลัง" },
    avatar: 'https://i.pravatar.cc/150?u=10',
    rating: 5
  }
];

export const PRICING: PricingTier[] = [
  {
    name: { en: 'Starter', th: 'เริ่มต้น' },
    price: '$4,999',
    description: { en: 'Perfect for small projects or prototypes.', th: 'เหมาะสำหรับโครงการขนาดเล็กหรือต้นแบบ' },
    features: {
      en: ['UX/UI Design', 'Single Page Web App', 'Basic Integration', '1 Month Support'],
      th: ['ออกแบบ UX/UI', 'เว็บแอปหน้าเดียว', 'การเชื่อมต่อระบบพื้นฐาน', 'ซัพพอร์ต 1 เดือน']
    }
  },
  {
    name: { en: 'Professional', th: 'มืออาชีพ' },
    price: '$12,499',
    description: { en: 'Comprehensive solution for high-growth apps.', th: 'โซลูชันที่ครอบคลุมสำหรับแอปที่เติบโตสูง' },
    features: {
      en: ['Advanced UX Research', 'Full-Stack Web App', 'Payment & AI Automation', '3 Months Support'],
      th: ['การวิจัย UX ขั้นสูง', 'เว็บแอปฟูลสแตก', 'ระบบชำระเงินและ AI', 'ซัพพอร์ต 3 เดือน']
    },
    isPopular: true
  },
  {
    name: { en: 'Enterprise', th: 'องค์กร' },
    price: 'Custom',
    description: { en: 'Enterprise-grade systems and architecture.', th: 'ระบบและสถาปัตยกรรมระดับองค์กร' },
    features: {
      en: ['Complex Infrastructure', 'Scalability Tuning', 'Dedicated Support Team', 'Ongoing Maintenance'],
      th: ['โครงสร้างพื้นฐานที่ซับซ้อน', 'การปรับจูนการขยายตัว', 'ทีมซัพพอร์ตเฉพาะกิจ', 'การบำรุงรักษาต่อเนื่อง']
    }
  }
];
