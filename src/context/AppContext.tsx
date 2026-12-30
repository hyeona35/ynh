"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { AvatarThemeId, Question, UserProfile } from "@/types/qna";
import { BASE_SEED_TIME, createInitialQuestions } from "@/lib/mockData";
import {
  createUniqueId,
  deriveInitial,
  isValidAvatarTheme,
  sanitizeQuestions,
  sanitizeUserProfile,
} from "@/lib/storage";

const USER_STORAGE_KEY = "giheung_qna_user_v1";
const GUEST_THEME_STORAGE_KEY = "giheung_qna_guest_theme_v1";
const QUESTIONS_STORAGE_KEY = "giheung_qna_questions_v1";

const DEFAULT_GUEST_USER: UserProfile = {
  className: "2학년 3반",
  studentNumber: "15",
  name: "김기흥",
  initial: "A",
  avatarTheme: "blue-purple",
};

const RESPONDER_COLORS = [
  "#EF4444",
  "#22C55E",
  "#EAB308",
  "#3B82F6",
  "#8B5CF6",
  "#F97316",
];

interface StoreState {
  user: UserProfile | null;
  guestTheme: AvatarThemeId;
  questions: Question[];
  hydrated: boolean;
  now: number;
}

const SERVER_SNAPSHOT: StoreState = {
  user: null,
  guestTheme: "blue-purple",
  questions: createInitialQuestions(BASE_SEED_TIME),
  hydrated: false,
  now: BASE_SEED_TIME,
};

let state: StoreState = SERVER_SNAPSHOT;
let initializedClient = false;
let clockInterval: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) {
    listener();
  }
}

function initClientStore() {
  if (initializedClient || typeof window === "undefined") return;
  initializedClient = true;

  const clientNow = Date.now();
  let nextUser: UserProfile | null = null;
  let nextGuestTheme: AvatarThemeId = "blue-purple";
  let nextQuestions: Question[] = createInitialQuestions(clientNow);

  try {
    const savedUser = window.localStorage.getItem(USER_STORAGE_KEY);
    if (savedUser) {
      nextUser = sanitizeUserProfile(JSON.parse(savedUser));
    }
  } catch {
    // Ignore corrupted user storage
  }

  try {
    const savedTheme = window.localStorage.getItem(GUEST_THEME_STORAGE_KEY);
    if (isValidAvatarTheme(savedTheme)) {
      nextGuestTheme = savedTheme;
    }
  } catch {
    // Ignore storage errors
  }

  try {
    const savedQuestions = window.localStorage.getItem(QUESTIONS_STORAGE_KEY);
    if (savedQuestions) {
      const sanitized = sanitizeQuestions(JSON.parse(savedQuestions));
      if (sanitized) {
        nextQuestions = sanitized;
      }
    }
  } catch {
    // Ignore corrupted questions storage and keep defaults
  }

  state = {
    user: nextUser,
    guestTheme: nextGuestTheme,
    questions: nextQuestions,
    hydrated: true,
    now: clientNow,
  };
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (typeof window !== "undefined") {
    if (!initializedClient) {
      queueMicrotask(initClientStore);
    }
    if (!clockInterval) {
      clockInterval = setInterval(() => {
        state = { ...state, now: Date.now() };
        emit();
      }, 30_000);
    }
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && clockInterval) {
      clearInterval(clockInterval);
      clockInterval = null;
    }
  };
}

function getSnapshot(): StoreState {
  return state;
}

function getServerSnapshot(): StoreState {
  return SERVER_SNAPSHOT;
}

function persistUser(user: UserProfile | null) {
  try {
    if (user) {
      window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(USER_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function persistQuestions(questions: Question[]) {
  try {
    window.localStorage.setItem(QUESTIONS_STORAGE_KEY, JSON.stringify(questions));
  } catch {
    // Ignore storage errors
  }
}

function persistGuestTheme(theme: AvatarThemeId) {
  try {
    window.localStorage.setItem(GUEST_THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}

function loginAction({
  className,
  studentNumber,
  name,
}: {
  className: string;
  studentNumber: string;
  name: string;
}) {
  const nextUser: UserProfile = {
    className: className.trim(),
    studentNumber: studentNumber.trim(),
    name: name.trim(),
    initial: deriveInitial(name),
    avatarTheme: state.user?.avatarTheme ?? state.guestTheme,
  };
  state = { ...state, user: nextUser, now: Date.now() };
  persistUser(nextUser);
  emit();
}

function logoutAction() {
  state = { ...state, user: null, now: Date.now() };
  persistUser(null);
  emit();
}

function updateAvatarThemeAction(theme: AvatarThemeId) {
  if (state.user) {
    const updated: UserProfile = { ...state.user, avatarTheme: theme };
    state = { ...state, user: updated, now: Date.now() };
    persistUser(updated);
  } else {
    state = { ...state, guestTheme: theme, now: Date.now() };
    persistGuestTheme(theme);
  }
  emit();
}

function addQuestionAction({
  title,
  content,
}: {
  title: string;
  content: string;
}): Question {
  const current = state.user ?? { ...DEFAULT_GUEST_USER, avatarTheme: state.guestTheme };
  const now = Date.now();
  const newQuestion: Question = {
    id: createUniqueId("q", now),
    title: title.trim(),
    content: content.trim(),
    authorName: current.name,
    authorClass: current.className,
    authorInitial: current.initial,
    authorTheme: current.avatarTheme,
    isMine: true,
    status: "incomplete",
    createdAt: now,
    answers: [],
  };
  const nextQuestions = [newQuestion, ...state.questions];
  state = { ...state, questions: nextQuestions, now };
  persistQuestions(nextQuestions);
  emit();
  return newQuestion;
}

function addAnswerAction(questionId: string, content: string) {
  const trimmed = content.trim();
  if (!trimmed) return;
  const current = state.user ?? { ...DEFAULT_GUEST_USER, avatarTheme: state.guestTheme };
  const now = Date.now();
  const colorIndex =
    Math.abs(current.name.charCodeAt(0) || 0) % RESPONDER_COLORS.length;
  const newAnswer = {
    id: createUniqueId("a", now),
    authorName: current.name,
    authorInitial: current.initial,
    authorColor: RESPONDER_COLORS[colorIndex],
    content: trimmed,
    createdAt: now,
  };
  const nextQuestions = state.questions.map((q) =>
    q.id === questionId ? { ...q, answers: [...q.answers, newAnswer] } : q
  );
  state = { ...state, questions: nextQuestions, now };
  persistQuestions(nextQuestions);
  emit();
}

function toggleQuestionStatusAction(questionId: string) {
  const nextQuestions = state.questions.map((q) =>
    q.id === questionId
      ? {
          ...q,
          status: (q.status === "complete" ? "incomplete" : "complete") as
            | "complete"
            | "incomplete",
        }
      : q
  );
  state = { ...state, questions: nextQuestions, now: Date.now() };
  persistQuestions(nextQuestions);
  emit();
}

interface AppContextValue {
  user: UserProfile | null;
  activeUser: UserProfile;
  questions: Question[];
  hydrated: boolean;
  now: number;
  login: (data: { className: string; studentNumber: string; name: string }) => void;
  logout: () => void;
  updateAvatarTheme: (theme: AvatarThemeId) => void;
  addQuestion: (data: { title: string; content: string }) => Question;
  addAnswer: (questionId: string, content: string) => void;
  toggleQuestionStatus: (questionId: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const activeUser = snapshot.user ?? {
    ...DEFAULT_GUEST_USER,
    avatarTheme: snapshot.guestTheme,
  };

  return (
    <AppContext.Provider
      value={{
        user: snapshot.user,
        activeUser,
        questions: snapshot.questions,
        hydrated: snapshot.hydrated,
        now: snapshot.now,
        login: loginAction,
        logout: logoutAction,
        updateAvatarTheme: updateAvatarThemeAction,
        addQuestion: addQuestionAction,
        addAnswer: addAnswerAction,
        toggleQuestionStatus: toggleQuestionStatusAction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within AppProvider");
  }
  return ctx;
}
