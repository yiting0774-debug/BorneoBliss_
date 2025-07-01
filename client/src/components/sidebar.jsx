import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Sidebar() {
  const { t } = useTranslation();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;
  // const pathArray = pathname.substring(1).split("/");

  const role = "/admin";

  const menuItems = [
    {
      name: "dashboard",
      icon: "🏠",
      path: "/dashboard",
      children: [
        { name: "tours", path: "/manage_tour" },
        { name: "bookings", path: "/view/booking" },
        { name: "payments", path: "/verify/payment" },
        { name: "feedbacks", path: "/feedback/management" },
        { name: "users", path: "/user/management" },
        { name: "businesses", path: "/business/management" },
      ],
    },
    {
      name: "settings",
      icon: "⚙️",
      path: "/settings",
    },
  ];

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
    if (window.innerWidth < 1024) {
      setMobileMenuOpen(false);
    }
  };

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      setMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div
      className={`sidebar fixed top-0 bottom-0 z-20 border-r bg-white h-full
        ${isSidebarCollapsed ? "w-16" : "w-64"}
        ${isMobileMenuOpen ? "block" : "hidden"} lg:block transition-all duration-300`}
    >
      <div className="p-4 flex justify-between items-center border-b">
        <div className="text-xl font-bold">{!isSidebarCollapsed && "Admin"}</div>
        <button onClick={handleToggleSidebar} className="lg:hidden text-2xl">
          ☰
        </button>
      </div>

      <nav className="p-2">
        {menuItems.map((item, index) => (
          <div key={index} className="mb-1">
            <Link
              to={role + item.path}
              className={`flex items-center p-2 rounded hover:bg-gray-200 ${
                pathname.startsWith(role + item.path) ? "bg-gray-300 font-bold" : ""
              }`}
              onClick={handleLinkClick}
            >
              <span className="mr-3">{item.icon}</span>
              {!isSidebarCollapsed && <span>{t(item.name)}</span>}
            </Link>

            {item.children && pathname.startsWith(role + item.path) && (
              <div className="ml-8 mt-1">
                {item.children.map((child, i) => (
                  <Link
                    key={i}
                    to={role + child.path}
                    className={`block py-1 text-sm pl-2 rounded hover:bg-gray-100 ${
                      pathname.startsWith(role + child.path)
                        ? "text-blue-600 font-semibold"
                        : "text-gray-700"
                    }`}
                    onClick={handleLinkClick}
                  >
                    {t(child.name)}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
}