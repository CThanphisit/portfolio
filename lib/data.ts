export const profile = {
  name: "Thanphisit Phikitchachot",
  nameShort: "Thanphisit",
  title: "Junior Fullstack Developer",
  summary:
    "Junior Fullstack Developer with 2 years of professional frontend experience in React.js and TypeScript, currently expanding into fullstack development with Next.js and NestJS. Strong foundation in building responsive, high-performance web applications and integrating RESTful APIs.",
  email: "thanphisit0022@gmail.com",
  phone: "098 231 6181",
  github: "https://github.com/CThanphisit",
  location: "Nakhon Ratchasima, Thailand",
};

export const skills = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    category: "State Management",
    items: ["Context API", "Redux"],
  },
  {
    category: "Backend",
    items: ["NestJS", "Node.js", "Express.js"],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "Prisma"],
  },
  {
    category: "DevOps & Tools",
    items: ["Docker", "Git", "GitHub", "GitLab"],
  },
  {
    category: "Low-Code",
    items: ["Retool"],
  },
];

export const experiences = [
  {
    company: "Touch Technologies Co., Ltd.",
    role: "Frontend Developer",
    period: "Apr 2023 – Oct 2025",
    highlights: [
      "Developed and maintained multiple web applications using React.js, TypeScript, HTML, and CSS in an agile team environment.",
      "Built a Traffy Fondue–style complaint reporting platform with role-based access control, real-time notifications, data visualization dashboards, and Excel/PDF report generation.",
      "Developed a healthcare back-office system featuring Face-Analytics integration, organization & group management, and appointment management workflows.",
      "Improved performance via Lazy Loading, Code Splitting, and image optimization — resulting in faster load times.",
      "Integrated RESTful APIs and managed state using Context API and Redux.",
    ],
  },
];

export const projects = [
  {
    title: "Booking System",
    description:
      "Full-stack hotel booking platform built to deepen backend skills with NestJS. Users can search rooms, book, upload payment slips, and track booking status in real-time. Admins get a dashboard with revenue charts and full CRUD management.",
    techStack: [
      "Next.js 16",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS v4",
      "Cloudinary",
      "JWT",
      "Vercel",
      "Render",
    ],
    liveUrl: "https://booking-system-practice-alvy.vercel.app",
    highlights: [
      "Cookie-based JWT auth with role-based access (User / Admin)",
      "Booking flow: PENDING → WAITING_REVIEW → APPROVED → CONFIRMED",
      "Admin dashboard with revenue & room-type charts (Recharts)",
      "Cloudinary image uploads for rooms and payment slips",
      "Deployed: Vercel (frontend) + Render (backend) + Neon (PostgreSQL)",
    ],
  },
];

export const education = {
  university: "Nakhon Ratchasima Rajabhat University",
  faculty: "Faculty of Science and Technology",
  degree: "Bachelor of Science in Information Technology",
  gpa: "3.31",
};
