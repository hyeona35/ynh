"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { MobileShell } from "@/components/MobileShell";
import { Avatar } from "@/components/Avatar";
import { BottomNav } from "@/components/BottomNav";
import { useApp } from "@/context/AppContext";
import { formatRelativeTime } from "@/lib/time";

export default function HomePage() {
  const { activeUser, questions, now } = useApp();

  const recentActivities = useMemo(() => {
    const mine = questions.filter((q) => q.isMine);
    return (mine.length > 0 ? mine : questions).slice(0, 6);
  }, [questions]);

  return (
    <MobileShell>
      {/* Top header with right-aligned profile avatar */}
      <header className="flex items-center justify-end px-5 pt-4 pb-3">
        <Link
          href="/profile"
          aria-label="프로필로 이동"
          className="rounded-full focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-transform active:scale-95"
        >
          <Avatar
            initial={activeUser.initial}
            theme={activeUser.avatarTheme}
            size="sm"
          />
        </Link>
      </header>

      <main className="flex-1 px-5 pt-5 pb-8">
        {/* 2-column Q / A action cards */}
        <section aria-label="주요 기능" className="grid grid-cols-2 gap-3.5">
          <Link
            href="/ask"
            className="flex flex-col items-center justify-center gap-2.5 rounded-2xl bg-[#F0F5FF] hover:bg-[#E4EEFF] active:scale-[0.98] py-5 px-4 transition-all"
          >
            <span className="w-10 h-10 rounded-full bg-[#BFDBFE] text-[#1D4ED8] font-extrabold text-[17px] flex items-center justify-center">
              Q
            </span>
            <span className="text-[15px] font-semibold text-[#1D4ED8]">
              질문하기
            </span>
          </Link>

          <Link
            href="/answer"
            className="flex flex-col items-center justify-center gap-2.5 rounded-2xl bg-[#ECFDF5] hover:bg-[#DCFCE7] active:scale-[0.98] py-5 px-4 transition-all"
          >
            <span className="w-10 h-10 rounded-full bg-[#BBF7D0] text-[#15803D] font-extrabold text-[17px] flex items-center justify-center">
              A
            </span>
            <span className="text-[15px] font-semibold text-[#15803D]">
              답하기
            </span>
          </Link>
        </section>

        {/* Recent activity section */}
        <section aria-label="최근 활동" className="mt-8">
          <h2 className="text-center text-[17px] font-bold text-neutral-900 mb-5">
            최근 활동
          </h2>

          {recentActivities.length === 0 ? (
            <div className="rounded-2xl bg-[#F9FAFB] py-10 px-4 text-center text-sm text-neutral-500">
              아직 게시한 질문이 없습니다.
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {recentActivities.map((item) => (
                <Link
                  key={item.id}
                  href={`/questions/${item.id}`}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-[#F9FAFB] hover:bg-[#F3F4F6] px-4 py-3.5 transition-colors"
                >
                  <Avatar
                    initial={item.isMine ? activeUser.initial : item.authorInitial}
                    theme={item.isMine ? activeUser.avatarTheme : item.authorTheme}
                    size="md"
                  />

                  <div className="flex-1 min-w-0 text-center">
                    <p className="text-[15px] font-semibold text-neutral-900 leading-tight">
                      게시한 질문
                    </p>
                    <p className="text-[13px] text-neutral-500 mt-1">
                      {formatRelativeTime(item.createdAt, now)}
                    </p>
                    <p className="text-[11px] text-neutral-400 mt-0.5 truncate px-2">
                      {item.title}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 text-xs font-semibold px-3.5 py-1.5 rounded-full ${
                      item.status === "complete"
                        ? "bg-[#3B82F6] text-white"
                        : "bg-[#E5E7EB] text-neutral-700"
                    }`}
                  >
                    {item.status === "complete" ? "완료" : "미완료"}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>

      <BottomNav />
    </MobileShell>
  );
}
