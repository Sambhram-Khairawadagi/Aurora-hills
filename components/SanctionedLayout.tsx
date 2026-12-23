"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowUpRight, Download, Maximize2 } from "lucide-react";

const PlotViewer = dynamic(() => import("./PlotViewer"), {
  ssr: false,
  loading: () => <p role="status">Opening layout…</p>,
});

export function SanctionedLayout({
  onOpenEnquiry,
  onOpenBrochure,
}: {
  onOpenEnquiry: (source: string, requirement: string) => void;
  onOpenBrochure: () => void;
}) {
  const [open, setOpen] = useState(false);
  const last = useRef<number>();
  return (
    <section className="estate-band estate-wrap plot-spread" id="layout">
      <div id="buyer-information">
        <div id="why-aurora" />
        <p className="eyebrow">01 / The layout</p>
        <h2>Find your plot</h2>
        <p>Choose a size for a quote or explore the HDUDA layout.</p>
        <div className="dimensions">
          {[
            [30, 40],
            [30, 50],
            [40, 60],
          ].map(([w, d]) => (
            <button key={d} onClick={() => onOpenEnquiry("Plot size", "Villa plot " + w + "x" + d + " ft")}>
              <span>
                {w} × {d} <small>ft</small>
              </span>
              <span>{(w * d).toLocaleString("en-IN")} sq ft</span>
              <ArrowUpRight size={20} />
            </button>
          ))}
        </div>
        <button className="brochure-link" onClick={onOpenBrochure}>
          <Download size={17} /> Project brochure
        </button>
      </div>
      <button className="atlas-preview" onClick={() => setOpen(true)}>
        <Image
          src="/images/master-plan-2d.jpg"
          width={1206}
          height={1456}
          sizes="(max-width:760px) 92vw, 660px"
          alt="Numbered plot layout of The Aurora Hills"
        />
        <span>
          <Maximize2 size={17} /> Open interactive map
        </span>
      </button>
      {open && (
        <PlotViewer
          initial={last.current}
          onClose={() => setOpen(false)}
          onSelect={(id) => {
            last.current = id;
            setOpen(false);
            onOpenEnquiry("Plot map", "Plot no. " + id + " · Check price and availability");
          }}
        />
      )}
    </section>
  );
}
