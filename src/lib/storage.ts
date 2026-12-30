import type {
  Answer,
  AvatarThemeId,
  Question,
  UserProfile,
} from "@/types/qna";

const ALL_THEME_IDS: readonly AvatarThemeId[] = [
  "blue-purple",
  "ocean-cyan",
  "emerald-mint",
  "sunset-coral",
  "rose-pink",
  "amber-gold",
];

const VALID_THEME_IDS = new Set<string>(ALL_THEME_IDS);

let idCounter = 0;

export function isValidAvatarTheme(value: unknown): value is AvatarThemeId {
  return typeof value === "string" && VALID_THEME_IDS.has(value);
}

export function deriveInitial(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "A";
  return trimmed[0].toUpperCase();
}

export function createUniqueId(prefix: string, now: number = Date.now()): string {
  idCounter = (idCounter + 1) % 1_000_000;
  return `${prefix}-${now}-${idCounter}`;
}

export function sanitizeUserProfile(raw: unknown): UserProfile | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  if (
    typeof obj.name !== "string" ||
    !obj.name.trim() ||
    typeof obj.className !== "string" ||
    !obj.className.trim() ||
    typeof obj.studentNumber !== "string" ||
    !obj.studentNumber.trim()
  ) {
    return null;
  }

  const name = obj.name.trim();
  const initial =
    typeof obj.initial === "string" && obj.initial.trim().length > 0
      ? obj.initial.trim()[0].toUpperCase()
      : deriveInitial(name);

  return {
    className: obj.className.trim(),
    studentNumber: obj.studentNumber.trim(),
    name,
    initial,
    avatarTheme: isValidAvatarTheme(obj.avatarTheme)
      ? obj.avatarTheme
      : "blue-purple",
  };
}

function sanitizeAnswer(raw: unknown): Answer | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  if (
    typeof obj.id !== "string" ||
    !obj.id ||
    typeof obj.authorName !== "string" ||
    typeof obj.authorInitial !== "string" ||
    typeof obj.authorColor !== "string" ||
    typeof obj.content !== "string" ||
    typeof obj.createdAt !== "number" ||
    !Number.isFinite(obj.createdAt)
  ) {
    return null;
  }

  return {
    id: obj.id,
    authorName: obj.authorName,
    authorInitial: obj.authorInitial || deriveInitial(obj.authorName),
    authorColor: obj.authorColor,
    content: obj.content,
    createdAt: obj.createdAt,
  };
}

export function sanitizeQuestions(raw: unknown): Question[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;

  const result: Question[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const obj = item as Record<string, unknown>;
    if (
      typeof obj.id !== "string" ||
      !obj.id ||
      typeof obj.title !== "string" ||
      typeof obj.content !== "string" ||
      typeof obj.authorName !== "string" ||
      typeof obj.authorClass !== "string" ||
      typeof obj.authorInitial !== "string" ||
      (obj.status !== "incomplete" && obj.status !== "complete") ||
      typeof obj.createdAt !== "number" ||
      !Number.isFinite(obj.createdAt) ||
      !Array.isArray(obj.answers)
    ) {
      return null;
    }

    const answers: Answer[] = [];
    for (const ans of obj.answers) {
      const cleanAns = sanitizeAnswer(ans);
      if (!cleanAns) return null;
      answers.push(cleanAns);
    }

    result.push({
      id: obj.id,
      title: obj.title,
      content: obj.content,
      authorName: obj.authorName,
      authorClass: obj.authorClass,
      authorInitial: obj.authorInitial || deriveInitial(obj.authorName),
      authorTheme: isValidAvatarTheme(obj.authorTheme)
        ? obj.authorTheme
        : "blue-purple",
      isMine: Boolean(obj.isMine),
      status: obj.status,
      createdAt: obj.createdAt,
      answers,
    });
  }

  return result.length > 0 ? result : null;
}
