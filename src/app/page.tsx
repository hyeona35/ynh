"use client";

import React from "react";
import Link from "next/link";
import { MobileShell } from "@/components/MobileShell";
import { useApp } from "@/context/AppContext";

export default function LandingPage() {
  const { user, hydrated } = useApp();

  return (
    <MobileShell className="justify-center items-center px-8">
      <main className="w-full flex flex-col items-center justify-center text-center -mt-8">
        <h1 className="text-[28px] font-extrabold tracking-tight text-neutral-950 mb-14">
          기흥고 학습 Q&amp;A
        </h1>

        <Link
          href="/login"
          className="inline-flex items-center justify-center w-[196px] py-4 rounded-[20px] bg-[#3B82F6] hover:bg-[#2563EB] active:scale-[0.98] text-white text-[19px] font-medium shadow-sm transition-all"
        >
          로그인
        </Link>

        {hydrated && user && (
          <Link
            href="/home"
            className="mt-5 text-sm font-medium text-neutral-500 hover:text-[#3B82F6] transition-colors"
          >
            {user.name}님으로 홈 바로가기 →
          </Link>
        )}
      </main>
    </MobileShell>
  );
}
