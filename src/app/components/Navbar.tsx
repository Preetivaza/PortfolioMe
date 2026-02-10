// "use client";
// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import {
//   SunIcon,
//   MoonIcon,
//   Bars3Icon,
//   XMarkIcon,
// } from "@heroicons/react/24/solid";

// export default function Navbar() {
//   const pathname = usePathname();
//   const [theme, setTheme] = useState("light");
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   useEffect(() => {
//     const storedTheme = localStorage.getItem("theme");
//     if (storedTheme) {
//       setTheme(storedTheme);
//       document.documentElement.classList.toggle("dark", storedTheme === "dark");
//     }
//   }, []);

//   const toggleTheme = () => {
//     const newTheme = theme === "light" ? "dark" : "light";
//     setTheme(newTheme);
//     localStorage.setItem("theme", newTheme);
//     document.documentElement.classList.toggle("dark", newTheme === "dark");
//   };

//   const toggleMobileMenu = () => {
//     setIsMobileMenuOpen(!isMobileMenuOpen);
//   };

//   const menuItems = [
//     { href: "/", label: "Home" },
//     { href: "/Experiences", label: "Experiences" },
//     { href: "/projects", label: "Projects" },

//     // { href: "/about", label: "About" },

//     { href: "/contact", label: "Contact" },
//   ];

//   return (
//     // <nav className="fixed w-full bg-white dark:bg-gray-900 backdrop-blur-sm z-50 shadow">

//     <nav className="fixed w-full bg-white/30 dark:bg-gray-900/30 backdrop-blur-lg z-50 shadow-md border-b border-white/20 dark:border-gray-700/20 transition-all duration-300">

//       <div className="container max-w-7xl mx-auto px-4">
//         <div className="flex items-center justify-between h-16">
//           <Link href="/" className="text-xl font-bold text-primary">
//             Porfolio
//           </Link>

//           {/* Desktop menu */}
//           <div className="hidden md:flex items-center space-x-8">
//             {menuItems.map((item) => {
//               const isActive = pathname === item.href;
//               return (
//                 <Link
//                   key={item.href}
//                   href={item.href}
//                   className={`hover:text-primary transition-colors font-medium ${
//                     isActive
//                       ? "text-primary"
//                       : "text-gray-700 dark:text-gray-300"
//                   }`}
//                 >
//                   {item.label}
//                 </Link>
//               );
//             })}

//             <button
//               onClick={toggleTheme}
//               className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-primary transition-colors"
//             >
//               {theme === "dark" ? (
//                 <SunIcon className="w-5 h-5" />
//               ) : (
//                 <MoonIcon className="w-5 h-5" />
//               )}
//             </button>
//           </div>

//           {/* Mobile menu toggle */}
//           <button
//             onClick={toggleMobileMenu}
//             className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
//           >
//             {isMobileMenuOpen ? (
//               <XMarkIcon className="w-5 h-5 text-primary" />
//             ) : (
//               <Bars3Icon className="w-5 h-5 text-primary" />
//             )}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {isMobileMenuOpen && (
//           <div className="md:hidden mt-2 space-y-2 pb-4">

//             {menuItems.map((item) => {
//               const isActive = pathname === item.href;
//               return (
//                 <Link
//                   key={item.href}
//                   href={item.href}
//                   onClick={() => setIsMobileMenuOpen(false)} // close menu on click
//                   className={`block px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 font-medium ${
//                     isActive
//                       ? "text-primary"
//                       : "text-gray-700 dark:text-gray-300"
//                   }`}
//                 >
//                   {item.label}
//                 </Link>
//               );
//             })}

//             {/* mobile theme button */}

//             <button
//               onClick={toggleTheme}
//               className="ml-4 mt-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-primary transition-colors"
//             >
//               {theme === "dark" ? (
//                 <SunIcon className="w-6 h-6" />
//               ) : (
//                 <MoonIcon className="w-6 h-6" />
//               )}
//             </button>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// }


"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

 const menuItems = [
   { href: "#home", label: "Home" },
   { href: "#about", label: "About" },
   { href: "#skills", label: "Skills" },
  //  { href: "#experiences", label: "Experiences" },
   { href: "#education", label: "Education" },
   { href: "#projects", label: "Projects" },
   { href: "#contact", label: "Contact" },
 ];


  const accentColor = "text-[#b48cd6]";
  const hoverColor = "hover:text-[#b48cd6]";

  return (
    <nav className="fixed w-full z-50 backdrop-blur-lg transition-all duration-300 bg-[#0f172a]/50 border-b border-[#b48cd6]/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className={`text-2xl font-bold ${accentColor}`}>
            Portfolio
          </Link>

          {/* Desktop Menu */}
          {/* <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xl font-semibold transition-colors ${hoverColor} ${
                    isActive ? accentColor : "text-gray-200 dark:text-gray-300"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div> */}

          <div className="hidden md:flex items-center space-x-6">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-base font-medium transition-colors text-white ${hoverColor}`}
              >
                {item.label}
              </Link>
            ))}
          </div>


          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            {isMobileMenuOpen ? (
              <XMarkIcon className={`w-6 h-6 ${accentColor}`} />
            ) : (
              <Bars3Icon className={`w-6 h-6 ${accentColor}`} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-2 space-y-2 pb-4 bg-[#0f172a]/95 backdrop-blur-lg rounded-lg">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded text-base font-medium hover:bg-[#b48cd6]/20 transition-colors ${
                    isActive ? accentColor : "text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
