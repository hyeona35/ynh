"use client";

import React from "react";
import { MobileShell } from "@/components/MobileShell";
import { KeywordSearchView } from "@/components/KeywordSearchView";
import { BottomNav } from "@/components/BottomNav";

export default function SearchPage() {
  return (
    <MobileShell>
      <KeywordSearchView mode="search" />
      <BottomNav />
    </MobileShell>
  );
}
