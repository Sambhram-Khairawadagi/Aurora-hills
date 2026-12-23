"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";

const Quote = dynamic(() => import("./EnquiryModal").then((m) => m.EnquiryModal), { ssr: false });

export function PlotQuote({ width, depth }: { width: number; depth: number }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="guide-quote"
        aria-label={"Request a quote for " + width + " × " + depth + " ft"}
        onClick={() => setOpen(true)}
      >
        Request a quote <ArrowUpRight size={17} />
      </button>
      {open && (
        <Quote
          isOpen
          onClose={() => setOpen(false)}
          source="Plot size guide"
          defaultRequirement={"Villa plot " + width + "x" + depth + " ft"}
        />
      )}
    </>
  );
}
