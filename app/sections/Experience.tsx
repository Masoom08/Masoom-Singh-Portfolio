"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type ExperienceItem = {
  role: string;
  company: string;
  duration: string;
  workType: string;
  location: string;
  offerLink?: string;
  points: string[];
  logo: string;
};

const experiences: ExperienceItem[] = [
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


export default function Experience() {
  return (
    <section className="relative z-20 py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-14">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-white bg-clip-text text-transparent">
            Experience 
          </h2>
          <div className="mt-4 flex justify-center">
            <div className="h-[3px] w-28 rounded-full bg-gradient-to-r from-purple-400 to-white" />
          </div>
        </div>

        <div className="relative flex gap-10">

          {/* Timeline line */}
          <div className="hidden md:flex flex-col items-center">
            <div className="w-[2px] h-full bg-gradient-to-b from-purple-400 to-purple-400/40" />
          </div>

          {/* Content */}
          <div className="flex-1 space-y-10">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Experience
            </h3>

            {experiences.map((exp, index) => (
  <motion.div
    id="experience"
    key={exp.role}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="relative"
  >
    {/* Timeline dot */}
    <span className="hidden md:block absolute -left-[54px] top-10 w-4 h-4 rounded-full bg-black border-4 border-purple-400" />

    {/* Card */}
    <div
      className="
        rounded-3xl
        bg-white/5
        backdrop-blur-xl
        border border-white/10
        p-8
        flex flex-col lg:flex-row
        gap-6
      "
    >
      {/* Left */}
      <div className="flex-1">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center">
            <Image
              src={exp.logo}
              alt={exp.company}
              width={32}
              height={32}
            />
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white">
              {exp.role}
              <span
                className="
                  ml-3
                  text-xs
                  px-2 py-0.5
                  rounded-full
                  bg-cyan-400/10
                  text-purple-400
                "
              >
                Internship
              </span>

              
            </h4>

            <p className="text-sm text-gray-300">{exp.company}</p>
            <p className="text-xs text-gray-400">
              {exp.location} · {exp.workType}
            </p>
          </div>
        </div>

        {/* Bullet Points */}
        <ul className="mt-4 space-y-2 text-sm text-gray-300">
          {exp.points.map((point, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-purple-400">•</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right */}
      <div className="lg:w-52 flex items-start justify-end">
        <p className="text-sm text-gray-400 whitespace-nowrap">
          {exp.duration}
        </p>
      </div>
    </div>
  </motion.div>
))}

          </div>
        </div>
      </div>
    </section>
  );
}
