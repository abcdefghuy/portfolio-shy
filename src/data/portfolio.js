// ===========================
// PORTFOLIO DATA — Nguyen Sang Huy
// ===========================

export const personalInfo = {
  name: "Nguyen Sang Huy",
  role: "Fullstack Developer",
  tagline: "Available for opportunities",
  description:
    "I build scalable, real-world systems — from microservices-based streaming platforms to e-commerce and e-learning applications. Passionate about backend architecture, clean code, and continuously expanding across the full stack.",
  aboutText: [
    "I'm a final-year Information Technology student at Ho Chi Minh City University of Technology and Education (HCMUTE), with a strong focus on backend development and a growing skill set across the full stack.",
    "I gained hands-on backend experience at FPT Software, working with NestJS and Akamai CDN integration, and I'm currently completing my graduation thesis: a full-scale OTT streaming platform built on a microservices architecture.",
  ],
  email: "nguyensanghuypy@gmail.com",
  location: "Thu Duc City, Ho Chi Minh City",
  github: "https://github.com/abcdefghuy",
  linkedin: "https://www.linkedin.com/in/nguy%E1%BB%85n-sang-huy-5ab839366/",
  stats: {
    projects: "4+",
    technologies: "20+",
    gpa: "3.58",
  },
};

// Skills organized by category with devicon SVG URLs
export const skillCategories = [
  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      {
        name: "React",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "Vite",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/vitejs/vitejs-original.svg",
      },
      {
        name: "JavaScript",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg",
      },
      {
        name: "TypeScript",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg",
      },
      {
        name: "HTML5",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg",
      },
      {
        name: "Sass",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/sass/sass-original.svg",
      },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      {
        name: "Java",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg",
      },
      {
        name: "Spring",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/spring/spring-original.svg",
      },
      {
        name: "Node.js",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg",
      },
      {
        name: "NestJS",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nestjs/nestjs-original.svg",
      },
    ],
  },
  {
    title: "Database",
    icon: "🗄️",
    skills: [
      {
        name: "MongoDB",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "MySQL",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg",
      },
      {
        name: "PostgreSQL",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "Redis",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg",
      },
    ],
  },
  {
    title: "Tools",
    icon: "🔧",
    skills: [
      {
        name: "Git",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg",
      },
      {
        name: "GitHub Actions",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/githubactions/githubactions-original.svg",
      },
      {
        name: "GitLab CI",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/gitlab/gitlab-original.svg",
      },
      {
        name: "Postman",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postman/postman-original.svg",
      },
      {
        name: "Docker",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg",
      },
      {
        name: "Jenkins",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/jenkins/jenkins-original.svg",
      },
      {
        name: "Grafana",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/grafana/grafana-original.svg",
      },
      {
        name: "Nginx",
        icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nginx/nginx-original.svg",
      },
    ],
  },
];

export const projects = [
  {
    title: "OTT Streaming Platform — CinemaKatoK26",
    type: "Graduation Thesis",
    description:
      "A microservices-based OTT video streaming platform mirroring Netflix's architecture. Features HLS adaptive streaming, DRM, AI content moderation, and ML-based recommendations.",
    tech: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Docker",
      "AWS S3",
    ],
    highlights: [
      "Built fullstack streaming system with Next.js 16 (App Router) + NestJS microservices backend",
      "Video processing pipeline using FFmpeg + HLS adaptive streaming with BullMQ job queues",
      "JWT + OAuth2 authentication with role-based access control",
      "Content recommendation engine based on viewing history and trending analytics",
      "CI/CD with GitHub Actions and containerized Docker deployment",
    ],
    github: "https://github.com/orgs/TLCN-OTT/repositories",
    live: "",
    image: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=800&q=80",
    gradient: "from-violet-600 to-purple-700",
    team: "Team of 2",
    period: "Sep 2025 – Dec 2025",
  },
  {
    title: "Chatoverflow — Q&A Platform",
    type: "Full Stack",
    description:
      "A collaborative Q&A platform inspired by Stack Overflow, featuring real-time chat, voting, analytics, and community engagement tools.",
    tech: ["Node.js", "Express", "MongoDB", "React", "WebSocket", "JWT"],
    highlights: [
      "RESTful APIs for authentication, questions, answers, and voting",
      "Real-time chat using WebSocket technology",
      "Cloud-based image uploads with Cloudinary",
      "Analytics APIs tracking user activity and engagement metrics",
    ],
    github: "https://github.com/abcdefghuy/chatoverflow-server-side",
    live: "",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    gradient: "from-blue-500 to-cyan-500",
    team: "Team of 4",
    period: "Aug 2025 – Oct 2025",
  },
  {
    title: "E-Learning Course Platform",
    type: "Full Stack",
    description:
      "An online learning platform supporting course enrollment, payments, progress tracking, video lessons, and interactive quizzes.",
    tech: [
      "Spring Boot",
      "React",
      "MySQL",
      "Redis",
      "VNPay",
      "Cloudinary",
    ],
    highlights: [
      "JWT authentication with role-based access control via Spring Security",
      "Redis caching for improved performance on frequently accessed data",
      "VNPay payment gateway integration",
      "Automated scheduler for course reminders and certificate generation",
    ],
    github: "https://github.com/abcdefghuy/ELearning-Course",
    live: "",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    gradient: "from-emerald-500 to-teal-500",
    team: "Team of 2",
    period: "Jan 2025 – May 2025",
  },
  {
    title: "Furniture E-Commerce Website",
    type: "Solo Project",
    description:
      "A full-featured e-commerce website covering the entire shopping flow from catalog browsing to checkout, with admin analytics dashboard.",
    tech: ["JSP/Servlet", "JavaScript", "MySQL", "WebSocket", "VNPay"],
    highlights: [
      "Dynamic product catalog with multi-criteria filtering",
      "VNPay payment gateway with comprehensive error handling",
      "Real-time customer support chat via WebSocket",
      "Admin dashboard with sales analytics and inventory management",
    ],
    github: "https://github.com/abcdefghuy/e-commerce-website",
    live: "",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
    gradient: "from-amber-500 to-orange-500",
    team: "Solo",
    period: "Oct 2024 – Dec 2024",
  },
];

export const timeline = [
  {
    type: "work",
    date: "Jun 2025 – Sep 2025",
    title: "Backend Developer",
    subtitle: "FPT Software",
    description:
      "Developed a NestJS-based Load Balancer integrated with Akamai CDN and Edge servers. Implemented automatic failover, health checks, and optimized routing. Worked in Agile/Scrum using Git/GitLab workflows.",
  },
  {
    type: "education",
    date: "2022 – Present",
    title: "Information Technology",
    subtitle: "HCMUTE — GPA: 3.58 / 4.0",
    description:
      "Ho Chi Minh City University of Technology and Education. Focused on software engineering, backend development, and full-stack web applications.",
  },
  {
    type: "certification",
    date: "2024",
    title: "TOEIC 815 / 990",
    subtitle: "English Proficiency",
    description:
      "Professional working proficiency in English, demonstrating strong communication skills for international collaboration.",
  },
];
