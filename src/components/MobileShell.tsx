import React from "react";

interface MobileShellProps {
  children: React.ReactNode;
  className?: string;
}

export function MobileShell({ children, className = "" }: MobileShellProps) {
  return (
    <div className="min-h-dvh w-full bg-[#F3F5F9] flex justify-center">
      <div
        className={`w-full max-w-[430px] min-h-dvh bg-white sm:shadow-[0_0_40px_rgba(15,23,42,0.08)] sm:border-x sm:border-neutral-200/70 flex flex-col relative overflow-x-hidden ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
