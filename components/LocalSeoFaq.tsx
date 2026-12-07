"use client";

import { DirectAnswerHub } from "@/components/DirectAnswerHub";

interface LocalSeoFaqProps {
  onOpenEnquiry: (source?: string, requirement?: string) => void;
  onOpenBrochure: () => void;
  onOpenSiteVisit?: () => void;
}

// Keep the legacy entry point aligned with the current, shared buyer answers.
export function LocalSeoFaq({ onOpenEnquiry, onOpenSiteVisit }: LocalSeoFaqProps) {
  return <DirectAnswerHub onOpenEnquiry={() => onOpenEnquiry("Buyer questions")} onOpenSiteVisit={onOpenSiteVisit} />;
}
