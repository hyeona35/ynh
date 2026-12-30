import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { formatRelativeTime, splitByKeyword } from "../time.ts";
import { BASE_SEED_TIME, createInitialQuestions } from "../mockData.ts";
import { AVATAR_THEMES, getAvatarGradient } from "../../types/qna.ts";
import {
  createUniqueId,
  isValidAvatarTheme,
  sanitizeQuestions,
  sanitizeUserProfile,
} from "../storage.ts";

describe("formatRelativeTime", () => {
  const NOW = 1_700_000_000_000;

  it("handles now, seconds, and future timestamps safely", () => {
    assert.equal(formatRelativeTime(NOW, NOW), "방금 전");
    assert.equal(formatRelativeTime(NOW + 10_000, NOW), "방금 전");
    assert.equal(formatRelativeTime(NOW - 59_000, NOW), "방금 전");
  });

  it("formats minutes, hours, days, and months", () => {
    assert.equal(formatRelativeTime(NOW - 60_000, NOW), "1분 전");
    assert.equal(formatRelativeTime(NOW - 59 * 60_000, NOW), "59분 전");
    assert.equal(formatRelativeTime(NOW - 60 * 60_000, NOW), "1시간 전");
    assert.equal(formatRelativeTime(NOW - 2 * 3_600_000, NOW), "2시간 전");
    assert.equal(formatRelativeTime(NOW - 5 * 3_600_000, NOW), "5시간 전");
    assert.equal(formatRelativeTime(NOW - 24 * 3_600_000, NOW), "1일 전");
    assert.equal(formatRelativeTime(NOW - 30 * 86_400_000, NOW), "1개월 전");
  });
});

describe("splitByKeyword", () => {
  it("returns unhighlighted text for empty or whitespace keyword", () => {
    assert.deepEqual(splitByKeyword("미적분 치환적분", ""), [
      { text: "미적분 치환적분", highlight: false },
    ]);
    assert.deepEqual(splitByKeyword("미적분 치환적분", "   "), [
      { text: "미적분 치환적분", highlight: false },
    ]);
  });

  it("highlights Korean and case-insensitive English matches", () => {
    assert.deepEqual(splitByKeyword("영어 What과 what 구별", "what"), [
      { text: "영어 ", highlight: false },
      { text: "What", highlight: true },
      { text: "과 ", highlight: false },
      { text: "what", highlight: true },
      { text: " 구별", highlight: false },
    ]);
  });

  it("escapes regex metacharacters safely", () => {
    assert.deepEqual(splitByKeyword("공식 (a+b)^2 확인", "(a+b)"), [
      { text: "공식 ", highlight: false },
      { text: "(a+b)", highlight: true },
      { text: "^2 확인", highlight: false },
    ]);
  });
});

describe("seed data & avatar themes", () => {
  it("creates deterministic seed questions with both complete and incomplete items", () => {
    const questions = createInitialQuestions(BASE_SEED_TIME);
    assert.ok(questions.length >= 4);
    assert.ok(questions.some((q) => q.isMine && q.status === "incomplete"));
    assert.ok(questions.some((q) => q.isMine && q.status === "complete"));
    assert.equal(formatRelativeTime(questions[0].createdAt, BASE_SEED_TIME), "2시간 전");
    assert.equal(formatRelativeTime(questions[1].createdAt, BASE_SEED_TIME), "5시간 전");
  });

  it("resolves avatar gradients with fallback", () => {
    assert.equal(getAvatarGradient("emerald-mint"), AVATAR_THEMES[2].gradient);
    assert.equal(getAvatarGradient(undefined), AVATAR_THEMES[0].gradient);
  });
});

describe("storage sanitization & unique IDs", () => {
  it("validates avatar theme IDs", () => {
    for (const theme of AVATAR_THEMES) {
      assert.equal(isValidAvatarTheme(theme.id), true);
    }
    assert.equal(isValidAvatarTheme("invalid-theme"), false);
    assert.equal(isValidAvatarTheme(null), false);
  });

  it("sanitizes valid user profiles and rejects malformed ones", () => {
    assert.equal(sanitizeUserProfile(null), null);
    assert.equal(sanitizeUserProfile({ name: 123 }), null);
    assert.equal(sanitizeUserProfile({ name: "홍길동", className: "", studentNumber: "1" }), null);

    const cleaned = sanitizeUserProfile({
      name: "  홍길동 ",
      className: "2학년 7반",
      studentNumber: "21",
      avatarTheme: "bogus",
    });
    assert.deepEqual(cleaned, {
      name: "홍길동",
      className: "2학년 7반",
      studentNumber: "21",
      initial: "홍",
      avatarTheme: "blue-purple",
    });
  });

  it("rejects malformed question arrays and accepts valid seed questions", () => {
    assert.equal(sanitizeQuestions(null), null);
    assert.equal(sanitizeQuestions([]), null);
    assert.equal(sanitizeQuestions([null, { id: "bad" }]), null);

    const seed = createInitialQuestions(BASE_SEED_TIME);
    const cleaned = sanitizeQuestions(seed);
    assert.ok(cleaned);
    assert.equal(cleaned.length, seed.length);
  });

  it("generates unique IDs even within the same millisecond", () => {
    const a = createUniqueId("q", 1700000000000);
    const b = createUniqueId("q", 1700000000000);
    assert.notEqual(a, b);
    assert.ok(a.startsWith("q-1700000000000-"));
    assert.ok(b.startsWith("q-1700000000000-"));
  });
});
