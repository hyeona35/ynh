"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MobileShell } from "@/components/MobileShell";
import { useApp } from "@/context/AppContext";

function AskNewForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addQuestion } = useApp();

  const initialQuery = searchParams.get("q") ?? "";
  const [title, setTitle] = useState(initialQuery);
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("질문 제목과 내용을 모두 입력해 주세요.");
      return;
    }
    setError("");
    addQuestion({ title, content });
    router.push("/home");
  };

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/ask");
    }
  };

  return (
    <div className="flex-1 flex flex-col px-5 pt-6 pb-8">
      {/* Header matching Screen 6 (Q 질문하기) */}
      <header className="flex items-center gap-2.5 mb-8">
        <button
          type="button"
          onClick={handleBack}
          aria-label="뒤로 가기"
          className="p-1.5 -ml-1.5 rounded-full text-neutral-600 hover:bg-neutral-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="w-9 h-9 rounded-full bg-[#DBEAFE] text-[#2563EB] font-extrabold text-lg flex items-center justify-center">
          Q
        </span>
        <h1 className="text-[22px] font-bold text-[#2563EB] tracking-tight">
          질문하기
        </h1>
      </header>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col" noValidate>
        <div className="space-y-6 flex-1 flex flex-col">
          <div>
            <label
              htmlFor="question-title"
              className="block text-[15px] font-bold text-neutral-800 mb-2.5 pl-1"
            >
              질문 제목
            </label>
            <input
              id="question-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError("");
              }}
              placeholder="질문 제목을 입력해 주세요"
              maxLength={100}
              className="w-full rounded-2xl bg-[#EFF6FF] px-4 py-3.5 text-[15px] text-neutral-900 placeholder:text-[#93B4E8] outline-none focus:ring-2 focus:ring-[#3B82F6]/45 transition-all"
            />
          </div>

          <div className="flex-1 flex flex-col">
            <label
              htmlFor="question-content"
              className="block text-[15px] font-bold text-neutral-800 mb-2.5 pl-1"
            >
              질문 내용
            </label>
            <textarea
              id="question-content"
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                if (error) setError("");
              }}
              placeholder="궁금한 개념이나 풀이 과정을 자세히 적어주세요"
              rows={8}
              className="w-full flex-1 min-h-[220px] resize-none rounded-2xl bg-[#EFF6FF] px-4 py-4 text-[15px] leading-relaxed text-neutral-900 placeholder:text-[#93B4E8] outline-none focus:ring-2 focus:ring-[#3B82F6]/45 transition-all"
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-500 font-medium text-center">
            {error}
          </p>
        )}

        <div className="pt-8">
          <button
            type="submit"
            className="w-full py-4 rounded-[20px] bg-[#3B82F6] hover:bg-[#2563EB] active:scale-[0.99] text-white text-[17px] font-semibold shadow-sm transition-all cursor-pointer"
          >
            등록
          </button>
        </div>
      </form>
    </div>
  );
}

export default function AskNewPage() {
  return (
    <MobileShell>
      <Suspense fallback={<div className="flex-1" />}>
        <AskNewForm />
      </Suspense>
    </MobileShell>
  );
}
