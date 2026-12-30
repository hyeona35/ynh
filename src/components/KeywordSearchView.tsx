"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, PenSquare, Search, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Avatar } from "@/components/Avatar";
import { HighlightText } from "@/components/HighlightText";
import { formatRelativeTime } from "@/lib/time";

interface KeywordSearchViewProps {
  mode: "ask" | "search";
  initialQuery?: string;
}

const SUGGESTED_KEYWORDS = ["미적분", "영어", "물리학", "산화수", "한국사", "등비수열"];

export function KeywordSearchView({ mode, initialQuery = "" }: KeywordSearchViewProps) {
  const router = useRouter();
  const { questions, now } = useApp();
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  const trimmedQuery = query.trim();
  const hasQuery = trimmedQuery.length > 0;
  const hasInput = query.length > 0;

  const handleClear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  const filteredQuestions = useMemo(() => {
    if (!hasQuery) return [];
    const lower = trimmedQuery.toLowerCase();
    return questions.filter(
      (q) =>
        q.title.toLowerCase().includes(lower) ||
        q.content.toLowerCase().includes(lower)
    );
  }, [questions, trimmedQuery, hasQuery]);

  const handleNewQuestion = () => {
    const dest = hasQuery
      ? `/ask/new?q=${encodeURIComponent(trimmedQuery)}`
      : "/ask/new";
    router.push(dest);
  };

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/home");
    }
  };

  return (
    <div className="flex-1 flex flex-col px-5 pt-6 pb-8">
      {/* Header matching Screen 4 (Q 질문하기) & Screen 5 (Q) */}
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          {mode === "ask" && (
            <button
              type="button"
              onClick={handleBack}
              aria-label="뒤로 가기"
              className="p-1.5 -ml-1.5 rounded-full text-neutral-600 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#DBEAFE] text-[#2563EB] font-extrabold text-lg flex items-center justify-center">
              Q
            </span>
            <h1
              className={
                hasQuery
                  ? "sr-only"
                  : "text-[22px] font-bold text-[#2563EB] tracking-tight"
              }
            >
              {mode === "ask" ? "질문하기" : "질문 검색"}
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={handleNewQuestion}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] bg-[#EFF6FF] hover:bg-[#DBEAFE] px-3 py-2 rounded-full transition-colors"
        >
          <PenSquare className="w-3.5 h-3.5" />
          질문 작성
        </button>
      </header>

      {/* Rounded light-gray search bar */}
      <div className="relative mb-5">
        <Search
          className="w-5 h-5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          strokeWidth={2}
        />
        <input
          ref={inputRef}
          type="search"
          enterKeyHint="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="키워드 입력"
          aria-label="키워드 입력"
          autoFocus={mode === "ask"}
          className="w-full bg-[#F3F4F6] text-neutral-900 placeholder:text-neutral-400 rounded-full pl-11 pr-10 py-3.5 text-[15px] outline-none focus:ring-2 focus:ring-[#3B82F6]/40 focus:bg-[#EEF2F6] transition-all"
        />
        {hasInput && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="검색어 지우기"
            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-200/70 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Screen 4 state: before entering a keyword */}
      {!hasQuery ? (
        <div className="flex-1 flex flex-col">
          <p className="text-xs font-medium text-neutral-400 mb-3 px-1">
            추천 키워드로 비슷한 질문을 먼저 찾아보세요
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {SUGGESTED_KEYWORDS.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => setQuery(word)}
                className="px-3.5 py-1.5 rounded-full bg-[#F0F5FF] text-[#2563EB] text-sm font-medium hover:bg-[#DBEAFE] transition-colors"
              >
                #{word}
              </button>
            ))}
          </div>

          <div className="mt-auto rounded-2xl bg-[#F8FAFC] border border-neutral-100 p-4 text-center">
            <p className="text-sm text-neutral-600 mb-3">
              찾는 질문이 없다면 바로 새 질문을 올려보세요
            </p>
            <button
              type="button"
              onClick={handleNewQuestion}
              className="w-full py-3 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-white font-semibold text-sm transition-colors"
            >
              새 질문 작성하기
            </button>
          </div>
        </div>
      ) : (
        /* Screen 5 state: keyword search results */
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex items-center justify-between px-1 mb-0.5">
            <span className="text-xs font-medium text-neutral-500">
              검색 결과 <strong className="text-[#2563EB]">{filteredQuestions.length}</strong>건
            </span>
            <button
              type="button"
              onClick={handleNewQuestion}
              className="text-xs font-semibold text-[#2563EB] hover:underline"
            >
              직접 질문 올리기 →
            </button>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-12 text-center">
              <p className="text-[15px] font-semibold text-neutral-800 mb-1.5">
                &ldquo;{trimmedQuery}&rdquo; 관련 질문이 아직 없어요
              </p>
              <p className="text-sm text-neutral-500 mb-6">
                첫 번째로 질문을 등록하고 친구들의 답변을 받아보세요!
              </p>
              <button
                type="button"
                onClick={handleNewQuestion}
                className="px-6 py-3 rounded-2xl bg-[#3B82F6] hover:bg-[#2563EB] text-white font-semibold text-sm shadow-sm transition-colors"
              >
                새 질문 작성하기
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-3">
                {filteredQuestions.map((q) => (
                  <Link
                    key={q.id}
                    href={`/questions/${q.id}`}
                    className="block rounded-2xl bg-[#EFF6FF] hover:bg-[#E5F0FF] p-4 transition-colors"
                  >
                    <div className="flex items-start gap-3.5">
                      {/* Left: avatar + relative time */}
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

                      {/* Right: highlighted title + content + overlapping responder avatars */}
                      <div className="flex-1 min-w-0">
                        <h2 className="text-[15px] font-bold text-neutral-900 leading-snug mb-1 truncate">
                          [{" "}
                          <HighlightText text={q.title} keyword={trimmedQuery} />{" "}
                          ]
                        </h2>
                        <p className="text-[13px] text-neutral-600 leading-relaxed line-clamp-2 mb-3">
                          <HighlightText text={q.content} keyword={trimmedQuery} />
                        </p>

                        <div className="flex items-center justify-between">
                          {q.answers.length > 0 ? (
                            <div className="flex items-center gap-2">
                              <div className="flex -space-x-1.5">
                                {q.answers.slice(0, 4).map((ans) => (
                                  <Avatar
                                    key={ans.id}
                                    initial={ans.authorInitial}
                                    solidColor={ans.authorColor}
                                    size="xs"
                                    className="ring-2 ring-[#EFF6FF]"
                                  />
                                ))}
                              </div>
                              <span className="text-[11px] text-neutral-500 font-medium">
                                답변 {q.answers.length}명
                              </span>
                            </div>
                          ) : (
                            <span className="text-[11px] text-neutral-400">
                              아직 답변 없음
                            </span>
                          )}

                          <span
                            className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                              q.status === "complete"
                                ? "bg-[#3B82F6] text-white"
                                : "bg-white/80 text-neutral-500"
                            }`}
                          >
                            {q.status === "complete" ? "완료" : "미완료"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleNewQuestion}
                  className="w-full py-3.5 rounded-2xl bg-[#3B82F6] hover:bg-[#2563EB] text-white font-semibold text-sm shadow-sm transition-colors"
                >
                  원하는 질문이 없나요? 새 질문 작성하기
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
