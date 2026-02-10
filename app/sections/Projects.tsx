"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveLink?: string;
  repoLink?: string;
};

const projectsData: Project[] = [
  {
    title: "HealthMate – AI Wellness Platform",
    description:
      "Full-stack AI wellness platform with MERN + FastAPI microservices, JWT auth, and RAG-based symptom checker.",
    image: "/projects/healthmate.png",
    tags: ["React", "Node.js", "Express", "MongoDB", "FastAPI", "RAG"],
    liveLink: "https://health-mate-six-eta.vercel.app/",
    repoLink: "https://github.com/Masoom08/HealthMate",
  },
  {
    title: "EasyFood – Food Ordering App",
    description:
      "Food ordering frontend with category-based browsing, cart flow, and responsive UI.",
    image: "/projects/easyfood.png",
    tags: ["React", "CSS", "REST API"],
    liveLink: "https://easy-food-frontend.vercel.app/",
    repoLink: "https://github.com/Masoom08/EasyFood",
  },
  {
    title: "Clean Skin – Skincare Tracker",
    description:
      "Minimal skincare routine tracker with clean UI and responsive design.",
    image: "/projects/cleanskin.png",
    tags: ["Next.js", "React", "CSS"],
    liveLink: "https://clean-skin.vercel.app/",
    repoLink: "https://github.com/Masoom08/clean-skin",
  },
  {
    title: "E-commerce Website",
    description:
      "A modern e-commerce website for seamless clothing shopping, featuring product categories, secure checkout, and personalized experience.",
    image: "/projects/ecommerce.png",
    tags: ["E-commerce", "Web", "Frontend"],
    liveLink: "https://ecommerce-eight-ashen-92.vercel.app/",
    repoLink: "https://github.com/Masoom08/Ecommerce",
  },
  {
    title: "Indigenous Affairs – Arunachal Pradesh",
    description:
      "A digital platform designed to streamline tribal welfare operations, manage community data, and improve accessibility to government initiatives in Arunachal Pradesh.",
    image: "/projects/arunanchal.png",
    tags: ["Government", "Web Platform", "Public Service"],
    liveLink: "https://indigenous.arunachal.gov.in/",
  },
  {
    title: "UP Sanskriti App",
    description:
      "A cultural mobile application promoting the heritage and art of Uttar Pradesh, featuring event listings, artist showcases, and state cultural updates.",
    image: "/projects/upsanskriti.png",
    tags: ["Mobile App", "Culture", "Government"],
    liveLink: "https://app.upsanskriti.com/",
  },
  {
    title: "BIDA Mart – Property Management System",
    description:
      "A comprehensive property management solution enabling administrators and tenants to manage listings, leases, payments, and maintenance requests efficiently.",
    image: "/projects/pms.png",
    tags: ["Property Tech", "Admin Panel", "Web App"],
    liveLink: "https://property.bidabhadohi.com/",
  },
  
  {
    title: "Sabji Mandi",
    description:
      "An app for buying fresh vegetables and fruits, connecting users to local vendors with delivery and discounts.",
    image: "/projects/veg.png",
    tags: ["Android", "E-commerce", "Local Vendors"],
    repoLink: "https://github.com/Masoom08/SabjMandi",
  },
  {
    title: "Hope Job",
    description:
      "A job hiring app that connects job seekers with employers featuring job listings, role-based registration, and application tracking.",
    image: "/projects/hope.png",
    tags: ["Android", "Hiring Platform", "Firebase"],
    repoLink: "https://github.com/Masoom08/Hope",
  },
  // {
  //   title: "Video Chat Application",
  //   description:
  //     "A real-time video chat application supporting video calls, messaging, screen sharing, and secure communication.",
  //   image: "/projects/video.png",
  //   tags: ["WebRTC", "Real-time", "Communication"],
  //   repoLink: "https://github.com/Masoom08/Video-Chat",
  // },
  
  // {
  //   title: "Gemini Chat Bot",
  //   description:
  //     "An AI-driven conversational chatbot designed to provide personalized assistance, automate tasks, and engage users interactively.",
  //   image: "/projects/chat-bot.png",
  //   tags: ["AI", "Chatbot", "LLM"],
  //   repoLink: "https://github.com/Masoom08/Gemini",
  // },
  {
    title: "Emotion Detector",
    description:
      "AI-powered application that detects emotions from images by analyzing facial expressions such as happiness, sadness, and anger.",
    image: "/projects/emotion.png",
    tags: ["AI", "Machine Learning", "Computer Vision"],
    repoLink: "https://github.com/Masoom08/Emotion-Detection",
  },
  
  {
    title: "Fitness App",
    description:
      "A Flutter-based fitness app for workout tracking, goal setting, and personalized exercise plans with real-time progress monitoring.",
    image: "/projects/fitness.png",
    tags: ["Flutter", "Fitness", "Mobile App"],
    repoLink: "https://github.com/Masoom08/fitness",
  },
];


const Projects: React.FC = () => {
  return (
    <section
      id="education"
      className="relative z-20 py-32 px-6"
    >
      
      {/* ===== Heading ===== */}
      <div className="text-center mb-6">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-white bg-clip-text text-transparent">
          Projects
        </h2>

        <div className="mt-4 flex justify-center">
          <div className="h-[3px] w-24 rounded-full bg-gradient-to-r from-purple-400 to-white" />
        </div>
      </div>

      <p className="text-center text-sm text-gray-400 mb-14">
        Live links for each project will be uploaded soon.
      </p>

      {/* ===== Grid ===== */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projectsData.map((project) => (
          <motion.div
          id ="projects"
            key={project.title}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="
              rounded-3xl
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              overflow-hidden
              flex flex-col
            "
          >
            {/* Image */}
            <div className="relative h-48 bg-black/40">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-lg font-semibold text-white">{project.title}</h3>

              <p className="mt-2 text-sm text-gray-300">
                {project.description}
              </p>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full bg-black/40 border border-white/10 text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="mt-6 flex gap-3">
  {/* Live link – render ONLY if exists */}
  {project.liveLink && (
    <motion.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      href={project.liveLink}
      target="_blank"
      rel="noopener noreferrer"
      className="
        flex-1
        text-center
        rounded-lg
        px-4 py-2
        text-sm
        bg-gradient-to-r from-purple-400 to-white
        text-black
        font-medium
      "
    >
      View Live ↗
    </motion.a>
  )}

  {/* Repo link – render ONLY if exists */}
  {project.repoLink && (
    <motion.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      href={project.repoLink}
      target="_blank"
      rel="noopener noreferrer"
      className="
        flex-1
        text-center
        rounded-lg
        px-4 py-2
        text-sm
        border border-white/10
        bg-black/40
        text-gray-300
        hover:text-white
        hover:border-purple-400/40
        transition-colors
      "
    >
      View Project ↗
    </motion.a>
  )}
</div>

            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
