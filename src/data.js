// ============================================================
// Portfolio Data — extracted from original components
// ============================================================

export const personalInfo = {
  name: "Anil Yadav",
  title: "Full Stack Developer",
  roles: ["Full Stack Developer", "Problem Solver", "MERN Engineer", "Tech Explorer"],
  bio: "I'm a Computer Science student from Nepal, currently pursuing my B.Tech at JNTUA in Andhra Pradesh, India. I enjoy building practical software, exploring AI-powered applications, and understanding how systems work under the hood. Through hands-on projects, I'm developing my skills in full-stack engineering, backend development, AI integration, and application security. I believe in learning by building, solving real problems, and continuously improving as an engineer.",

  location: "Chittoor, AP, India",
  field: "Computer Science",
  focus: "Full-Stack Development · AI Engineering · Application Security · Java & DSA",
  email: "anilyadav77745@gmail.com",
  phone: "+91 8125305482",
  github: "https://github.com/anilyadav45",
  linkedin: "https://www.linkedin.com/in/anilyadav4577/",
  instagram: "https://www.instagram.com/anil.yadav_7/",
  youtube: "https://www.youtube.com/@Yadutech45",
  twitter: "https://twitter.com/yourhandle",
};

export const projects = [
  {
    id: 1,
    title: "LivoraStays",
    subtitle: "Travel Stay Booking Web App",
    description: "A full-stack Airbnb-inspired web application where users can create, edit, view, and delete property listings. Includes authentication, server-side validation, and a complete CRUD flow.",
    image: "https://images.unsplash.com/photo-1657256031855-68029292ff34?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWlyYm5ifGVufDB8fDB8fHww",
    techStack: ["Node.js", "Express", "MongoDB", "EJS", "Bootstrap"],
    githubUrl: "https://github.com/anilyadav45/LivoraStays",
    liveUrl: "https://livorastays.onrender.com/",
    status: "Completed",
    color: "#00f5d4",
  },


  {
    id: 2,
    title: "Industrial IoT Platform",
    subtitle: "Industrial Monitoring & Predictive Maintenance",
    description: "A full-stack Industrial IoT platform for managing industrial assets, monitoring sensor data, predicting machine failures using machine learning, and generating cloud resource optimization recommendations. Features role-based authentication, real-time-style monitoring dashboards, alert management, analytics, and detailed reports.",
    image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?w=800&q=80",
    techStack: [
      "React",
      "TypeScript",
      "Python",
      "Flask",
      "PostgreSQL",
      "SQLAlchemy",
      "Scikit-learn",
      "Pandas",
      "Tailwind CSS"
    ],
    githubUrl: "https://github.com/anilyadav45/Industrial_Iot_Platform",
    liveUrl: "",
    status: "In Progress",
    color: "#0ea5e9",
  },


  {
    id: 3,
    title: "BlogApp",
    subtitle: "Full CRUD Blog Platform",
    description: "A fully functional blog web app where users can create posts, edit content, delete blogs, add comments, and like posts. Built to understand how frontend and backend work together.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/anilyadav45/BLOG-WEB",
    liveUrl: "https://dairyheaven.onrender.com/",
    status: "Completed",
    color: "#7c3aed",
  },
  {
    id: 4,
    title: "Eduxo",
    subtitle: "College Management Web App",
    description: "A full-stack college management platform with role-based login (Admin, Faculty, Student), attendance tracking, fee management, faculty directory, timetable scheduling, notices, and a student dashboard — everything a modern college needs in one place.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT"],
    githubUrl: "https://github.com/anilyadav45/Eduxoedu",
    liveUrl: "https://eduxo-backend.onrender.com/",
    status: "Completed",
    color: "#6366f1",
  },

  {
    id: 5,
    title: "AgriConnect",
    subtitle: "Smart Farming Assistant",
    description: "A smart farming platform built during a hackathon to make agricultural information more accessible to farmers. It brings crop disease information, market price insights, weather guidance, farming knowledge, and a farmer community into one place. Includes a crop disease detection demo, interactive price visualisations, and a chat-style agricultural assistant.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Recharts",
      "React Hook Form",
      "Zod"
    ],
    githubUrl: "https://github.com/anilyadav45/AgriConnect",
    liveUrl: "",
    status: "In Progress",
    color: "#16a34a",
  },

];




export const skills = {
  "Frontend": [
    { name: "HTML", level: "Working knowledge" },
    { name: "CSS", level: "Working knowledge" },
    { name: "JavaScript", level: "Working knowledge" },
    { name: "React", level: "Working knowledge" },
    { name: "Next.js", level: "Project experience" },
    { name: "TypeScript", level: "Project experience" },
    { name: "Tailwind CSS", level: "Project experience" },
  ],

  "Backend & Databases": [
    { name: "Node.js", level: "Working knowledge" },
    { name: "Express.js", level: "Working knowledge" },
    { name: "MongoDB", level: "Project experience" },
    { name: "REST APIs", level: "Working knowledge" },
    { name: "SQL / PostgreSQL", level: "Project experience" },
    { name: "Python / Flask", level: "Project experience" },
  ],

  "Programming & Tools": [
    { name: "Java", level: "Working knowledge" },
    { name: "Git / GitHub", level: "Working knowledge" },
    { name: "Postman", level: "Working knowledge" },
    { name: "Linux", level: "Working knowledge" },
    { name: "DSA & OOP", level: "Working knowledge" },
  ],
};
