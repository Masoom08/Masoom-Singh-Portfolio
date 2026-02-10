"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      className="relative z-20 py-32 px-6"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div
        className="
          max-w-6xl mx-auto
          rounded-3xl
          bg-white/5
          backdrop-blur-xl
          border border-white/10
          px-8 md:px-12 py-12
          text-center
        "
      >
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-white bg-clip-text text-transparent">
          About Me
        </h2>

        {/* Divider */}
        <div className="mt-4 mb-8 flex justify-center">
          <div className="h-[3px] w-20 rounded-full bg-gradient-to-r from-purple-400 to-white" />
        </div>

        {/* Content */}
        <div className="space-y-6 text-gray-300 leading-relaxed text-[17px]">
          <p>
            Hi! I’m <span className="text-white font-semibold">Masoom Singh</span>,
            a passionate Full Stack Developer who loves writing clean, modular,
            and reusable code that reflects clarity of thought and strong design
            principles. I deeply value building systems that are both scalable and elegant —
            from crafting seamless interfaces to designing robust backend
            architectures. 
            </p>
            <p>I focus on maintaining best practices, leveraging concepts like OOP,
            system design, and architectural planning to ensure every project has a strong foundation.
            Before diving into development, I invest time in
            understanding logic, structure, and flow through architecture
            diagrams, database schemas, and efficient API layers that make future development effortless.
          </p>

          <p>
            I enjoy working with cloud platforms, authentication systems, virtual
            machines, and storage solutions, while also ensuring pixel-perfect
            UI and smooth user experiences. My work spans across websites,
             web applications, and mobile apps, blending creativity with 
             performance and precision.
          </p>

          <p>
            Every project I take on is an opportunity to think critically,
            design thoughtfully, and code responsibly — because great development
            isn’t just about building software, it’s about building it right.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
