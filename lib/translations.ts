export type Lang = "en" | "th";

export const translations = {
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      available: "Available for opportunities",
      getInTouch: "Get in touch",
      github: "GitHub",
      summary:
        "Junior Fullstack Developer with 2 years of professional frontend experience in React.js and TypeScript, currently expanding into fullstack development with Next.js and NestJS. Strong foundation in building responsive, high-performance web applications and integrating RESTful APIs.",
    },
    sections: {
      skills: "Skills",
      experience: "Experience",
      education: "Education",
      projects: "Projects",
      contact: "Contact",
    },
    contactSection: {
      subtitle:
        "Open to new opportunities. Feel free to reach out via email or any channel below.",
      email: "Email",
      phone: "Phone",
      location: "Location",
    },
    projectsSection: {
      liveDemo: "Live Demo",
    },
    educationSection: {
      gpaLabel: "GPA",
      degree: "Bachelor of Science in Information Technology",
      university: "Nakhon Ratchasima Rajabhat University",
      faculty: "Faculty of Science and Technology",
    },
    footer: {
      builtWith: "Built with Next.js 16 + Tailwind CSS v4",
    },
    experiences: [
      {
        role: "Frontend Developer",
        highlights: [
          "Developed and maintained multiple web applications using React.js, TypeScript, HTML, and CSS in an agile team environment.",
          "Built a Traffy Fondue–style complaint reporting platform with role-based access control, real-time notifications, data visualization dashboards, and Excel/PDF report generation.",
          "Developed a healthcare back-office system featuring Face-Analytics integration, organization & group management, and appointment management workflows.",
          "Improved performance via Lazy Loading, Code Splitting, and image optimization.",
          "Integrated RESTful APIs and managed state using Context API and Redux.",
        ],
      },
    ],
    projects: [
      {
        description:
          "A full-stack hotel booking platform focused on learning backend development. The frontend UI was built with AI assistance to save time and stay focused on the backend — API integrations were wired up manually. The entire backend (NestJS, Prisma, PostgreSQL) was written from scratch, using AI only as a consultant for problem-solving.",
        highlights: [
          "Cookie-based JWT auth with role-based access (User / Admin)",
          "Booking flow: PENDING → WAITING_REVIEW → APPROVED → CONFIRMED",
          "Admin dashboard with revenue & room-type charts (Recharts)",
          "Cloudinary image uploads for rooms and payment slips",
          "Deployed: Vercel (frontend) + Render (backend) + Neon (PostgreSQL)",
        ],
      },
    ],
  },
  th: {
    nav: {
      about: "เกี่ยวกับ",
      skills: "ทักษะ",
      experience: "ประสบการณ์",
      projects: "โปรเจกต์",
      contact: "ติดต่อ",
    },
    hero: {
      available: "พร้อมรับโอกาสใหม่",
      getInTouch: "ติดต่อเลย",
      github: "GitHub",
      summary:
        "Junior Fullstack Developer ที่มีประสบการณ์ด้าน Frontend 2 ปีกับ React.js และ TypeScript กำลังต่อยอดสู่ Fullstack ด้วย Next.js และ NestJS มีพื้นฐานแข็งแกร่งในการสร้างเว็บแอปพลิเคชันที่รองรับทุกหน้าจอ มีประสิทธิภาพสูง และเชื่อมต่อ RESTful API",
    },
    sections: {
      skills: "ทักษะ",
      experience: "ประสบการณ์",
      education: "การศึกษา",
      projects: "โปรเจกต์",
      contact: "ติดต่อ",
    },
    contactSection: {
      subtitle: "พร้อมรับโอกาสใหม่ ติดต่อได้ทางอีเมลหรือช่องทางด้านล่าง",
      email: "อีเมล",
      phone: "โทรศัพท์",
      location: "ที่อยู่",
    },
    projectsSection: {
      liveDemo: "ดูตัวอย่าง",
    },
    educationSection: {
      gpaLabel: "เกรดเฉลี่ย",
      degree: "วิทยาศาสตรบัณฑิต สาขาเทคโนโลยีสารสนเทศ",
      university: "มหาวิทยาลัยราชภัฏนครราชสีมา",
      faculty: "คณะวิทยาศาสตร์และเทคโนโลยี",
    },
    footer: {
      builtWith: "สร้างด้วย Next.js 16 + Tailwind CSS v4",
    },
    experiences: [
      {
        role: "Frontend Developer",
        highlights: [
          "พัฒนาและดูแลเว็บแอปพลิเคชันหลายโปรเจกต์ด้วย React.js, TypeScript, HTML และ CSS ในสภาพแวดล้อมการทำงานแบบ Agile",
          "สร้างระบบรายงานปัญหาในรูปแบบ Traffy Fondue พร้อมการควบคุมสิทธิ์ตามบทบาท การแจ้งเตือนแบบ real-time แดชบอร์ดแสดงข้อมูล และการออกรายงาน Excel/PDF",
          "พัฒนาระบบ Back-office สำหรับสายสุขภาพ รองรับการวิเคราะห์ใบหน้า (Face Analytics) การจัดการองค์กรและกลุ่ม และระบบนัดหมาย",
          "เพิ่มประสิทธิภาพแอปผ่าน Lazy Loading, Code Splitting และการปรับปรุงรูปภาพ",
          "เชื่อมต่อ RESTful API และจัดการ State ด้วย Context API และ Redux",
        ],
      },
    ],
    projects: [
      {
        description:
          "แพลตฟอร์มจองห้องพักแบบ Full-stack ที่สร้างขึ้นเพื่อเรียนรู้ Backend โดยเฉพาะ ส่วน Frontend ใช้ AI ช่วยสร้าง UI เพื่อลดเวลา เพื่อให้โฟกัสที่ Backend ได้มากขึ้น โดยยังคงเชื่อมต่อ API ทุกส่วนเอง ส่วน Backend เขียนขึ้นทุกส่วนด้วยตัวเอง ตั้งแต่ NestJS, Prisma ไปจนถึง PostgreSQL โดยใช้ AI เป็นเพียงที่ปรึกษาในการแก้ปัญหา",
        highlights: [
          "ยืนยันตัวตนด้วย JWT แบบ Cookie-based พร้อมกำหนดสิทธิ์ตามบทบาท (User / Admin)",
          "ขั้นตอนการจอง: PENDING → WAITING_REVIEW → APPROVED → CONFIRMED",
          "Admin Dashboard พร้อมกราฟรายได้และประเภทห้อง (Recharts)",
          "อัปโหลดรูปภาพห้องและสลิปการชำระเงินผ่าน Cloudinary",
          "Deploy บน: Vercel (Frontend) + Render (Backend) + Neon (PostgreSQL)",
        ],
      },
    ],
  },
} as const;

export type Translations = (typeof translations)[Lang];
