"use client";

import { motion } from "framer-motion";

const TECHS = ["React", "Next.js", "TypeScript", "Tailwind", "Node.js", "Figma"];

export default function Marquee() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.2 }}
      className="border-t border-b border-gray-800 py-6 overflow-hidden whitespace-nowrap mt-24 -mx-12"
    >
      <div className="inline-flex gap-12 animate-scroll-x">
        {[...TECHS, ...TECHS].map((tech, index) => (
          <span
            key={index}
            className="font-(family-name:--font-fraunces) text-5xl italic font-light flex items-center gap-12"
          >
            {tech}
            <span className="text-[#d4ff3c] not-italic">✦</span>
          </span>
        ))}
      </div>
    </motion.div>
  );
}