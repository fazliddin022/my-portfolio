"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="font-(family-name:--font-jetbrains) text-sm text-gray-400 uppercase tracking-widest mb-8"
      >
        ◉ Frontend Developer · Based in Tashkent
      </motion.p>

      <h1 className="font-(family-name:--font-fraunces) text-5xl md:text-7xl lg:text-8xl font-light leading-none">
        <motion.span
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="block"
        >
          Designer
        </motion.span>
        <motion.span
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="block italic text-[#d4ff3c]"
        >
          who builds
        </motion.span>
        <motion.span
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="block"
        >
          for the web.
        </motion.span>
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="text-xl text-gray-400 mt-12 max-w-xl"
      >
        I craft fast, beautiful, and functional interfaces that people love to use. Specializing in React and Next.js.
      </motion.p>
    </>
  );
}