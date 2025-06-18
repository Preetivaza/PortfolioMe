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
  title: "Devfolio",
  description: "Portfolio website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-white dark:bg-gray-900 text-gray-900 dark:text-white`}
      >
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen pt-24">{children}</main>
             <Footer />
        </ThemeProvider>
        
      </body>
    </html>
  );
}
