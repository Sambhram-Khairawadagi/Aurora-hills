"use client";

import { useEffect } from "react";
import { getStoredUtm } from "@/lib/utm";
import Link from "next/link";
import { guides } from "@/lib/seo";

export function GuideLinks({ current }: { current?: keyof typeof guides }) {
  useEffect(() => { getStoredUtm(); }, []);
  return (
    <nav aria-label="Buyer guides" className="flex flex-wrap gap-3">
      {Object.entries(guides).filter(([key]) => key !== current).map(([, guide]) => (
        <Link href={guide.path} key={guide.path} className="rounded-xl border border-emerald-800/30 bg-white px-4 py-3 text-sm font-semibold text-emerald-900 hover:bg-emerald-50">
          {guide.label} <span aria-hidden="true">→</span>
        </Link>
      ))}
    </nav>
  );
}
