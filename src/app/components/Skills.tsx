"use client";
import React, { useEffect, useRef, useState } from "react";
import { FaCode, FaLaptopCode } from "react-icons/fa";

export default function Skills() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const skillSections = [
    {
      title: "Frontend",
      icon: <FaCode className="h-8 w-8 text-[#b48cd6] mb-4" />,
      skills: [
        { name: "React / Next.js", percent: 70 },
        { name: "TypeScript", percent: 60 },
        { name: "Tailwind CSS", percent: 65 },
        { name: "HTML5 / CSS", percent: 95 },
      ],
    },
    {
      title: "Backend",
      icon: <FaLaptopCode className="h-8 w-8 text-[#b48cd6] mb-4" />,
      skills: [
        { name: "Node.js", percent: 85 },
        { name: "Express", percent: 80 },
        { name: "PHP", percent: 70 },
        { name: "Next.js", percent: 75 },
      ],
    },
    {
      title: "Database & Tools",
      icon: <FaCode className="h-8 w-8 text-[#b48cd6] mb-4" />,
      skills: [
        { name: "Git / GitHub", percent: 80 },
        { name: "MySQL", percent: 85 },
        { name: "Firebase", percent: 70 },
        { name: "CI/CD", percent: 60 },
      ],
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); // trigger once
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="mb-16 scroll-mt-20">
      <h2 className="text-4xl font-semibold mb-8 text-center text-[#b48cd6]">
        Skills
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillSections.map((section, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-[#1a1a2e]/90 backdrop-blur-md p-6 rounded-lg shadow-md hover:shadow-[0_0_20px_#b48cd6] hover:scale-[1.03] transition-all duration-300"
          >
            {section.icon}
            <h3 className="text-xl font-semibold mb-4 text-[#b48cd6]">
              {section.title}
            </h3>
            <ul className="space-y-4">
              {section.skills.map((skill, i) => (
                <li key={i}>
                  <div className="flex justify-between text-sm text-white/70 mb-1">
                    <span>{skill.name}</span>
                    <span>{skill.percent}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded">
                    <div
                      className="h-full bg-white/70 rounded transition-all duration-1000"
                      style={{
                        width: inView ? `${skill.percent}%` : "0%",
                      }}
                    ></div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
