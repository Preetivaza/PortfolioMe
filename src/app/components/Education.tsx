"use client";
import React from "react";
import { FaGraduationCap } from "react-icons/fa";

export default function Education() {
  const educationItems = [
    {
      title: "Bachelor of Engineering in Computer Science",
      place: "VGEC, 2024–2027",
      desc: "Focused on Software Engineering and Web Development, with continuous improvement through real-world projects and collaboration.",
    },
    {
      title: "Diploma in Computer",
      place: "A.V.Parekh Technical Institute, Rajkot",
      desc: "2021 - 2024. With a 9.60 CGPA.",
    },
    {
      title: "Secondary Education - 10th",
      place: "Gangotri International School, Gondal",
      desc: "2021. Achieved 98.99 PR.",
    },
  ];

  return (
    <section id="education" className="mb-16 ">
      <h2 className="text-4xl font-semibold mb-20 text-center text-[#b48cd6]">
        Education
      </h2>

      <div className="flex flex-col gap-12 max-w-3xl mx-auto relative">
        {educationItems.map((item, i) => (
          <div
            key={i}
            className="relative bg-white dark:bg-[#1a1a2e]/90 backdrop-blur-md p-8 rounded-xl shadow-lg hover:shadow-[0_0_20px_#b48cd6] hover:scale-[1.03] transition-all duration-300"
          >
            {/* Icon */}
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-[#b48cd6] text-white p-3 rounded-full shadow-md">
              <FaGraduationCap className="text-xl" />
            </div>

            <h3 className="text-xl font-semibold mb-2 text-center mt-6 text-[#b48cd6]">
              {item.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-2">
              {item.place}
            </p>
            <p className="text-gray-700 dark:text-gray-300 text-center">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
