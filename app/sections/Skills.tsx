"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { skillsData } from "../data/skillsData";

export default function Skills() {
  return (
    <section id="skills" className="relative z-20 py-32 px-6">
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-white bg-clip-text text-transparent">
          Technical Skills
        </h2>

        <div className="mt-4 flex justify-center">
          <div className="h-[3px] w-24 rounded-full bg-gradient-to-r from-purple-400 to-white" />
        </div>
      </div>

      {/* Skill Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {skillsData.map((group) => (
          <motion.div
            key={group.title}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="
              rounded-3xl
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              p-8
            "
          >
            {/* Group title */}
            <h3 className="text-xl font-semibold mb-6 text-white">
              {group.title}
            </h3>

            {/* Skills grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
              {group.items.map((skill) => (
                <motion.div
                  key={skill.name}
                  whileHover={{ scale: 1.08 }}
                  className="
                    flex flex-col items-center justify-center
                    rounded-xl
                    bg-black/40
                    border border-white/10
                    p-4
                    text-sm text-gray-300
                  "
                >
                  <Image
                    src={skill.icon}
                    alt={skill.name}
                    width={36}
                    height={36}
                    className="mb-2"
                  />
                  {skill.name}
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
