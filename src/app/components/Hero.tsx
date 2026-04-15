"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiDownload, FiMail, FiLinkedin, FiGithub } from "react-icons/fi";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut", delay },
});

const BackgroundAnimation = () => (
  <div 
    className="absolute inset-0 z-0 overflow-hidden pointer-events-none" 
    style={{ backgroundColor: "#0B0F19" }}
  >
    <motion.div
      animate={{
        x: [0, 40, 0],
        y: [0, -40, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full blur-[120px]"
      style={{ background: "rgba(37, 99, 235, 0.04)" }}
    />
    <motion.div
      animate={{
        x: [0, -40, 0],
        y: [0, 40, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-[10%] right-[20%] w-[600px] h-[600px] rounded-full blur-[150px]"
      style={{ background: "rgba(99, 102, 241, 0.04)" }}
    />
  </div>
);

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden"
    >
      <BackgroundAnimation />

      <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl w-full">

        {/* Hello, I'm */}
        <motion.p
          {...fadeUp(0)}
          style={{ color: "#9CA3AF" }}
          className="text-lg tracking-widest uppercase font-medium mt-8"
        >
          Hello, I&apos;m
        </motion.p>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.1)}
          style={{ color: "#F9FAFB" }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-none"
        >
          Preeti Vaza
        </motion.h1>

        {/* Role */}
        <motion.p
          {...fadeUp(0.2)}
          style={{ color: "#9CA3AF" }}
          className="text-lg sm:text-xl font-normal tracking-wide"
        >
          Software Engineer &nbsp;•&nbsp; MERN Stack Developer
        </motion.p>

        {/* Divider */}
        <motion.div
          {...fadeUp(0.50)}
          style={{ backgroundColor: "#1F2937" }}
          className="w-25 h-px my-2"
        />

        {/* Tagline */}
        <motion.p
          {...fadeUp(0.3)}
          style={{ color: "#9CA3AF" }}
          className="text-sm sm:text-lg leading-relaxed max-w-2xl px-4"
        >
          Passionate about developing modern web applications with clean structure and scalable design. 
          I enjoy solving real-world problems and continuously improving my development skills.
        </motion.p>

        {/* Buttons */}
        <motion.div
          {...fadeUp(0.4)}
          className="flex items-center gap-4 mt-6 flex-wrap justify-center"
        >
          <Link
            href="/CV_Preeti.pdf"
            className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white text-sm transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "#2563EB" }}
          >
            <FiDownload className="text-base" />
            Resume
          </Link>
          <Link
            href="#projects"
            className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all hover:bg-white/5 active:scale-95"
            style={{
              border: "1px solid #374151",
              color: "#D1D5DB",
            }}
          >
            View Projects
          </Link>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          {...fadeUp(0.5)}
          className="flex items-center gap-6 mt-8"
        >
          <Link
            href="https://github.com/Preetivaza"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            className="transition-colors hover:text-white"
            style={{ color: "#6B7280" }}
          >
            <FiGithub className="w-5 h-5" />
          </Link>
          <Link
            href="https://www.linkedin.com/in/vazapreeti3015/"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            className="transition-colors hover:text-white"
            style={{ color: "#6B7280" }}
          >
            <FiLinkedin className="w-5 h-5" />
          </Link>
          <Link
            href="mailto:preetivaza@gmail.com"
            title="Email"
            className="transition-colors hover:text-white"
            style={{ color: "#6B7280" }}
          >
            <FiMail className="w-5 h-5" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
