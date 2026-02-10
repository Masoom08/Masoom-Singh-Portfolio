"use client";

import { useEffect, useState } from "react";

const roles = [
  "Software Engineer",
  "Full Stack Developer",
  "AIML Enthusiast",
  "Mobile Application Developer",
];

export default function TypingGradientText() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && charIndex < currentRole.length) {
      timeout = setTimeout(() => {
        setText(currentRole.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 80);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setText(currentRole.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, 50);
    } else if (!isDeleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1200);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
  <div
    className="
      max-w-xl
      mx-auto md:mx-0
      text-center md:text-left
      mt-2
    "
  >
    <span
      className="
        block
        text-5xl md:text-6xl
        font-extrabold
        leading-tight
        bg-gradient-to-r 
        from-purple-400 
        to-white
        bg-clip-text 
        text-transparent
        break-words
      "
    >
      {text}
      <span className="text-white">|</span>
    </span>
  </div>
);
}
