import React from "react";
import { FaCode, FaLaptopCode } from "react-icons/fa";

export default function Blog() {
  return (
    <div className="container max-w-7xl mx-auto py-20">
      {/* experience section */}
      <section id="experiences" className="mb-16 relative ">
        <h2 className="text-3xl font-semibold mb-16 text-center text-[#b48cd6]">
          Experiences
        </h2>

        {/* Vertical Line */}

        {/* Cards */}
        <div className="flex flex-col gap-20 relative z-10 ">
          {/* right card */}
          <div className="flex justify-end relative">
            <div className="w-full md:w-1/2 relative px-6 md:px-0">
              <div className="bg-white dark:bg-[#1a1a2e]/90 p-4 rounded-lg shadow-md hover:shadow-[0_0_20px_#b48cd6] hover:scale-[1.03] transition-all duration-300">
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
              <div className="bg-white dark:bg-[#1a1a2e]/90 p-6 rounded-lg shadow-md hover:shadow-[0_0_20px_#b48cd6] hover:scale-[1.03] transition-all duration-300">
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
              <div className="bg-white dark:bg-[#1a1a2e]/90 p-6 rounded-lg shadow-md hover:shadow-[0_0_20px_#b48cd6] hover:scale-[1.03] transition-all duration-300">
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
    </div>
  );
}
