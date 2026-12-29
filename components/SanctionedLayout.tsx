"use client";

import Image from "next/image";
import { ArrowUpRight, Download, Maximize2, Minus, Plus } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

export function SanctionedLayout({
  onOpenEnquiry,
  onOpenBrochure,
}: {
  onOpenEnquiry: (source: string, requirement: string) => void;
  onOpenBrochure: () => void;
}) {
  const [zoom, setZoom] = useState(1);
  const viewport = useRef<HTMLDivElement>(null);
  function resize(next: number) {
    const box = viewport.current;
    if (!box) return;
    const x = (box.scrollLeft + box.clientWidth / 2) / zoom;
    const y = (box.scrollTop + box.clientHeight / 2) / zoom;
    // Apply the new dimensions before centring so the next input can pan immediately.
    flushSync(() => setZoom(next));
    box.scrollLeft = x * next - box.clientWidth / 2;
    box.scrollTop = y * next - box.clientHeight / 2;
  }
  return (
    <section className="estate-band estate-wrap plot-spread" id="layout">
      <div id="buyer-information">
        <div id="why-aurora" />
        <p className="eyebrow">01 / The layout</p>
        <h2>Villa plot sizes</h2>
        <p>
          <a href="/plot-sizes-in-dharwad" className="underline underline-offset-4">Compare plot sizes</a>
          {" "}or choose a size for a written quote with land price and additional costs listed separately.
        </p>
        <div className="dimensions">
          {[
            [30, 40],
            [30, 50],
            [40, 60],
          ].map(([w, d]) => (
            <button key={d} onClick={() => onOpenEnquiry("Plot size", "Villa plot " + w + "x" + d + " ft")}>
              <span>
                {w} × {d}
              </span>
              <span>{(w * d).toLocaleString("en-IN")} sq ft</span>
              <ArrowUpRight size={20} />
            </button>
          ))}
        </div>
        <button className="brochure-link" onClick={onOpenBrochure}>
          <Download size={17} /> Project brochure
        </button>
        <div className="tour-action">
          <a href="/explore-3d">Explore the layout in 3D <ArrowUpRight size={18} /></a>
          <small>Illustrative plot positions. Ask us to confirm availability.</small>
        </div>
      </div>
      <figure className="layout-sheet">
        <div className="plan-tools" role="group" aria-label="Layout zoom">
          <button disabled={zoom === 1} aria-label="Zoom out" onClick={() => resize(zoom - 1)}>
            <Minus size={18} />
          </button>
          <output aria-label="Zoom level">{zoom * 100}%</output>
          <button disabled={zoom === 4} aria-label="Zoom in" onClick={() => resize(zoom + 1)}>
            <Plus size={18} />
          </button>
          <button disabled={zoom === 1} onClick={() => resize(1)}>
            Reset
          </button>
        </div>
        <div
          className="plan-window"
          ref={viewport}
          onKeyDown={(event) => {
            if (zoom === 1 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            const dx = Number(event.key === "ArrowRight") - Number(event.key === "ArrowLeft");
            const dy = Number(event.key === "ArrowDown") - Number(event.key === "ArrowUp");
            if (!dx && !dy) return;
            event.preventDefault();
            event.currentTarget.scrollBy(dx * 48, dy * 48);
          }}
          tabIndex={0}
          role="region"
          aria-label="Illustrated layout"
          aria-describedby="plan-help"
        >
          <a
            href={zoom === 1 ? "/images/aurora-layout-hd.jpg" : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open illustrated layout in a new tab"
            style={{ display: "block", width: zoom * 100 + "%" }}
          >
            <picture>
              {zoom >= 3 && <source srcSet="/images/aurora-layout-hd.jpg" />}
              <source media="(max-width:760px)" srcSet="/images/aurora-layout-mobile.webp" />
              <Image
                src="/images/aurora-layout.webp"
                width={1344}
                height={1728}
                unoptimized
                alt="Illustrated layout of The Aurora Hills with numbered plots, roads and green spaces"
              />
            </picture>
          </a>
        </div>
        <p id="plan-help">
          Zoom in and swipe or use arrow keys to explore. Confirm individual plot sizes and facing with the
          team.
        </p>
        <a
          className="layout-print"
          href="/images/aurora-layout-hd.jpg"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the high-resolution layout in a new tab to zoom in on plot numbers"
        >
          <span>
            <Maximize2 size={16} /> View HD layout
          </span>
        </a>
        <figcaption>
          <span>Illustrated plan</span>
          <a className="brochure-link" href="/images/master-plan-2d.jpg" download="Aurora-Hills-Layout.jpg">
            <Download size={16} /> Download original
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
