import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Nguyen Sang Huy — Fullstack Developer",
  description:
    "Fullstack Developer portfolio showcasing scalable web applications, microservices, and full-stack projects.",
  keywords: [
    "fullstack developer",
    "portfolio",
    "React",
    "Next.js",
    "NestJS",
    "Spring Boot",
    "backend",
    "projects",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
