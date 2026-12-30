"use client";

import React, { Suspense, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Circle, Send } from "lucide-react";
import { MobileShell } from "@/components/MobileShell";
import { Avatar } from "@/components/Avatar";
import { useApp } from "@/context/AppContext";
import { formatRelativeTime } from "@/lib/time";

function QuestionDetailContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { questions, activeUser, now, addAnswer, toggleQuestionStatus } = useApp();

  const [answerText, setAnswerText] = useState("");
  const fromAnswer = searchParams.get("from") === "answer";

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fromAnswer ? "/answer" : "/home");
    }
  };

  const question = questions.find((q) => q.id === params.id);

  if (!question) {
    return (
      <MobileShell className="px-5 pt-6 pb-8">
        <header className="flex items-center mb-10">
          <button
            type="button"
            onClick={handleBack}
            aria-label="뒤로 가기"
            className="p-2 -ml-2 rounded-full text-neutral-600 hover:bg-neutral-100 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        </header>
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <p className="text-base font-semibold text-neutral-800 mb-2">
            질문을 찾을 수 없습니다.
          </p>
          <button
            type="button"
            onClick={() => router.push("/home")}
            className="mt-2 px-5 py-2.5 rounded-xl bg-[#3B82F6] text-white text-sm font-semibold"
          >
            홈으로 돌아가기
          </button>
        </div>
      </MobileShell>
    );
  }

  const handleSubmitAnswer = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!answerText.trim()) return;
    addAnswer(question.id, answerText);
    setAnswerText("");
  };

  const accentBg = fromAnswer ? "bg-[#ECFDF5]" : "bg-[#EFF6FF]";
  const accentBtn = fromAnswer
    ? "bg-[#16A34A] hover:bg-[#15803D]"
    : "bg-[#3B82F6] hover:bg-[#2563EB]";

  return (
    <MobileShell>
      {/* Top bar */}
      <header className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-neutral-100 px-4 py-3.5 flex items-center justify-between">
        <button
          type="button"
          onClick={handleBack}
          aria-label="뒤로 가기"
          className="p-1.5 rounded-full text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <span className="text-[15px] font-bold text-neutral-900">
          질문 상세
        </span>

        <button
          type="button"
          onClick={() => toggleQuestionStatus(question.id)}
          className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
            question.status === "complete"
              ? "bg-[#3B82F6] text-white"
              : "bg-[#E5E7EB] text-neutral-700 hover:bg-neutral-300"
          }`}
        >
          {question.status === "complete" ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              완료
            </>
          ) : (
            <>
              <Circle className="w-3.5 h-3.5" />
              미완료
            </>
          )}
        </button>
      </header>

      <main className="flex-1 px-5 py-5 space-y-6">
        {/* Question Card */}
        <article className={`rounded-2xl ${accentBg} p-5`}>
          <div className="flex items-center gap-3 mb-4">
            <Avatar
              initial={question.isMine ? activeUser.initial : question.authorInitial}
              theme={question.isMine ? activeUser.avatarTheme : question.authorTheme}
              size="sm"
            />
            <div>
              <p className="text-sm font-bold text-neutral-900">
                {question.isMine ? activeUser.name : question.authorName}
              </p>
              <p className="text-xs text-neutral-500">
                {question.isMine ? activeUser.className : question.authorClass} ·{" "}
                {formatRelativeTime(question.createdAt, now)}
              </p>
            </div>
          </div>

          <h1 className="text-[18px] font-bold text-neutral-950 leading-snug mb-3">
            {question.title}
          </h1>
          <p className="text-[14px] text-neutral-700 leading-relaxed whitespace-pre-wrap">
            {question.content}
          </p>
        </article>

        {/* Answers List */}
        <section aria-label="답변 목록">
          <div className="flex items-center justify-between mb-3 px-1">
            <h2 className="text-[15px] font-bold text-neutral-900">
              답변{" "}
              <span className={fromAnswer ? "text-[#16A34A]" : "text-[#2563EB]"}>
                {question.answers.length}
              </span>
            </h2>
          </div>

          {question.answers.length === 0 ? (
            <div className="rounded-2xl bg-[#F9FAFB] py-8 px-4 text-center text-sm text-neutral-500">
              아직 등록된 답변이 없습니다. 첫 답변을 남겨주세요!
            </div>
          ) : (
            <div className="space-y-3">
              {question.answers.map((ans) => (
                <div
                  key={ans.id}
                  className="rounded-2xl bg-[#F9FAFB] border border-neutral-100 p-4"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <Avatar
                      initial={ans.authorInitial}
                      solidColor={ans.authorColor}
                      size="xs"
                    />
                    <span className="text-xs font-bold text-neutral-800">
                      {ans.authorName}
                    </span>
                    <span className="text-[11px] text-neutral-400">
                      {formatRelativeTime(ans.createdAt, now)}
                    </span>
                  </div>
                  <p className="text-[14px] text-neutral-700 leading-relaxed whitespace-pre-wrap">
                    {ans.content}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Answer Composer */}
      <form
        onSubmit={handleSubmitAnswer}
        className="sticky bottom-0 bg-white border-t border-neutral-100 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <div className="flex items-end gap-2">
          <textarea
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
            placeholder="답변을 입력해 주세요..."
            aria-label="답변 입력"
            rows={1}
            className="flex-1 resize-none rounded-2xl bg-[#F3F4F6] px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:ring-2 focus:ring-[#3B82F6]/40 max-h-28"
          />
          <button
            type="submit"
            disabled={!answerText.trim()}
            aria-label="답변 등록"
            className={`shrink-0 p-3 rounded-2xl text-white transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${accentBtn}`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </MobileShell>
  );
}

export default function QuestionDetailPage() {
  return (
    <Suspense fallback={<MobileShell><div className="flex-1" /></MobileShell>}>
      <QuestionDetailContent />
    </Suspense>
  );
}
