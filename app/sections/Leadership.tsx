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

const leadership: ExperienceItem[] = [
  {
    role: "WIE Chairperson",
    company: "IEEE Women in Engineering Society, BBDITM",
    duration: "2024 – Present",
    workType: "Leadership",
    location: "Lucknow, India",
    logo: "/icons/wie.jpeg",
    points: [
      "Leading Women in Engineering initiatives to promote inclusivity and leadership in technology.",
      "Organizing technical talks, mentorship sessions, and community-focused learning programs.",
      "Encouraging and mentoring female students to participate in engineering, research, and leadership roles.",
    ],
  },
  {
    role: "Secretary",
    company: "IEEE Student Branch, BBDITM",
    duration: "2024 – Present",
    workType: "Leadership",
    location: "Lucknow, India",
    logo: "/icons/ieee.png",
    points: [
      "Managing branch operations, official documentation, and internal communications.",
      "Coordinating planning and execution of technical, professional, and outreach events.",
      "Facilitating collaboration between core teams to ensure smooth functioning of the student branch.",
    ],
  },
  {
    role: "Technical Lead",
    company: "GDG On-Campus, BBDITM",
    duration: "2024 – 2025",
    workType: "Leadership",
    location: "Lucknow, India",
    logo: "/icons/gdg.png",
    points: [
      "Mentored 300+ peers in Android, Web Development, and problem-solving fundamentals.",
      "Led and executed 5+ technical events, workshops, and hands-on learning initiatives.",
      "Collaborated with core teams to design structured learning paths and community-driven programs.",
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
             Leadership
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
            <h3 className="text-2xl font-semibold text-white mt-20 mb-6">
                Leadership
            </h3>
            
  {leadership.map((exp, index) => (
    <motion.div
      id="leadership"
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
      <div className="
      rounded-3xl 
      bg-white/5 
      backdrop-blur-xl 
      border border-white/10 
      p-8 
      flex flex-col lg:flex-row 
      gap-6"
      >
        {/* Left */}
        <div className="flex-1">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center">
              <Image src={exp.logo} alt={exp.company} width={32} height={32} />
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white">
                {exp.role}
                <span className="ml-3 text-xs px-2 py-0.5 rounded-full bg-purple-400/10 text-purple-400">
                  Leadership
                </span>
              </h4>
              <p className="text-sm text-gray-300">{exp.company}</p>
              <p className="text-xs text-gray-400">{exp.location}</p>
            </div>
          </div>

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
