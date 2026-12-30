"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { MobileShell } from "@/components/MobileShell";
import { Avatar } from "@/components/Avatar";
import { useApp } from "@/context/AppContext";
import { formatRelativeTime } from "@/lib/time";

export default function AnswerListPage() {
  const router = useRouter();
  const { questions, now } = useApp();
  const [filter, setFilter] = useState<"all" | "incomplete">("all");

  const visibleQuestions = useMemo(() => {
    if (filter === "incomplete") {
      return questions.filter((q) => q.status === "incomplete");
    }
    return questions;
  }, [questions, filter]);

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/home");
    }
  };

  return (
    <MobileShell>
      <div className="flex-1 flex flex-col px-5 pt-6 pb-16 relative">
        {/* Header matching Screen 7 (A 답하기) */}
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleBack}
              aria-label="뒤로 가기"
              className="p-1.5 -ml-1.5 rounded-full text-neutral-600 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="w-9 h-9 rounded-full bg-[#BBF7D0] text-[#15803D] font-extrabold text-lg flex items-center justify-center">
              A
            </span>
            <h1 className="text-[22px] font-bold text-[#16A34A] tracking-tight">
              답하기
            </h1>
          </div>

          <div className="flex items-center gap-1 bg-[#F3F4F6] p-1 rounded-full">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                filter === "all"
                  ? "bg-white text-[#15803D] shadow-xs"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              전체
            </button>
            <button
              type="button"
              onClick={() => setFilter("incomplete")}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                filter === "incomplete"
                  ? "bg-white text-[#15803D] shadow-xs"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              미완료
            </button>
          </div>
        </header>

        {/* Light-green rounded question cards */}
        <main className="flex flex-col gap-3.5">
          {visibleQuestions.length === 0 ? (
            <div className="rounded-2xl bg-[#ECFDF5] py-12 px-4 text-center text-sm text-[#15803D]">
              답변을 기다리는 질문이 없습니다.
            </div>
          ) : (
            visibleQuestions.map((q) => (
              <Link
                key={q.id}
                href={`/questions/${q.id}?from=answer`}
                className="block rounded-2xl bg-[#ECFDF5] hover:bg-[#DCFCE7] active:scale-[0.99] p-4 transition-all"
              >
                <div className="flex items-start gap-3.5">
                  {/* Left: circular avatar + relative time */}
                  <div className="flex flex-col items-center gap-1.5 shrink-0 w-12">
                    <Avatar
                      initial={q.authorInitial}
                      theme={q.authorTheme}
                      size="sm"
                    />
                    <span className="text-[11px] text-neutral-500 whitespace-nowrap">
                      {formatRelativeTime(q.createdAt, now)}
                    </span>
                  </div>

                  {/* Right: [ 질문 제목 ] + 질문내용 */}
                  <div className="flex-1 min-w-0">
                    <h2 className="text-[15px] font-bold text-neutral-900 leading-snug mb-1 truncate">
                      [ {q.title} ]
                    </h2>
                    <p className="text-[13px] text-neutral-600 leading-relaxed line-clamp-2">
                      {q.content}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#15803D]">
                        <MessageCircle className="w-3.5 h-3.5" />
                        답변 {q.answers.length}개
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                          q.status === "complete"
                            ? "bg-[#16A34A] text-white"
                            : "bg-white/80 text-neutral-600"
                        }`}
                      >
                        {q.status === "complete" ? "완료" : "답변 대기"}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </main>

        {/* Bottom fade effect matching Screen 7 design */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-16 bg-gradient-to-t from-white via-white/80 to-transparent"
        />
      </div>
    </MobileShell>
  );
}
