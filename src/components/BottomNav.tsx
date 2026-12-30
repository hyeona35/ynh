"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, User } from "lucide-react";

const TABS = [
  { href: "/home", label: "홈", icon: Home },
  { href: "/search", label: "검색", icon: Search },
  { href: "/profile", label: "프로필", icon: User },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="하단 내비게이션"
      className="sticky bottom-0 z-20 mt-auto w-full bg-white/95 backdrop-blur border-t border-neutral-100 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <ul className="grid grid-cols-3 items-center">
        {TABS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href} className="flex justify-center">
              <Link
                href={href}
                className={`flex flex-col items-center gap-1 px-5 py-1 rounded-xl transition-colors ${
                  isActive
                    ? "text-[#3B82F6]"
                    : "text-neutral-700 hover:text-neutral-950"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon
                  className="w-6 h-6"
                  strokeWidth={isActive ? 2.25 : 1.75}
                />
                <span
                  className={`text-[11px] leading-none ${
                    isActive ? "font-semibold" : "font-normal text-neutral-500"
                  }`}
                >
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
