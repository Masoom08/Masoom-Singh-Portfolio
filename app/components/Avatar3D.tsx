"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Avatar() {
  return (
    <motion.div
      className="
        relative
        w-64 h-64
        md:w-80 md:h-80
        lg:w-96 lg:h-96
        mx-auto
      "
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <Image
        src="/gemini.png"
        alt="Masoom Avatar"
        fill
        className=" object-contain"
        priority
      />
    </motion.div>
  );
}
