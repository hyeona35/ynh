"use client";

import React from "react";
import { MobileShell } from "@/components/MobileShell";
import { KeywordSearchView } from "@/components/KeywordSearchView";

export default function AskKeywordPage() {
  return (
    <MobileShell>
      <KeywordSearchView mode="ask" />
    </MobileShell>
  );
}
