"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-screen w-52 sm:w-56 md:w-60 lg:w-64 bg-white border-r border-gray-200 flex-shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2 p-4 sm:p-5 md:p-6">
        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-sm">C</span>
        </div>
        <span className="text-black font-semibold text-base sm:text-base md:text-lg" style={{ fontFamily: 'Poppins', fontWeight: 600 }}>TESTAPP</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 sm:px-3 md:px-4">
        <Link
          href="/"
          className={cn(
            "flex items-center gap-3 px-3 sm:px-3 md:px-4 py-2.5 sm:py-2.5 md:py-3 rounded-lg mb-2 transition-colors",
            pathname === "/"
              ? "text-green-600"
              : "text-gray-600 hover:bg-gray-100"
          )}
        >
          <LayoutDashboard
            className={cn(
              "w-5 h-5",
              pathname === "/" ? "text-green-600" : "text-gray-500"
            )}
          />
          <span className="text-sm sm:text-sm md:text-base" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>Dashboard</span>
        </Link>
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 px-3 sm:px-3 md:px-4 py-2.5 sm:py-2.5 md:py-3 rounded-lg transition-colors",
            pathname === "/settings"
              ? "text-green-600"
              : "text-gray-600 hover:bg-gray-100"
          )}
        >
          <Settings
            className={cn(
              "w-5 h-5",
              pathname === "/settings" ? "text-green-600" : "text-gray-500"
            )}
          />
          <span className="text-sm sm:text-sm md:text-base" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>Setting</span>
        </Link>
      </nav>

      {/* User Profile */}
      <div className="p-3 sm:p-3 md:p-4 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-900 truncate" style={{ fontFamily: 'Poppins', fontWeight: 500 }}>User R.</p>
            <p className="text-xs text-gray-500 truncate" style={{ fontFamily: 'Poppins', fontWeight: 400 }}>test-mail@email.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}

