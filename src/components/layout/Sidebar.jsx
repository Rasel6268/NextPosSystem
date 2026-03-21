"use client"
import React, { useState } from "react";
import { 
  FiHome, 
  FiGrid, 
  FiPackage, 
  FiTable, 
  FiTrendingUp, 
  FiUsers, 
  FiUserCheck, 
  FiBarChart2,
  FiChevronLeft,
  FiChevronRight
} from "react-icons/fi";
import { MdDashboard, MdSettings } from "react-icons/md";
import { HiOutlineClipboardList } from "react-icons/hi";
import { useRouter } from "next/navigation";

export default function Sidebar({ isCollapsed, setIsCollapsed }) {
  const [activeItem, setActiveItem] = useState("dashboard");
  const router = useRouter()

  const sideItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: FiHome,
      badge: null
    },
    {
      id: "services",
      label: "Services",
      icon: FiGrid,
      badge: null
    },
    {
      id: "products",
      label: "Products",
      icon: FiPackage,
      badge: null
    },
    {
      id: "table",
      label: "Table",
      icon: FiTable,
      badge: null
    },
    {
      id: "sell_overview",
      label: "Sell Overview",
      icon: FiTrendingUp,
      badge: "New"
    },
    {
      id: "attendance",
      label: "Attendance",
      icon: FiUsers,
      badge: null
    },
    {
      id: "set_role",
      label: "Set Role",
      icon: FiUserCheck,
      badge: null
    },
    {
      id: "reports",
      label: "Reports",
      icon: FiBarChart2,
      badge: null
    }
  ];

  const handleNavigation = (itemId) => {
    setActiveItem(itemId);
    // Add your navigation logic here
    router.push(`/manager/${itemId}`)
  };

  return (
    <>
      {/* Sidebar */}
      <aside 
        className={`bg-linear-to-b from-gray-900 to-gray-800 text-white fixed left-0 top-0 h-screen transition-all duration-300 z-10 shadow-xl ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-700/50">
            <div className={`flex items-center ${isCollapsed ? "justify-center" : "justify-between"}`}>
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
                className={`p-2 rounded-lg hover:bg-gray-800/50 transition-all duration-200 hover:scale-105 ${
                  isCollapsed ? "mx-auto" : ""
                }`}
                aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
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
            {sideItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeItem === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`
                    w-full flex items-center 
                    ${isCollapsed ? "justify-center" : "justify-start space-x-3"} 
                    px-3 py-3 rounded-lg 
                    transition-all duration-200 
                    group relative
                    ${isActive 
                      ? "bg-blue-600/20 text-blue-400 border-l-4 border-blue-400" 
                      : "hover:bg-gray-800/50 text-gray-300 hover:text-white"
                    }
                  `}
                  title={isCollapsed ? item.label : ""}
                  aria-label={item.label}
                  aria-current={isActive ? "page" : undefined}
                >
                  <IconComponent className={`text-xl ${isActive ? "text-blue-400" : "text-gray-400 group-hover:text-white"} transition-colors`} />
                  
                  {!isCollapsed && (
                    <span className={`font-medium ${isActive ? "text-blue-400" : "text-gray-300 group-hover:text-white"} transition-colors`}>
                      {item.label}
                    </span>
                  )}
                  
                  {/* Badge for new items */}
                  {!isCollapsed && item.badge && (
                    <span className="ml-auto px-2 py-0.5 text-xs font-medium bg-blue-600 text-white rounded-full">
                      {item.badge}
                    </span>
                  )}
                  
                  {/* Tooltip for collapsed mode */}
                  {isCollapsed && (
                    <span className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap z-20 shadow-lg">
                      {item.label}
                      {item.badge && (
                        <span className="ml-2 px-1.5 py-0.5 text-xs font-medium bg-blue-600 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Footer (optional) */}
          {!isCollapsed && (
            <div className="p-4 border-t border-gray-700/50">
              <div className="text-xs text-gray-500 text-center">
                <p>© 2024 Dashboard</p>
                <p className="mt-1">Version 1.0.0</p>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Overlay for mobile (optional) */}
      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: #1f2937;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #4b5563;
          border-radius: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #6b7280;
        }
      `}</style>
    </>
  );
}