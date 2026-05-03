"use client";
import Header from "@/components/user/Header";
import Sidebar from "@/components/user/Sidebar";
import { useState} from "react";

import "react-toastify/dist/ReactToastify.css";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {


  const [title, setTitle] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="grid lg:grid-cols-12 grid-cols-1 lg:pt-6 pt-4 bg-white relative">
      {/* Sidebar */}
      <div
        className={`fixed lg:static top-0 left-0 h-full lg:h-auto bg-white z-50 transform transition-transform duration-300 lg:translate-x-0 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:col-span-2 col-span-1 w-[250px] lg:w-auto`}
      >
        <Sidebar title={title} setTitle={setTitle} />
      </div>

      {/* Content */}
      <div className="lg:col-span-10 col-span-1 lg:px-[30px] px-4">
        {/* Header with toggle button for smaller screens */}
        <Header title={title} />
        <div className="relative">
        <button
          className="absolute top-3 right-5 lg:hidden text-xl text-gray-600 hover:text-gray-900"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          ☰
        </button>
        </div>
        {children}
      </div>

      {/* Overlay for sidebar */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}
