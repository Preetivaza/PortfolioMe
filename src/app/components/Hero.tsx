"use client";
import React from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/utils/animation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen pt-2 flex items-center px-8 md:px-32 overflow-hidden"
    >
      {/* ✅ Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat brightness-75 z-0"
        style={{ backgroundImage: "url('/bg.jpg')" }}
      />

      {/* Main Content Container - Grid Layout */}
      <div className="relative z-2 w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left Side - Text Content */}
        <div className="flex items-start">
          {/* 🎯 Purple Line and Dot */}
          <div className="hidden md:flex flex-col items-center mr-6 mt-1">
            <div className="w-6 h-6 rounded-full bg-[#a678c9] shadow-md" />
            <div className="w-[4px] h-[200px] bg-gradient-to-b from-[#b48cd6] to-transparent" />
          </div>

          {/* ✨ Main Text */}
          <div>
            <motion.h1
              {...fadeInUp}
              transition={{ delay: 0.2 }}
              className="text-white text-4xl md:text-6xl lg:text-7xl font-bold"
            >
              Hi, I&apos;m <span className="text-[#b48cd6]">Preeti Vaza</span>
            </motion.h1>

            <motion.p
              {...fadeInUp}
              transition={{ delay: 0.4 }}
              className="mt-4 text-xl md:text-2xl text-white/80"
            >
              Frontend | Backend Web Developer
            </motion.p>

            <p className="text-gray-300 text-base md:text-lg mt-6 max-w-xl">
              Building elegant and user-centric web solutions using the latest
              technologies.
            </p>
          </div>
        </div>

        {/* Right Side - Profile Photo */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex justify-center md:justify-end"
        >
          <div className="relative">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#b48cd6] to-[#7c3aed] blur-2xl opacity-50 animate-pulse" />
            
            {/* Profile image container */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-[#b48cd6] shadow-2xl shadow-purple-500/50">
              <Image
                src="/preeti.jpeg"
                alt="Preeti Vaza Profile"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>

     

      {/* 🔗 Social Icons and CV Button at Bottom Center */}
      <div className="absolute bottom-10 left-89 transform -translate-x-1/2 flex flex-col items-center gap-6 z-10">
        {/* Social Icons */}
        <div className="flex gap-6 mt-10 z-10">
          {[
            {
              icon: <FaEnvelope />,
              link: "mailto:preetivaza@gmail.com",
            },
            {
              icon: <FaGithub />,
              link: "https://github.com/preetivaza",
            },
            {
              icon: <FaLinkedin />,
              link: "https://linkedin.com/in/preetivaza",
            },
          ].map(({ icon, link }, idx) => (
            <Link
              key={idx}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center bg-[#1e3a8a] rounded-full text-white text-2xl hover:bg-[#b48cd6] transition-all"
            >
              {icon}
            </Link>
          ))}
        </div>

        {/* 📄 Download CV */}
        <motion.a
          href="/CV_Preeti.pdf"
          download
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-[#b48cd6] text-white px-6 py-3 rounded-lg text-lg font-semibold shadow-lg hover:shadow-purple-400 hover:scale-105 transition-all"
        >
          Download CV
        </motion.a>
      </div>

      {/* 🌀 Background Decoration */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
        <svg
          className="w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="bg-lines"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 0 0 L 10 0"
                stroke="#fff"
                strokeWidth="0.5"
                opacity="0.2"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#bg-lines)" />
        </svg>
      </div>
    </section>
  );
}
