"use client";
import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaJs,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiTypescript,
  SiFirebase,
  SiNextdotjs,
} from "react-icons/si";

export default function About() {
  return (
    <section className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center justify-center px-6 md:px-20 py-16">
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-bold text-[#b48cd6] mb-6 text-center">
        About Me
      </h1>

      {/* Profile Photo */}
      <div className="w-36 h-36 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-[#b48cd6] shadow-lg mb-6">
        <img
          src="/your-photo.jpg" // <-- Replace with your actual image path
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>


      {/* Short Bio */}
      <p className="text-center text-lg md:text-xl max-w-3xl text-white/80 mb-10 leading-relaxed">
        I'm a passionate{" "}
        <span className="text-[#b48cd6] font-semibold">
          Full Stack Developer
        </span>{" "}
        with a strong foundation in both frontend and backend technologies. I
        love building modern, responsive, and scalable web applications that
        make an impact.
      </p>

      {/* Tech Stack Section */}
      <div className="p-6 md:p-10 rounded-xl max-w-5xl w-full">
        <h2 className="text-2xl font-semibold text-[#b48cd6] text-center mb-2"></h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-10 gap-20 place-items-center text-white text-sm">
          {[
            { icon: <FaReact />, label: "React", color: "#61DBFB" },
            { icon: <SiNextdotjs />, label: "Next.js", color: "#fff" },
            { icon: <FaNodeJs />, label: "Node.js", color: "#3C873A" },
            { icon: <SiExpress />, label: "Express.js", color: "#999999" },
            { icon: <SiMongodb />, label: "MongoDB", color: "#4DB33D" },
            { icon: <FaHtml5 />, label: "HTML5", color: "#e34c26" },
            { icon: <FaCss3Alt />, label: "CSS3", color: "#264de4" },
            { icon: <FaJs />, label: "JavaScript", color: "#f0db4f" },

            { icon: <SiTailwindcss />, label: "Tailwind", color: "#38BDF8" },

            { icon: <FaGithub />, label: "GitHub", color: "#fff" },
          ].map((tech, i) => (
            <div
              key={i}
              className="flex flex-col items-center group transition-all duration-300"
            >
              <div
                className="w-16 h-16 flex items-center justify-center rounded-full border-2 border-[#b48cd6] text-2xl group-hover:scale-110 transition-all duration-300"
                style={{ color: tech.color }}
              >
                {tech.icon}
              </div>
              <span className="mt-2 text-xs text-white/80">{tech.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
