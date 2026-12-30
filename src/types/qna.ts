export type AvatarThemeId =
  | "blue-purple"
  | "ocean-cyan"
  | "emerald-mint"
  | "sunset-coral"
  | "rose-pink"
  | "amber-gold";

export interface AvatarTheme {
  id: AvatarThemeId;
  label: string;
  gradient: string;
}

export const AVATAR_THEMES: AvatarTheme[] = [
  {
    id: "blue-purple",
    label: "블루 퍼플",
    gradient: "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)",
  },
  {
    id: "ocean-cyan",
    label: "오션 블루",
    gradient: "linear-gradient(135deg, #0284C7 0%, #38BDF8 100%)",
  },
  {
    id: "emerald-mint",
    label: "에메랄드",
    gradient: "linear-gradient(135deg, #059669 0%, #34D399 100%)",
  },
  {
    id: "sunset-coral",
    label: "선셋 코랄",
    gradient: "linear-gradient(135deg, #EA580C 0%, #F43F5E 100%)",
  },
  {
    id: "rose-pink",
    label: "로즈 핑크",
    gradient: "linear-gradient(135deg, #DB2777 0%, #A855F7 100%)",
  },
  {
    id: "amber-gold",
    label: "앰버 골드",
    gradient: "linear-gradient(135deg, #D97706 0%, #FACC15 100%)",
  },
];

export function getAvatarGradient(themeId?: AvatarThemeId): string {
  const found = AVATAR_THEMES.find((t) => t.id === themeId);
  return found ? found.gradient : AVATAR_THEMES[0].gradient;
}

export interface UserProfile {
  className: string;
  studentNumber: string;
  name: string;
  initial: string;
  avatarTheme: AvatarThemeId;
}

export interface Answer {
  id: string;
  authorName: string;
  authorInitial: string;
  authorColor: string;
  content: string;
  createdAt: number;
}

export interface Question {
  id: string;
  title: string;
  content: string;
  authorName: string;
  authorClass: string;
  authorInitial: string;
  authorTheme: AvatarThemeId;
  isMine?: boolean;
  status: "incomplete" | "complete";
  createdAt: number;
  answers: Answer[];
}
