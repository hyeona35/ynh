import React from "react";
import { AvatarThemeId, getAvatarGradient } from "@/types/qna";

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

const SIZE_CLASSES: Record<AvatarSize, string> = {
  xs: "w-6 h-6 text-[11px]",
  sm: "w-10 h-10 text-sm",
  md: "w-11 h-11 text-base",
  lg: "w-12 h-12 text-lg",
  xl: "w-36 h-36 text-[60px]",
};

interface AvatarProps {
  initial: string;
  theme?: AvatarThemeId;
  solidColor?: string;
  size?: AvatarSize;
  className?: string;
}

export function Avatar({
  initial,
  theme = "blue-purple",
  solidColor,
  size = "md",
  className = "",
}: AvatarProps) {
  const style = solidColor
    ? { backgroundColor: solidColor }
    : { background: getAvatarGradient(theme) };

  return (
    <div
      style={style}
      className={`rounded-full flex items-center justify-center text-white font-medium select-none shrink-0 ${SIZE_CLASSES[size]} ${className}`}
      aria-hidden="true"
    >
      {initial}
    </div>
  );
}
