"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustBadges } from "@/components/TrustBadges";

import { DevelopmentVideo } from "@/components/DevelopmentVideo";
import { Amenities } from "@/components/Amenities";
import { SanctionedLayout } from "@/components/SanctionedLayout";
import { Partners } from "@/components/Partners";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { getStoredUtm } from "@/lib/utm";
import "./estate.css";
import { BuyerInformation } from "@/components/BuyerInformation";

// Dynamically load heavy below-the-fold components

const Gallery = dynamic(() => import("@/components/Gallery").then((mod) => mod.Gallery), { ssr: true });

const LocationConnectivity = dynamic(
  () => import("@/components/LocationConnectivity").then((mod) => mod.LocationConnectivity),
  { ssr: true },
);

const DirectAnswerHub = dynamic(
  () => import("@/components/DirectAnswerHub").then((mod) => mod.DirectAnswerHub),
  { ssr: true },
);

// Dynamically load modals on-demand (zero impact on initial bundle)
const EnquiryModal = dynamic(() => import("@/components/EnquiryModal").then((mod) => mod.EnquiryModal), {
  ssr: false,
});

const SiteVisitModal = dynamic(
  () => import("@/components/SiteVisitModal").then((mod) => mod.SiteVisitModal),
  { ssr: false },
);

const BrochureModal = dynamic(() => import("@/components/BrochureModal").then((mod) => mod.BrochureModal), {
  ssr: false,
});

const QRCodeModal = dynamic(() => import("@/components/QRCodeModal").then((mod) => mod.QRCodeModal), {
  ssr: false,
});

export default function HomePage() {
  // Modal states
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [enquirySource, setEnquirySource] = useState("Direct CTA");
  const [enquiryRequirement, setEnquiryRequirement] = useState("");

  const [isSiteVisitOpen, setIsSiteVisitOpen] = useState(false);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [isQROpen, setIsQROpen] = useState(false);
  useEffect(() => {
    getStoredUtm();
    if (window.location.hash === "#site-visit") {
      setIsSiteVisitOpen(true);
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    if (process.env.NODE_ENV !== "production") return;
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event_name: "page_view",
        metadata: { path: "/" },
      }),
    }).catch(() => {});
  }, []);

  const handleOpenEnquiry = (source?: string, requirement?: string) => {
    setEnquirySource(source || "Direct CTA");
    setEnquiryRequirement(requirement || "");
    setIsEnquiryOpen(true);
  };

  const handleOpenSiteVisit = () => {
    setIsSiteVisitOpen(true);
  };

  const handleOpenBrochure = () => {
    setIsBrochureOpen(true);
  };

  const handleOpenQR = () => {
    setIsQROpen(true);
  };

  return (
    <div className="estate font-sans">
      <Navbar onOpenEnquiry={handleOpenEnquiry} />
      <main>
        <Hero onOpenSiteVisit={handleOpenSiteVisit} />
        <TrustBadges />
        <Gallery />
        <BuyerInformation onOpenEnquiry={handleOpenEnquiry} />
        <SanctionedLayout onOpenEnquiry={handleOpenEnquiry} onOpenBrochure={handleOpenBrochure} />
        <DevelopmentVideo onOpenSiteVisit={handleOpenSiteVisit} />
        <Amenities />
        <LocationConnectivity onOpenQR={handleOpenQR} />
        <Partners />
        <DirectAnswerHub />
        <section id="about" className="estate-band why-hills text-center">
          <div className="estate-wrap">
            <h2>Walk the plots at Sunset Viewpoint</h2>
            <p>Choose a time with our team. Pickup is complimentary in Dharwad and Hubli.</p>
            <div className="estate-links justify-center">
              <button className="estate-btn" onClick={handleOpenSiteVisit}>
                Book a private site visit
              </button>
              <button onClick={() => handleOpenEnquiry("Final Price Sheet CTA")}>Get plot prices</button>
            </div>
          </div>
        </section>
      </main>
      <Footer onOpenBrochure={handleOpenBrochure} onOpenQR={handleOpenQR} />
      <FloatingActions onOpenEnquiry={handleOpenEnquiry} onOpenSiteVisit={handleOpenSiteVisit} />

      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        source={enquirySource}
        defaultRequirement={enquiryRequirement}
      />

      <SiteVisitModal isOpen={isSiteVisitOpen} onClose={() => setIsSiteVisitOpen(false)} />

      <BrochureModal isOpen={isBrochureOpen} onClose={() => setIsBrochureOpen(false)} />

      <QRCodeModal isOpen={isQROpen} onClose={() => setIsQROpen(false)} />
    </div>
  );
}
