"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MobileShell } from "@/components/MobileShell";
import { useApp } from "@/context/AppContext";

export default function LoginPage() {
  const router = useRouter();
  const { login, user } = useApp();

  const [classNameDraft, setClassNameDraft] = useState<string | null>(null);
  const [studentNumberDraft, setStudentNumberDraft] = useState<string | null>(
    null,
  );
  const [nameDraft, setNameDraft] = useState<string | null>(null);
  const [error, setError] = useState("");

  const className = classNameDraft ?? user?.className ?? "";
  const studentNumber = studentNumberDraft ?? user?.studentNumber ?? "";
  const name = nameDraft ?? user?.name ?? "";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!className.trim() || !studentNumber.trim() || !name.trim()) {
      setError("반, 번호, 이름을 모두 입력해 주세요.");
      return;
    }
    setError("");
    login({ className, studentNumber, name });
    router.push("/home");
  };

  return (
    <MobileShell className="px-6 pt-6 pb-8">
      <header className="flex items-center mb-10">
        <Link
          href="/"
          aria-label="시작 화면으로"
          className="p-2 -ml-2 rounded-full text-neutral-500 hover:bg-neutral-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
      </header>

      <main className="flex-1 flex flex-col">
        <h1 className="text-[26px] font-extrabold tracking-tight text-neutral-950 text-center mb-12">
          기흥고 학습 Q&amp;A
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex-1 flex flex-col"
          noValidate
        >
          <div className="space-y-5">
            <div>
              <label
                htmlFor="login-class"
                className="block text-[14px] font-semibold text-neutral-800 mb-2 pl-1"
              >
                학번
              </label>
              <input
                id="login-class"
                type="text"
                value={className}
                onChange={(e) => {
                  setClassNameDraft(e.target.value);
                  if (error) setError("");
                }}
                placeholder="예: 203"
                autoComplete="organization"
                className="w-full rounded-2xl bg-[#F3F4F6] px-4 py-3.5 text-[15px] text-neutral-900 placeholder:text-neutral-400 outline-none focus:ring-2 focus:ring-[#3B82F6]/40 focus:bg-[#EEF2F6] transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="login-number"
                className="block text-[14px] font-semibold text-neutral-800 mb-2 pl-1"
              >
                번호
              </label>
              <input
                id="login-number"
                type="text"
                inputMode="numeric"
                value={studentNumber}
                onChange={(e) => {
                  setStudentNumberDraft(e.target.value);
                  if (error) setError("");
                }}
                placeholder="예: 15"
                className="w-full rounded-2xl bg-[#F3F4F6] px-4 py-3.5 text-[15px] text-neutral-900 placeholder:text-neutral-400 outline-none focus:ring-2 focus:ring-[#3B82F6]/40 focus:bg-[#EEF2F6] transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="login-name"
                className="block text-[14px] font-semibold text-neutral-800 mb-2 pl-1"
              >
                이름
              </label>
              <input
                id="login-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setNameDraft(e.target.value);
                  if (error) setError("");
                }}
                placeholder="예: 김기흥"
                autoComplete="name"
                className="w-full rounded-2xl bg-[#F3F4F6] px-4 py-3.5 text-[15px] text-neutral-900 placeholder:text-neutral-400 outline-none focus:ring-2 focus:ring-[#3B82F6]/40 focus:bg-[#EEF2F6] transition-all"
              />
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="mt-4 text-sm text-red-500 font-medium text-center"
            >
              {error}
            </p>
          )}

          <div className="mt-auto pt-10">
            <button
              type="submit"
              className="w-full py-4 rounded-[20px] bg-[#3B82F6] hover:bg-[#2563EB] active:scale-[0.99] text-white text-[17px] font-semibold shadow-sm transition-all cursor-pointer"
            >
              로그인
            </button>
          </div>
        </form>
      </main>
    </MobileShell>
  );
}
