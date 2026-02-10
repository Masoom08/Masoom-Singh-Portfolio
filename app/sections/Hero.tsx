"use client";

import { motion } from "framer-motion";
import Avatar3D from "../components/Avatar3D";
import TypingGradientText from "../components/TypingGradientText";

export default function Hero() {
  return (
    <section id="hero" className="relative z-10 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full px-6">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-12 items-center">
          
          {/* LEFT: Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center md:justify-start"
          >
            <Avatar3D />
          </motion.div>

          {/* RIGHT: Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left"
          >
            <h1 className="text-3xl md:text-4xl font-semibold text-white">
              Hi, I’m <span className="text-purple-400">Masoom</span>
            </h1>

            
             <div className="mt-4">
                <TypingGradientText />
             </div>
            
            {/* Subtitle */}
            <p className="mt-4 text-gray-300 text-lg">
                A passionate Full Stack Developer from India.
            </p>

            {/* Divider line */}
            <div className="mt-6 flex justify-center md:justify-start">
                <div className="h-[2px] w-24 bg-gradient-to-r from-purple-400 to-white rounded-full" />
            </div>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              
              {/* Resume */}
              <a
                href="https://drive.google.com/file/d/1zhAyHLb6einOn9F8WtTJqF4tJJ7HWg5C/view?usp=sharing"
                className="
                  px-6 py-3 rounded-xl
                  bg-purple-600 text-white
                  hover:bg-purple-700
                  transition
                  font-medium
                "
              >
                Download Resume
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/masoom08"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  px-6 py-3 rounded-xl
                  bg-white text-black
                  hover:bg-gray-200
                  transition
                  font-medium
                "
              >
                GitHub
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/masoom-singh-316b9b263/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  px-6 py-3 rounded-xl
                  bg-white text-black
                  hover:bg-gray-200
                  transition
                  font-medium
                "
              >
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
