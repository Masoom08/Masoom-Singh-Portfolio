"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

type Certification = {
  title: string;
  issuer: string;
  issued: string;
  image: string;
  link?: string;
};

const certificationsData: Certification[] = [
  {
    title: "Introduction to Generative AI – Art of the Possible",
    issuer: "Amazon Web Services (AWS)",
    issued: "Issued November 2025",
    image: "/certificates/gen-ai.png",
  },
  {
    title: "Mastering Kotlin for Android Development",
    issuer: "Infosys Springboard",
    issued: "Issued February 2025",
    image: "/certificates/infosys-kotlin.png",
  },
  {
    title: "Postman API Fundamentals Student Expert",
    issuer: "Canvas Credentials (Badgr)",
    issued: "Issued November 2023",
    image: "/certificates/postman.png",
  },
  {
    title: "Python Programming",
    issuer: "YBI Foundation",
    issued: "Issued September 2023",
    image: "/certificates/python.png",
  },
  {
    title: "Career Counseling Program",
    issuer: "AWS User Groups (DevTown)",
    issued: "Issued May 2023",
    image: "/certificates/devtownaws.png",
  },
  {
    title: "Machine Learning & AI Program",
    issuer: "Entrepreneurship Cell, IIT Bhubaneswar (RineX)",
    issued: "Issued January 2023",
    image: "/certificates/rinex.png",
  },
];

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="relative z-20 py-32 px-6">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
      
        {/* ===== Heading ===== */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-white bg-clip-text text-transparent">
            Certifications
          </h2>

          <div className="mt-4 flex justify-center">
            <div className="h-[3px] w-24 rounded-full bg-gradient-to-r from-purple-400 to-white" />
          </div>
        </div>

        {/* ===== Grid ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {certificationsData.map((cert) => (
            <motion.div
              key={cert.title}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
              className="
                rounded-3xl
                bg-white/5
                backdrop-blur-xl
                border border-white/10
                p-6
                flex gap-4
              "
            >
              {/* LEFT: Image */}
              <div className="w-44 h-28 shrink-0 rounded-xl overflow-hidden bg-black/40 border border-white/10">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  width={320}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* RIGHT: Details */}
              <div className="flex flex-col flex-1 text-right">
                <h3 className="text-sm font-semibold leading-snug text-white">
                  {cert.title}
                </h3>

                <p className="mt-2 text-sm text-gray-300">
                  {cert.issuer}
                </p>

                <p className="text-xs text-gray-400">
                  {cert.issued}
                </p>

                {/* Subtle utility action */}
                <div className="mt-auto flex justify-end">
                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 250, damping: 22 }}
                    className="
                      inline-flex items-center
                      rounded-md
                      border border-white/10
                      bg-black/30
                      px-3 py-1.5
                      text-xs text-gray-400
                      hover:text-white
                      hover:border-purple-400/30
                      transition-colors
                    "
                  >
                    View Certificate
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
      </div>
      </div>
    </section>
  );
};

export default Certifications;
