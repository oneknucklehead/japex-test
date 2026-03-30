"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Car,
  MessageSquare,
  Plus,
  Settings,
} from "lucide-react";
import { cn } from "@/utils/helpers";

const navItems = [
  { label: "Dashboard",  href: "/admin",            icon: LayoutDashboard },
  { label: "Cars",       href: "/admin/cars",        icon: Car },
  { label: "Add Car",    href: "/admin/cars/new",    icon: Plus },
  { label: "Enquiries",  href: "/admin/enquiries",   icon: MessageSquare },
  { label: "Settings",   href: "/admin/settings",    icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 bg-dark text-gray-400 flex flex-col h-full border-r border-white/5">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/5">
        <Link href="/admin" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-sm">J</span>
          </div>
          <div className="leading-tight">
            <span className="block text-white font-black text-sm tracking-tight">JAPEX</span>
            <span className="block text-[10px] text-gray-500 uppercase tracking-widest -mt-0.5">Admin</span>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-brand-600/20 text-brand-400"
                  : "hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon size={17} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-white/5">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-white/5 hover:text-white transition-colors"
        >
          <span className="text-base">🌐</span>
          View Site
        </Link>
      </div>
    </aside>
  );
}
