// components/ManagerLayout.js
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import React from "react";
export default function ManagerLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
       <Sidebar/>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
       <Navbar></Navbar>

        {/* Page content */}
        <main className="flex-1 p-6 bg-gray-100">
          {children}
        </main>

      
      </div>
    </div>
  );
}