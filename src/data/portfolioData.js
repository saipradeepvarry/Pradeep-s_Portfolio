import profilePhotoLocal from "../assets/profile-photo.jpg";
import agroTechImage from "../assets/agrotech-ai.png";

const RESUME_URL = "https://drive.google.com/file/d/1E8WHlBS5sxhpBQjFbDjUv4HbChDoWaf0/view?usp=drive_link";
const PROFILE_PHOTO_URL = "https://drive.google.com/file/d/1q4KVgJA7xmh1Ow38wnxJ_MfHMeGZ2aQK/view?usp=drive_link";

function extractGoogleDriveFileId(url) {
  const match = /\/file\/d\/([^/]+)/.exec(url || "");
  return match ? match[1] : null;
}

const resumeFileId = extractGoogleDriveFileId(RESUME_URL);
const profilePhotoFileId = extractGoogleDriveFileId(PROFILE_PHOTO_URL);

export const personalInfo = {
  name: "Sai Pradeep",
  firstName: "Sai",
  lastName: "Pradeep",
  fullName: "SAI PRADEEP VARRI",
  title: "Full-Stack Web Developer",
  tagline: "Full-Stack Web Developer!!",
  dateOfBirth: "2002-07-06", // 06 July 2002 (DD/MM/YYYY)
  phone: "+91 7997930250",
  email: "saipradeepvarry79979@gmail.com",
  city: "Srikakulam",
  location: "Chinna Bazar, Srikakulam, AP, INDIA",
  degree: "MCA",
  profileImage: profilePhotoLocal,
  profileImageLink: PROFILE_PHOTO_URL,
  profileImageDriveUrl: profilePhotoFileId
    ? `https://drive.google.com/thumbnail?id=${profilePhotoFileId}&sz=w1000`
    : PROFILE_PHOTO_URL,
  resumeLink: RESUME_URL,
  resumeDownloadLink: resumeFileId
    ? `https://drive.google.com/uc?export=download&id=${resumeFileId}`
    : RESUME_URL,
  resumePreviewLink: resumeFileId
    ? `https://drive.google.com/file/d/${resumeFileId}/preview`
    : null,
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3827.9791234135693!2d83.89888221417534!3d18.296174887473024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3b999c88d88af3%3A0x5a2d6cc2e856d2a5!2sChinna%20Bazar%2C%20Srikakulam%2C%20Andhra%20Pradesh%2C%20India!5e0!3m2!1sen!2sus!4v1695508656412!5m2!1sen!2sus",
};

export const socialLinks = {
  instagram: "https://www.instagram.com/pradeepsai799/",
  linkedin: "https://www.linkedin.com/in/saipradeepvarry79979/",
  github: "https://github.com/saipradeepvarry",
  email: "mailto:saipradeepvarry79979@gmail.com",
};

export const aboutMe = `Self-motivated and results-driven professional with a passion for exceeding expectations. With a solid background in Fullstack Development, I have consistently demonstrated strong analytical and problem-solving skills, coupled with a proactive approach to project management. I thrive in fast-paced environments and have a proven ability to adapt to changing priorities while delivering high-quality results. Committed to continuous learning and professional growth.`;

export const experiences = [
  {
    id: "trinet-associate-analyst",
    company: "TriNet",
    logoKey: "trinet",
    position: "Associate Analyst",
    employmentType: "Full-time",
    location: "Hyderabad, Telangana, India",
    workMode: "On-site",
    startDate: "2026-04",
    endDate: null,
    description:
      "Working as an Associate Analyst at TriNet, supporting Benefits and Retirement Services operations, handling business processes, analyzing information, and collaborating with cross-functional teams while continuously learning and growing in a professional environment.",
    skills: [
      "Analytical Support",
      "Business Operations",
      "Retirement Services",
      "Benefits Administration",
      "Problem Solving",
      "Cross-functional Collaboration",
    ],
  },
  {
    id: "finallayer-project-support-extern",
    company: "FinalLayer",
    logoKey: "finallayer",
    position: "Project Support Extern",
    employmentType: "Freelance",
    location: "Remote",
    workMode: null,
    startDate: "2025-10",
    endDate: "2025-12",
    description:
      "Contributed to the successful execution and management of ongoing projects by assisting with project planning, coordination, documentation, and organizational activities. Supported project workflows and ensured effective communication and task management.",
    skills: [
      "Project Coordination",
      "Communication",
      "Documentation",
      "Project Management",
      "Team Collaboration",
    ],
  },
  {
    id: "explorers-frontend-developer",
    company: "Explorers Company Private Limited",
    logoKey: "explorers",
    position: "Frontend Web Developer",
    employmentType: "Internship",
    location: "Hyderabad, Telangana, India",
    workMode: "Remote",
    startDate: "2024-05",
    endDate: "2024-08",
    description:
      "Developed and maintained user-friendly web applications using HTML, CSS, JavaScript, and React. Collaborated with designers and backend developers to implement responsive layouts, interactive components, and intuitive user interfaces.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Responsive Web Design",
      "Frontend Development",
    ],
  },
];

export const skills = [
  {
    name: "HTML",
    level: 98,
    category: "Frontend",
    iconKey: "html",
    tagline: "Semantic markup & accessibility",
    tier: "Expert",
  },
  {
    name: "CSS",
    level: 95,
    category: "Frontend",
    iconKey: "css",
    tagline: "Responsive layouts & Tailwind CSS",
    tier: "Expert",
  },
  {
    name: "JavaScript",
    level: 94,
    category: "Frontend",
    iconKey: "js",
    tagline: "ES6+, async flows & DOM APIs",
    tier: "Expert",
  },
  {
    name: "React js",
    level: 92,
    category: "Frontend",
    iconKey: "react",
    tagline: "Hooks, components & Framer Motion",
    tier: "Expert",
  },
  {
    name: "Node js",
    level: 88,
    category: "Backend & DB",
    iconKey: "node",
    tagline: "REST APIs & Express backends",
    tier: "Advanced",
  },
  {
    name: "Web Designing",
    level: 93,
    category: "Design & Core",
    iconKey: "design",
    tagline: "Modern UI/UX & visual hierarchy",
    tier: "Expert",
  },
  {
    name: "Python",
    level: 90,
    category: "Design & Core",
    iconKey: "python",
    tagline: "Problem solving & scripting",
    tier: "Expert",
  },
  {
    name: "DBMS",
    level: 89,
    category: "Backend & DB",
    iconKey: "dbms",
    tagline: "SQL, MongoDB & schema design",
    tier: "Advanced",
  },
];

export const education = [
  {
    degree: "Master's in Computer Applications (MCA)",
    period: "2024-2026",
    institution: "Aditya University, Kakinada, Andhra Pradesh",
    description: [
      "Currently pursuing my postgraduate degree with a focus on advanced programming, data structures, and software engineering principles.",
      "Actively engaging in project-based learning and real-world applications of artificial intelligence and cloud computing.",
      "Selected as a member of the university's Technical Club, contributing to workshops and events on emerging technologies.",
      "Participating in hackathons and collaborative projects to enhance problem-solving and teamwork skills.",
      "MCA Major Project — AgroTech AI: Built an AI-powered precision agriculture platform (React, Express, MongoDB Atlas, Google Gemini AI) with crop prediction, disease recognition, soil analysis, and task reminders.",
    ],
  },
  {
    degree: "B.Sc. in Computer Science",
    period: "2021-2024",
    institution: "Dr. B.R. Ambedkar University, Srikakulam, AP",
    description: [
      "Successfully completed my undergraduate degree, laying a strong foundation in programming, software development, and database management.",
      "Graduated with an impressive score of 75%, showcasing consistent academic performance.",
      "Attended seminars and workshops on Artificial Intelligence and Data Science, expanding my technical knowledge and network.",
    ],
  },
  {
    degree: "Higher Secondary Studies",
    period: "2019-2021",
    institution: "Government Junior College (Men), Srikakulam, Andhra Pradesh",
    description: [
      "Successfully completed my higher secondary education with a specialization in Mathematics, Physics, and Chemistry.",
      "Actively participated in extracurricular activities, including science fairs and quiz competitions, enhancing my analytical and teamwork skills.",
      "Focused on building scalable and robust applications with a strong emphasis on clean code and best practices.",
    ],
  },
];

export const trainings = [
  {
    title: "Full Stack Development",
    period: "2021 – 2024",
    featured: true,
    badge: "Core Program",
    institution: "NxTWave Training Program",
    description: [
      "Completed an immersive Full Stack Development program at NxTWave, building end-to-end expertise across frontend and backend technologies.",
      "Acquired hands-on experience with technologies such as HTML, CSS, JavaScript, React.js, and Node.js.",
      "Worked on real-world projects, including developing responsive web applications and integrating APIs, to strengthen my practical skills.",
      "Gained proficiency in modern development tools and frameworks, including Git, Postman, and Docker.",
      "Engaged in collaborative coding exercises and problem-solving sessions to enhance my teamwork and debugging abilities.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Git", "Postman", "Docker"],
  },
  {
    title: "Cyber Security",
    period: "Completed Jul 31, 2025",
    duration: "~9 hours",
    grade: "91.94%",
    institution: "Coursera (Aditya University)",
    issuer: "Coursera",
    description: [
      "Cyber Threat Intelligence & OSI Models",
      "Cyber Attacks & Risk Management",
      "Data and Network Security",
      "Mobile & Information Security",
      "Cyber Security Policies and Awareness",
      "Protecting Personally Identifiable Information (PII)",
    ],
    certificateLink: null,
  },
  {
    title: "Business Intelligence & Analytics",
    period: "Completed Jul 31, 2025",
    duration: "~9 hours | 5 Modules",
    grade: "88.16%",
    institution: "Coursera (Aditya University)",
    issuer: "Coursera",
    description: [
      "Business Intelligence & Analytics fundamentals",
      "Data-Driven Decision-Making",
      "Predictive Modeling & Artificial Neural Networks",
      "Supervised Learning, Decision Tree Learning",
      "Decision Support Systems",
      "Natural Language Processing & Automation",
      "Real-world applications of AI in business environments",
    ],
    certificateLink: null,
  },
];

export const certifications = [
  {
    title: "STATIC WEBSITE",
    issuer: "Nxtwave",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1703014601/OSAIMYFYAM_page-0001_kpystz.jpg",
    link: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1703014601/OSAIMYFYAM_page-0001_kpystz.jpg",
  },
  {
    title: "RESPONSIVE WEBSITE",
    issuer: "Nxtwave",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1703014840/EIJNGFVGWE_page-0001_meyxmr.jpg",
    link: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1703014840/EIJNGFVGWE_page-0001_meyxmr.jpg",
  },
  {
    title: "PYTHON FOUNDATION ",
    issuer: "Nxtwave",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1703015013/ANWTAHXOLX_page-0001_wfiwm8.jpg",
    link: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1703015013/ANWTAHXOLX_page-0001_wfiwm8.jpg",
  },
  {
    title: "DYNAMIC WEB APP",
    issuer: "NxtWave",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1703015126/ZQZHQFMTZF_page-0001_sks1cm.jpg",
    link: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1703015126/ZQZHQFMTZF_page-0001_sks1cm.jpg",
  },
  {
    title: "Node.js",
    issuer: "NxtWave",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1703015321/MUJDRNHJZB_page-0001_fcdpyy.jpg",
    link: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1703015321/MUJDRNHJZB_page-0001_fcdpyy.jpg",
  },
  {
    title: "React JS",
    issuer: "NxtWave",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1703015537/XSMZSDKOUD_1__page-0001_gmcxvk.jpg",
    link: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1703015537/XSMZSDKOUD_1__page-0001_gmcxvk.jpg",
  },
];

export const projects = [
  {
    title: "AgroTech AI",
    subtitle: "AI-Powered Precision Agriculture Platform",
    badge: "MCA Major Project",
    featured: true,
    description:
      "MCA Major Project delivering AI-driven crop recommendations, plant disease recognition, soil nutrient analysis, interactive soil lab mapping, automated irrigation & task reminders, and a Google Gemini agronomy assistant.",
    techStack: [
      "React",
      "Vite",
      "Express",
      "MongoDB Atlas",
      "Google Gemini AI",
      "Tailwind CSS",
      "Mapbox GL",
    ],
    image: agroTechImage,
    link: "https://agrotech-ai-xi.vercel.app",
    githubLink: "https://github.com/saipradeepvarry/AgroTech-AI",
  },
  {
    title: "tourism course",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1760075432/Screenshot_2025-10-10_111319_pdp0a9.png",
    link: "https://explorescompany.netlify.app/",
  },
  {
    title: "CommunionHub",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1760075738/Screenshot_2025-10-10_112508_wfavtx.png",
    link: "https://communionhub-indol.vercel.app/",
  },
  {
    title: "CollabTool",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1760348569/Screenshot_2025-10-13_151219_adqslx.png",
    link: "https://realtime-collaboration-tool-ltjh.vercel.app/",
  },
  {
    title: "ToDo's Application",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1733666164/Screenshot_2024-12-08_192547_wnhjln.png",
    link: "https://todosapp79.ccbp.tech/",
  },
  {
    title: "Nxt Trends",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1703017077/Screenshot_2023-12-20_014717_mxlbjo.png",
    link: "https://nxttrends799.ccbp.tech/products",
  },
  {
    title: "69 TRIPS",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1733664536/Screenshot_2024-12-08_185746_zvmiqr.png",
    link: "https://tripplannercompany.vercel.app/",
  },
  {
    title: "Text to Voice",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1733665926/Screenshot_2024-12-08_192136_anuys3.png",
    link: "https://texttovoicetask.ccbp.tech/",
  },
  {
    title: "Explores Company",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1733666909/Screenshot_2024-12-08_193810_zq0rmy.png",
    link: "https://explorecompany.netlify.app/",
  },
  {
    title: "Time Zone",
    image: "https://res.cloudinary.com/djlhr4ycg/image/upload/v1733667040/Screenshot_2024-12-08_194025_rjbjve.png",
    link: "https://time-zone-converter-jade.vercel.app/",
  },
];
