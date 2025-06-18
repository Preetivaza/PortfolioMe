
"use client";
import React from "react";
import { FaCode, FaLaptopCode, FaGraduationCap } from "react-icons/fa";

export default function About() {
  return (
    <div className="container max-w-7xl mx-auto py-20 px-4">
      {/* Section Title */}
      <h1 className="text-4xl font-bold mb-12 text-center text-[#b48cd6]">
        About Me
      </h1>
      {/* Bio Section */}
      <section className="mb-16">
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto text-center">
          I&apos;m a passionate Full Stack Developer with expertise in building
          modern web applications. With a strong foundation in both frontend and
          backend technologies, I create seamless user experiences and robust
          server-side solutions.
        </p>
      </section>
      {/* Skills Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-semibold mb-8 text-center text-[#b48cd6]">
          Skills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Frontend",
              icon: <FaCode className="h-8 w-8 text-[#b48cd6] mb-4" />,
              skills: [
                { name: "React / Next.js", percent: 90 },
                { name: "TypeScript", percent: 80 },
                { name: "Tailwind CSS", percent: 85 },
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
                { name: "Git / GitHub", percent: 90 },
                { name: "MySQL", percent: 80 },
                { name: "Firebase", percent: 75 },
                { name: "CI/CD", percent: 60 },
              ],
            },
          ].map((section, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-[#1a1a2e]/90 backdrop-blur-md p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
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
                        className="h-full bg-white/70 rounded transition-all duration-500"
                        style={{ width: `${skill.percent}%` }}
                      ></div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      {/* <section className="mb-16">
        <h2 className="text-3xl font-semibold mb-10 text-center text-[#b48cd6]">
          Experiences
        </h2>

        <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
          <div className="flex-1 bg-white dark:bg-[#1a1a2e]/90 backdrop-blur-md p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-[1.03] transition-all duration-300">
            <h3 className="text-xl font-semibold mb-2 text-[#b48cd6]">
              Computer Networking - Training
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              NSIC, 2022
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
              <li>
                Hands-on training on networking fundamentals including TCP/IP,
                LAN/WAN, and subnetting.
              </li>
              <li>
                Practiced with <strong>Cisco Packet Tracer</strong> for
                real-world simulations.
              </li>
            </ul>
          </div>

          <div className="flex-1 bg-white dark:bg-[#1a1a2e]/90 backdrop-blur-md p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-[1.03] transition-all duration-300">
            <h3 className="text-xl font-semibold mb-2 text-[#b48cd6]">
              Android Developer Intern
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              STYPIX, 2023
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
              <li>
                Built and optimized UI using <strong>XML</strong>.
              </li>
              <li>
                Used <strong>Firebase Authentication</strong> for login.
              </li>
              <li>Engaged in production-level code reviews.</li>
            </ul>
          </div>
        </div>
      </section> */}

      {/* Experience Section */}
      <section className="mb-16 relative">
        <h2 className="text-3xl font-semibold mb-16 text-center text-[#b48cd6]">
          Experiences
        </h2>

        {/* Vertical Line */}

        {/* Cards */}
        <div className="flex flex-col gap-20 relative z-10">
          {/* right card */}
          <div className="flex justify-end relative">
            <div className="w-full md:w-1/2 relative px-6 md:px-0">
              <div className="bg-white dark:bg-[#1a1a2e]/90 p-4 rounded-lg shadow-md hover:shadow-xl hover:scale-[1.03] transition-all duration-300">
                <h3 className="text-xl font-semibold mb-4 text-[#b48cd6] ml-2">
                  Computer Networking - Training
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 ml-2">
                  NSIC, 2022
                </p>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 ml-2">
                  <li>
                    Hands-on training on networking fundamentals including
                    TCP/IP, LAN/WAN, &nbsp;&nbsp;subnetting.
                  </li>
                  <li>
                    Practiced with <strong>Cisco Packet Tracer</strong> for
                    real-world simulations.
                  </li>
                </ul>
              </div>

              {/* Dot */}
              <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 w-6 h-6 bg-[#b48cd6] rounded-full border-4 border-white dark:border-[#1a1a2e]"></div>
            </div>
            <div className="w-1/2 hidden md:block"></div>
          </div>

          {/* Left Card */}
          <div className="flex justify-start relative">
            <div className="w-1/2 hidden md:block"></div>
            <div className="w-full md:w-1/2 relative px-4 md:px-0">
              <div className="bg-white dark:bg-[#1a1a2e]/90 p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-[1.03] transition-all duration-300">
                <h3 className="text-xl font-semibold mb-2 text-[#b48cd6] ml-2">
                  Android Developer Intern
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 ml-2">
                  STYPIX, 2023
                </p>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 ml-2">
                  <li>
                    Built and optimized UI using <strong>XML</strong>.
                  </li>
                  <li>
                    Used <strong>Firebase Authentication</strong> for login.
                  </li>
                  <li>Engaged in production-level code reviews.</li>
                </ul>
              </div>

              {/* Dot */}
              <div className="absolute top-1/2 -left-4 transform -translate-y-1/2 w-6 h-6 bg-[#b48cd6] rounded-full border-4 border-white dark:border-[#1a1a2e]"></div>
            </div>
          </div>

          <div className="flex justify-end relative">
            <div className="w-full md:w-1/2 relative px-6 md:px-0">
              <div className="bg-white dark:bg-[#1a1a2e]/90 p-4 rounded-lg shadow-md hover:shadow-xl hover:scale-[1.03] transition-all duration-300">
                <h3 className="text-xl font-semibold mb-4 text-[#b48cd6] ml-2">
                  Web Development Intern
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 ml-2">
                  CODSOFT, 2024
                </p>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2 ml-2">
                  <li>
                    Designed and improved user interfaces using{" "}
                    <strong>HTML/CSS/JS and React JS </strong>.
                  </li>
                  <li>
                    Implemented <strong>Firebase Authentication</strong> for
                    secure user login.
                  </li>
                  <li>
                    Participated in <strong>code reviews</strong> and real-world
                    web app development.
                  </li>
                </ul>
              </div>

              {/* Dot */}
              <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 w-6 h-6 bg-[#b48cd6] rounded-full border-4 border-white dark:border-[#1a1a2e]"></div>
            </div>
            <div className="w-1/2 hidden md:block"></div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      {/* <section>
        <h2 className="text-3xl font-semibold mb-10 text-center text-[#b48cd6]">
          Education
        </h2>

        <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
          <div className="flex-1 bg-white dark:bg-[#1a1a2e]/90 backdrop-blur-md p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-[1.03] transition-all duration-300">
            <h3 className="text-xl font-semibold mb-2 text-[#b48cd6]">
              Bachelor of Engineering in Computer Science
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              VGEC, 2024–2027
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              Focused on <strong>Software Engineering</strong> and{" "}
              <strong>Web Development</strong>, with continuous improvement
              through real-world projects and collaboration.
            </p>
          </div>

          <div className="flex-1 bg-white dark:bg-[#1a1a2e]/90 backdrop-blur-md p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-[1.03] transition-all duration-300">
            <h3 className="text-xl font-semibold mb-2 text-[#b48cd6]">
              Diploma in Computer
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              A.V.Parekh Technical Institute, Rajkot
            </p>
            <p className="text-gray-700 dark:text-gray-300">2021 - 2024.</p>
            <p>With a 9.60 CGPA</p>
          </div>

          <div className="flex-1 bg-white dark:bg-[#1a1a2e]/90 backdrop-blur-md p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-[1.03] transition-all duration-300">
            <h3 className="text-xl font-semibold mb-2 text-[#b48cd6]">
              Secondary Education - 10th
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Gangotri International School, Gondal
            </p>
            <p className="text-gray-700 dark:text-gray-300">2021</p>
            <p>Achieved 98.99 PR</p>
          </div>
        </div>
      </section> */}

      <section className="mb-16">
        <h2 className="text-3xl font-semibold mb-20 text-center text-[#b48cd6] ">
          Education
        </h2>

        <div className="flex flex-col gap-12 max-w-3xl mx-auto relative">
          {[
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
          ].map((item, i) => (
            <div
              key={i}
              className="relative bg-white dark:bg-[#1a1a2e]/90 backdrop-blur-md p-8 rounded-xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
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
    </div>
  );
}

