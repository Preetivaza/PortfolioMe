// // import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import Navbar from "./components/Navbar";
// import "./globals.css";
// import { ThemeProvider } from "./context/ThemeContext";
// import Footer from "./components/Footer";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata = {
//   title:
//     "Devfolio | Portfolio Website using Next.js, Tailwind CSS, and Framer Motion",
//   description:
//     "Devfolio is a portfolio website for developers to showcase their projects and skills.",
// };

// // RootLayout.tsx
// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" className="dark">

//       {/* <-- add className="dark" here */}
//       <body
//         className={`bg-white transition-colors dark:bg-gray-900 dark:text-white ${geistSans.variable} ${geistMono.variable}`}
//       >
//         <ThemeProvider>
//           <Navbar />
//           <main className="min-h-screen pt-24">{children}</main>
//           <Footer/>
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }
// app/layout.tsx
import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { ThemeProvider } from "./context/ThemeContext";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata = {
  title: "Preeti Vaza - Full Stack Developer | Next.js, React, Node.js",
  description: "Portfolio of Preeti Vaza, a passionate Full Stack Developer specializing in modern web development with React, Next.js, Node.js, and MongoDB. View my projects, skills, and experience.",
  keywords: "Full Stack Developer, Web Developer, React, Next.js, Node.js, MongoDB, TypeScript, Portfolio",
  author: "Preeti Vaza",
  openGraph: {
    title: "Preeti Vaza - Full Stack Developer",
    description: "Passionate Full Stack Developer building modern web solutions",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#0f172a] text-white`}
      >
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
             <Footer />
             <ScrollToTop />
        </ThemeProvider>
        
      </body>
    </html>
  );
}
