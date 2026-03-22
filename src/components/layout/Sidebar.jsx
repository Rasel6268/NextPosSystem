"use client";

import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthProvider";

import {
  FiHome,
  FiGrid,
  FiPackage,
  FiUsers,
  FiBarChart2,
  FiChevronLeft,
  FiChevronRight,
  FiTrendingUp
} from "react-icons/fi";
import { MdDashboard } from "react-icons/md";

export default function Sidebar({ isCollapsed, setIsCollapsed }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useAuth();
  const [activeItem, setActiveItem] = useState("dashboard");

  const sideItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: FiHome,
      roles: ["admin", "manager"],
    },
    { id: "my-package", label: "My Package", icon: FiGrid, roles: ["manager"] },
    { id: "users", label: "Users", icon: FiUsers, roles: ["admin"] },
    { id: "packages", label: "Packages", icon: FiPackage, roles: ["admin"] },
    { id: "order", label: "Order", icon: FiTrendingUp, roles: ["admin"] },
    {
      id: "products",
      label: "Products",
      icon: FiPackage,
      roles: ["admin", "manager"],
    },
    { id: "reports", label: "Reports", icon: FiBarChart2, roles: ["admin"] },
  ];

  // ✅ Filter based on user role
  const filteredItems = user
    ? sideItems.filter((item) => item.roles.includes(user.role))
    : [];

  const handleNavigation = (itemId) => {
    setActiveItem(itemId);
    router.push(`/${user.role}/${itemId}`);
  };

  const isActive = (itemId) => pathname.includes(itemId);

  return (
    <>
      <aside
        className={`bg-linear-to-b from-gray-900 to-gray-800 text-white fixed left-0 top-0 h-screen transition-all duration-300 z-10 shadow-xl ${isCollapsed ? "w-20" : "w-64"}`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-700/50">
            <div
              className={`flex items-center ${isCollapsed ? "justify-center" : "justify-between"}`}
            >
              {!isCollapsed && (
                <div className="flex items-center space-x-2">
                  <MdDashboard className="text-blue-400 text-2xl" />
                  <h1 className="text-xl font-bold bg-linear-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                    Dashboard
                  </h1>
                </div>
              )}
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className={`p-2 rounded-lg hover:bg-gray-800/50 transition-all duration-200 hover:scale-105 ${isCollapsed ? "mx-auto" : ""}`}
              >
                {isCollapsed ? (
                  <FiChevronRight className="text-xl" />
                ) : (
                  <FiChevronLeft className="text-xl" />
                )}
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-6 space-y-1.5 overflow-y-auto scrollbar-thin scrollbar-track-gray-800 scrollbar-thumb-gray-600">
            {filteredItems.map((item) => {
              const IconComponent = item.icon;
              const active = isActive(item.id);

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`w-full flex items-center ${isCollapsed ? "justify-center" : "justify-start space-x-3"} px-3 py-3 rounded-lg transition-all duration-200 group relative ${active ? "bg-blue-600/20 text-blue-400 border-l-4 border-blue-400" : "hover:bg-gray-800/50 text-gray-300 hover:text-white"} cursor-pointer`}
                  title={isCollapsed ? item.label : ""}
                  aria-label={item.label}
                  aria-current={active ? "page" : undefined}
                >
                  <IconComponent
                    className={`text-xl ${active ? "text-blue-400" : "text-gray-400 group-hover:text-white"} transition-colors`}
                  />
                  {!isCollapsed && (
                    <span
                      className={`font-medium ${active ? "text-blue-400" : "text-gray-300 group-hover:text-white"} transition-colors`}
                    >
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
