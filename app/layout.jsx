import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/common/Preloader";
import FloatingButtons from "@/components/common/FloatingButtons";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Bright Future International School | Learning Today, Leading Tomorrow",
  description: "A premier educational institution focused on academic excellence, creativity, moral values, and future-ready digital learning.",
  keywords: "international school, modern education, bright future school, preschool, senior secondary stream, CBSE school, private school",
  authors: [{ name: "Bright Future International" }],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-school-bg text-school-text relative">
        {/* Preloader Animation */}
        <Preloader />

        {/* Global Floating Navigation */}
        <Navbar />

        {/* Dynamic Route Content */}
        <div className="flex-grow">
          {children}
        </div>

        {/* Global Professional Footer */}
        <Footer />

        {/* Floating Call & WhatsApp Buttons */}
        <FloatingButtons />
      </body>
    </html>
  );
}
