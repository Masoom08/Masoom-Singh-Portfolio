import { ExperienceItem} from "../types/experienceType"

export const experiences: ExperienceItem[] = [
  {
    role: "Full Stack Intern",
    company: "3i Consulting Private Limited",
    duration: "August 2025 – Present",
    workType: "Hybrid",
    location: "India",
    offerLink: "#",
    logo: "/icons/i.jpeg",
    points: [
      "Built REST APIs using Node.js, Express, and Sequelize with rate limiting, JWT authentication, and caching, improving backend performance by 30% and reducing database load.",
      "Integrated backend APIs into React Native UI, ensuring seamless data flow and secure communication.",
      "Managed AWS infrastructure (RDS, EC2, S3) and optimized deployment workflows, accelerating deployments by 25%.",
      "Designed and validated database schemas using Joi, MySQL Workbench, and phpMyAdmin, improving system reliability by 20% and enhancing observability with logging and metrics.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Civic Craft Solutions",
    duration: "June 2025 – August 2025",
    workType: "On-Site",
    location: "India",
    offerLink: "#",
    logo: "/icons/civic.svg",
    points: [
      "Developed responsive interfaces using React.js and React Native and built/tested REST APIs with Node.js and Postman.",
      "Resolved frontend bugs and version-controlled all modules using Git/GitHub, improving feature stability by 30% on an AWS-hosted project management platform.",
      "Built and debugged frontend modules for the Arunachal Pradesh cultural portal using Next.js.",
      "Strengthened Next.js proficiency from 20% to 60% and improved debugging skills by 30% through hands-on testing and issue resolution.",
    ],
  },
  {
    role: "Android Developer Intern",
    company: "SpacECE India Foundation",
    duration: "March 2025 – June 2025",
    workType: "Remote",
    location: "India",
    offerLink: "#",
    logo: "/icons/space.jpg",
    points: [
      "Built Early Childhood Education mobile apps using Flutter and native Kotlin following Clean MVVM architecture.",
      "Separated UI, business logic, and backend integration, improving maintainability by 40% and reducing regression issues.",
      "Integrated Firebase services and REST APIs, reducing UI load time by 30%.",
      "Optimized UI rendering and state management, improving overall app performance by 30%.",
    ],
  },
];