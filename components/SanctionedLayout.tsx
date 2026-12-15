"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Download, Expand, X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { Modal } from "./Modal";

const views = [
  { label: "Approved layout", src: "/images/sanctioned-layout-map.png" },
  { label: "Site roads", src: "/images/gallery/oct-avenue-flowering-median.webp" },
];

export function SanctionedLayout({
  onOpenEnquiry,
  onOpenBrochure,
}: {
  onOpenEnquiry: (source: string) => void;
  onOpenBrochure: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [large, setLarge] = useState(false);
  const [zoom, setZoom] = useState(1);
  const pane = useRef<HTMLDivElement>(null);
  const view = views[index];
  function reset() {
    setZoom(1);
    pane.current?.scrollTo(0, 0);
  }
  function zoomBy(delta: number) {
    const el = pane.current;
    if (!el) return;
    const ratio = (zoom + delta) / zoom;
    const left = (el.scrollLeft + el.clientWidth / 2) * ratio - el.clientWidth / 2;
    const top = (el.scrollTop + el.clientHeight / 2) * ratio - el.clientHeight / 2;
    setZoom(zoom + delta);
    requestAnimationFrame(() => el.scrollTo(left, top));
  }
  return (
    <section id="layout" className="estate-band stone">
      <div className="estate-wrap estate-pair">
        <div>
          <p className="eyebrow">HDUDA &amp; NA-KJP</p>
          <h2>The approved layout</h2>
          <p>
            Trace the internal roads and plot boundaries. Open the plan to inspect plot numbers, then ask the
            team which sites are available.
          </p>
          <div className="estate-tabs">
            {views.map((v, i) => (
              <button key={v.src} aria-pressed={index === i} onClick={() => setIndex(i)}>
                {v.label}
              </button>
            ))}
          </div>
          <div className="estate-links">
            <button onClick={() => onOpenEnquiry("Available plot numbers")}>Request available plots</button>
            <button onClick={onOpenBrochure}>
              <Download size={16} /> Brochure
            </button>
          </div>
        </div>
        <button className="plan-view" onClick={() => setLarge(true)} aria-label={"Expand " + view.label}>
          <Image
            src={view.src}
            alt={view.label}
            fill
            sizes="(max-width:760px) 95vw,560px"
            className={index === 0 ? "object-contain" : "object-cover"}
          />
          <span>
            <Expand size={16} /> Enlarge
          </span>
        </button>
      </div>
      <Modal
        open={large}
        onClose={() => {
          reset();
          setLarge(false);
        }}
      >
        <div className="plan-dialog">
          <div className="viewer-tools">
            <h3>{view.label}</h3>
            <button aria-label="Zoom out" disabled={zoom === 1} onClick={() => zoomBy(-1)}>
              <ZoomOut />
            </button>
            <button aria-label="Zoom in" disabled={zoom === 6} onClick={() => zoomBy(1)}>
              <ZoomIn />
            </button>
            <button aria-label="Reset zoom" onClick={reset}>
              <RotateCcw />
            </button>
            <button
              aria-label="Close viewer"
              onClick={() => {
                reset();
                setLarge(false);
              }}
            >
              <X />
            </button>
          </div>
          <div className="plan-scroll" ref={pane}>
            <div className="relative" style={{ width: zoom * 100 + "%", height: zoom * 100 + "%" }}>
              <Image unoptimized fill className="object-contain" src={view.src} alt={view.label} />
            </div>
          </div>
          <a className="flex gap-2 items-center justify-center py-3" download href={view.src}>
            <Download size={16} /> Download {view.label.toLowerCase()}
          </a>
        </div>
      </Modal>
    </section>
  );
}
