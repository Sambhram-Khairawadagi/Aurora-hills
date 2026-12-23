"use client";
import { useState } from "react";

import { X } from "lucide-react";
const tours = [
  {
    title: "Project overview",
    src: "/videos/aurora-hills-main-web.mp4",
    poster: "/images/welcome-gate-sunset.jpg",
  },
  { title: "Site walkthrough", src: "/videos/drone-1-web.mp4", poster: "/images/posters/drone-1-poster.jpg" },
  {
    title: "Aerial flyover",
    src: "/videos/drone-2-compressed.mp4",
    poster: "/images/posters/drone-2-poster.jpg",
  },
  { title: "Hillside views", src: "/videos/drone-3-web.mp4", poster: "/images/posters/drone-3-poster.jpg" },
  {
    title: "Development tour",
    src: "/videos/drone-4-compressed.mp4",
    poster: "/images/posters/drone-4-poster.jpg",
  },
];
export function DevelopmentVideo({ onClose }: { onClose: () => void }) {
  const [selected, setSelected] = useState(0);
  const tour = tours[selected];
  return (
    <section id="development" className="film">
      <div className="viewer-tools">
        <h2 className="mr-auto">{tour.title}</h2>
        <button onClick={onClose} aria-label="Close film">
          <X />
        </button>
      </div>
      <video
        key={tour.src}
        src={tour.src}
        poster={tour.poster}
        autoPlay
        muted
        controls
        playsInline
        aria-label={tour.title}
      />
      <div className="estate-tabs">
        {tours.map((item, i) => (
          <button key={item.src} aria-pressed={i === selected} onClick={() => setSelected(i)}>
            {item.title}
          </button>
        ))}
      </div>
    </section>
  );
}
