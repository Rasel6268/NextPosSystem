// components/ManagerLayout.js
"use client"
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import React, { useState } from "react";
export default function ManagerLayout({ children }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
       <Sidebar setIsCollapsed={setIsCollapsed} isCollapsed={isCollapsed}/>

      {/* Main content */}
      <div 
        className={`flex-1 flex flex-col transition-all duration-300 ${
          isCollapsed ? "ml-20" : "ml-64"
        }`}
      >
        {/* Navbar */}
       <Navbar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed}></Navbar>

        {/* Page content */}
        <main className="flex-1 p-6 bg-gray-100">
          {children}
        </main>

      
      </div>
    </div>
  );
}