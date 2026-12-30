import React from "react";
import { splitByKeyword } from "@/lib/time";

interface HighlightTextProps {
  text: string;
  keyword: string;
  className?: string;
}

export function HighlightText({ text, keyword, className = "" }: HighlightTextProps) {
  const segments = splitByKeyword(text, keyword);

  return (
    <span className={className}>
      {segments.map((seg, idx) =>
        seg.highlight ? (
          <mark
            key={idx}
            className="bg-transparent text-[#2563EB] font-bold"
          >
            {seg.text}
          </mark>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        )
      )}
    </span>
  );
}
