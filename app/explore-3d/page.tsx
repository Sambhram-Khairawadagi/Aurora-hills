import type { Metadata } from "next";
import { TownshipTour } from "./TownshipTour";
import "../estate.css";

export const metadata: Metadata = {
  title: "Explore Aurora Hills in 3D | Dharwad",
  description: "Explore the illustrated township, model villas and proposed clubhouse in Dharwad.",
  alternates: { canonical: "https://www.theaurorahills.com/explore-3d" },
  robots: { index: false, follow: true },
};

export default function TourPage() {
  return <TownshipTour />;
}
