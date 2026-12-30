"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronRight, LogOut, Palette } from "lucide-react";
import { MobileShell } from "@/components/MobileShell";
import { Avatar } from "@/components/Avatar";
import { BottomNav } from "@/components/BottomNav";
import { useApp } from "@/context/AppContext";
import { AVATAR_THEMES } from "@/types/qna";

export default function ProfilePage() {
  const router = useRouter();
  const { activeUser, user, updateAvatarTheme, logout } = useApp();
  const [paletteOpen, setPaletteOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <MobileShell>
      <main className="flex-1 flex flex-col pt-16 pb-8">
        {/* Centered large circular avatar + palette button (Screen 8) */}
        <section
          aria-label="프로필 아바타"
          className="flex flex-col items-center px-6 mb-10"
        >
          <div className="relative">
            <Avatar
              initial={activeUser.initial}
              theme={activeUser.avatarTheme}
              size="xl"
              className="shadow-md"
            />
            <button
              type="button"
              onClick={() => setPaletteOpen((prev) => !prev)}
              aria-label="프로필 색상 변경"
              aria-expanded={paletteOpen}
              className="absolute -bottom-1 -right-1 w-11 h-11 rounded-full bg-neutral-800 hover:bg-neutral-950 text-white flex items-center justify-center shadow-md ring-4 ring-white transition-transform active:scale-95 cursor-pointer"
            >
              <Palette className="w-5 h-5" />
            </button>
          </div>

          {user && (
            <div className="mt-5 text-center">
              <p className="text-[17px] font-bold text-neutral-900">{user.name}</p>
              <p className="text-xs text-neutral-500 mt-0.5">
                {user.className} {user.studentNumber}번
              </p>
            </div>
          )}

          {/* Color theme picker panel */}
          {paletteOpen && (
            <div
              role="region"
              aria-label="아바타 색상 선택"
              className="mt-6 w-full rounded-2xl bg-[#F8FAFC] border border-neutral-200/80 p-4"
            >
              <p className="text-xs font-semibold text-neutral-600 mb-3 text-center">
                프로필 색상 선택
              </p>
              <div className="grid grid-cols-6 gap-2.5 justify-items-center">
                {AVATAR_THEMES.map((theme) => {
                  const selected = activeUser.avatarTheme === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => updateAvatarTheme(theme.id)}
                      aria-label={theme.label}
                      aria-pressed={selected}
                      style={{ background: theme.gradient }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform active:scale-90 cursor-pointer ${
                        selected ? "ring-2 ring-offset-2 ring-neutral-900 scale-105" : ""
                      }`}
                    >
                      {selected && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Menu list matching Screen 8 (로그아웃) */}
        <section aria-label="계정 메뉴" className="mt-4 border-y border-neutral-100">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-between px-6 py-4.5 hover:bg-neutral-50 active:bg-neutral-100 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-3.5 text-[16px] font-medium text-neutral-800">
              <LogOut className="w-5 h-5 text-neutral-700" strokeWidth={1.8} />
              로그아웃
            </span>
            <ChevronRight className="w-5 h-5 text-neutral-400" strokeWidth={1.8} />
          </button>
        </section>
      </main>

      <BottomNav />
    </MobileShell>
  );
}
