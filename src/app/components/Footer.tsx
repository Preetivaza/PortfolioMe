"use client";
import React from "react";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#b48cd6]/20 backdrop-blur-lg border-t border-white/10">
      <div className="container max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left Side */}
          <div className="text-center md:text-left">
            <Link
              href="/"
              className="text-lg font-bold text-white hover:underline"
            >
              Preeti&apos;s Portfolio
            </Link>
            <p className="text-sm text-white/70 mt-2">
              Preeti Vaza. All rights reserved.
            </p>
          </div>

          {/* Right Side - Social Icons */}
          <div className="flex justify-center space-x-6 text-2xl text-white/80">
            <Link
              href="https://github.com/preetivaza"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors duration-300"
              aria-label="GitHub Profile"
            >
              <FaGithub />
            </Link>
            <Link
              href="https://linkedin.com/in/preetivaza"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors duration-300"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin />
            </Link>
            <Link
              href="mailto:preetivaza@gmail.com"
              className="hover:text-white transition-colors duration-300"
              aria-label="Email Contact"
            >
              <FaTwitter />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
