"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Images } from "lucide-react";
import { Modal } from "./Modal";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "avenue-median",
    title: "Dual-Lane Asphalt Avenue with Flowering Median",
    category: "roads",
    src: "/images/gallery/oct-avenue-flowering-median.webp",
  },
  {
    id: "hillside-plots",
    title: "Terraced Hillside Villa Plots & Panoramic Contours",
    category: "plots",
    src: "/images/gallery/oct-panoramic-hillside-plots.webp",
  },
  {
    id: "hilltop-staircase",
    title: "Landscaped Hilltop Staircase & Water Reservoir Deck",
    category: "infra",
    src: "/images/gallery/oct-hilltop-staircase-reservoir.webp",
  },
  {
    id: "main-boulevard",
    title: "Central Avenue Looking Towards Hilltop Reservoir",
    category: "roads",
    src: "/images/gallery/oct-main-boulevard-water-tank.webp",
  },
  {
    id: "plot-demarcation",
    title: "Individual Villa Plot Demarcation (Plot #184)",
    category: "plots",
    src: "/images/gallery/oct-demarcated-plot-marker-184.webp",
  },
  {
    id: "flowerbeds-kerbs",
    title: "Landscaped Kerbside Flowerbeds & Survey Markers",
    category: "roads",
    src: "/images/gallery/oct-landscaped-kerbs-flowerbeds.webp",
  },
  {
    id: "paver-crossroads",
    title: "Finished Paver Pedestrian Footpaths & Crossroads",
    category: "infra",
    src: "/images/gallery/oct-paver-walkways-crossroads.webp",
  },
  {
    id: "underground-power",
    title: "Underground Power Feeder Pillars & Electrification",
    category: "infra",
    src: "/images/gallery/oct-underground-power-feeder.webp",
  },
  {
    id: "hduda-billboard",
    title: "Official HDUDA & NA-KJP Approved Site Billboard",
    category: "plan",
    src: "/images/gallery/oct-hduda-approved-billboard.webp",
  },
  {
    id: "rose-garden-median",
    title: "Blooming Rose Garden Along Central Median",
    category: "roads",
    src: "/images/gallery/oct-central-median-rose-garden.webp",
  },
  {
    id: "avenue-plantations",
    title: "Dual Sidewalks, Transformers & Tree Plantations",
    category: "infra",
    src: "/images/gallery/oct-avenue-plantations-utilities.webp",
  },
  {
    id: "hilltop-approach",
    title: "Hilltop Approach Road & Elevated Contours",
    category: "plots",
    src: "/images/gallery/oct-hilltop-approach-boulevard.webp",
  },
  {
    id: "security-arch",
    title: "Grand Entrance Welcome Arch & Main Boulevard",
    category: "roads",
    src: "/images/gallery/oct-security-arch-gateway-boulevard.webp",
  },
  {
    id: "paver-laying",
    title: "Interlocking Paver Laying & Avenue Tree Planting",
    category: "roads",
    src: "/images/gallery/oct-paver-laying-avenue-trees.webp",
  },
  {
    id: "perimeter-fence",
    title: "Perimeter Security Fence & Royal Palm Plantations",
    category: "roads",
    src: "/images/gallery/oct-perimeter-fence-palm-plantations.webp",
  },
  {
    id: "boundary-fence",
    title: "Boundary Landscaping & Plantation Along Roadway",
    category: "roads",
    src: "/images/gallery/oct-boundary-fence-ornamental-greenery.webp",
  },
  {
    id: "panoramic-vista",
    title: "Panoramic Hillside Vista of Terraced Plots & Roads",
    category: "plots",
    src: "/images/gallery/oct-panoramic-terraced-layout-vista.webp",
  },
  {
    id: "retaining-wall",
    title: "Contoured Retaining Wall & Amphitheater Tiering",
    category: "plots",
    src: "/images/gallery/oct-stepped-retaining-wall-contour.webp",
  },
  {
    id: "water-reservoir-boulevard",
    title: "Overhead Water Tank & Hilltop Boulevard Access",
    category: "infra",
    src: "/images/gallery/oct-hilltop-water-reservoir-boulevard.webp",
  },
  {
    id: "transformer-substation",
    title: "Electrical Transformer Substation & Level Plots",
    category: "infra",
    src: "/images/gallery/oct-electrical-transformer-contour.webp",
  },
  {
    id: "paver-power-pillar",
    title: "Finished Paver Footpath & Underground Power Pillar",
    category: "infra",
    src: "/images/gallery/oct-paver-footpath-power-pillar.webp",
  },
  {
    id: "utility-power-pole",
    title: "Electrification Distribution Mast & Storm Drainage",
    category: "infra",
    src: "/images/gallery/oct-utility-power-pole-drainage.webp",
  },
  {
    id: "underground-water-network",
    title: "Underground High-Pressure Water Supply Pipeline",
    category: "infra",
    src: "/images/gallery/oct-underground-water-pipeline.webp",
  },
  {
    id: "sanctioned-masterplan",
    title: "Project layout",
    category: "plan",
    src: "/images/master-plan-2d.jpg",
  },
];

const categories = [
  ["all", "All"],
  ["roads", "Roads"],
  ["plots", "Plots"],
  ["infra", "Utilities"],
  ["plan", "Plan"],
];
const featured = ["main-boulevard", "hillside-plots", "hilltop-staircase"];

export function Gallery({ onTour }: { onTour: () => void }) {
  const [category, setCategory] = useState("all");
  const [index, setIndex] = useState<number | null>(null);
  const start = useRef<number | null>(null);
  const items = category === "all" ? galleryItems : galleryItems.filter((i) => i.category === category);
  const photos =
    category === "all"
      ? featured.map((id) => galleryItems.find((item) => item.id === id)!)
      : items.slice(0, 3);
  const current = index === null ? null : items[index];
  function change(delta: number) {
    setIndex((prev) => (prev === null ? null : (prev + delta + items.length) % items.length));
  }
  return (
    <section className="estate-band" id="gallery">
      <div className="estate-wrap">
        <div className="gallery-heading">
          <div>
            <p className="eyebrow">02 / Site photography</p>
            <h2>Along the avenue</h2>
          </div>
          <div className="estate-tabs">
            {categories.map(([key, label]) => (
              <button key={key} aria-pressed={category === key} onClick={() => setCategory(key)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="photo-grid">
          {photos.map((item) => (
            <button
              key={item.id}
              aria-label={"View " + item.title}
              onClick={() => setIndex(items.indexOf(item))}
            >
              <Image fill sizes="(max-width:760px) 94vw, 700px" src={item.src} alt={item.title} />
            </button>
          ))}
        </div>
        <div className="estate-links justify-between">
          <button onClick={() => setIndex(0)}>
            <Images size={18} /> View gallery ({items.length})
          </button>
          <button onClick={onTour}>Watch site films ↗</button>
        </div>
      </div>
      <Modal open={current !== null} onClose={() => setIndex(null)}>
        {current && (
          <div
            className="photo-dialog"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") change(-1);
              if (e.key === "ArrowRight") change(1);
            }}
          >
            <div className="viewer-tools">
              <h3>
                Gallery · {(index ?? 0) + 1} / {items.length}
              </h3>
              <button aria-label="Previous photo" onClick={() => change(-1)}>
                <ChevronLeft />
              </button>
              <button aria-label="Next photo" onClick={() => change(1)}>
                <ChevronRight />
              </button>
              <button aria-label="Close gallery" onClick={() => setIndex(null)}>
                <X />
              </button>
            </div>
            <div
              className="relative flex-1 touch-pan-y"
              onTouchStart={(e) => {
                start.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (start.current === null) return;
                const diff = start.current - e.changedTouches[0].clientX;
                if (Math.abs(diff) > 45) change(Math.sign(diff));
                start.current = null;
              }}
            >
              <Image fill sizes="100vw" className="object-contain" src={current.src} alt={current.title} />
            </div>
            <p aria-live="polite">{current.title}</p>
          </div>
        )}
      </Modal>
    </section>
  );
}
