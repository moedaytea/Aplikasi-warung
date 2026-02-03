import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Warung Serba Ada - Premium Management",
  description: "Advanced inventory and transaction management system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex h-screen overflow-hidden bg-white text-slate-900`}
      >
        <Sidebar />
        <main className="flex-1 overflow-y-auto relative h-full">
          <div className="absolute top-0 right-0 p-8 h-64 w-64 bg-indigo-600/5 blur-[100px] pointer-events-none rounded-full" />
          <div className="absolute bottom-0 left-0 p-8 h-64 w-64 bg-purple-600/5 blur-[100px] pointer-events-none rounded-full" />
          <div className="relative z-10 h-full">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
