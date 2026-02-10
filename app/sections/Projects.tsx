"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { projectsData } from "../data/projectData";

const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative z-20 py-32 px-6 scroll-mt-24"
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
            key={project.title}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden flex flex-col"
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
              <h3 className="text-lg font-semibold text-white">
                {project.title}
              </h3>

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

                {project.liveLink && (
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center rounded-lg px-4 py-2 text-sm bg-gradient-to-r from-purple-400 to-white text-black font-medium"
                  >
                    View Live ↗
                  </motion.a>
                )}

                {project.repoLink && (
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    href={project.repoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center rounded-lg px-4 py-2 text-sm border border-white/10 bg-black/40 text-gray-300 hover:text-white hover:border-purple-400/40 transition-colors"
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
