"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";

import { Modal } from "@/components/Modal";

import { Amenities } from "@/components/Amenities";
import { SanctionedLayout } from "@/components/SanctionedLayout";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { getStoredUtm } from "@/lib/utm";
import "./estate.css";

const DevelopmentVideo = dynamic(
  () => import("@/components/DevelopmentVideo").then((m) => m.DevelopmentVideo),
  {
    ssr: false,
    loading: () => (
      <p className="bg-white p-6" role="status">
        Loading film…
      </p>
    ),
  },
);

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
  const [tour, setTour] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [enquirySource, setEnquirySource] = useState("Direct CTA");
  const [enquiryRequirement, setEnquiryRequirement] = useState("");

  const [isSiteVisitOpen, setIsSiteVisitOpen] = useState(false);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [isQROpen, setIsQROpen] = useState(false);
  useEffect(() => {
    getStoredUtm();
    if (window.location.hash === "#development") setTour(true);
    if (window.location.hash === "#site-visit") {
      setIsSiteVisitOpen(true);
      window.history.replaceState(
        window.history.state,
        "",
        window.location.pathname + window.location.search,
      );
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
        <Hero onVisit={handleOpenSiteVisit} />
        <nav className="hill-trail" aria-label="Explore Aurora Hills">
          <a href="#hero">Hillside</a>
          <a href="#layout">Plot layout</a>
          <a href="#amenities">Lifestyle</a>
        </nav>
        <SanctionedLayout onOpenEnquiry={handleOpenEnquiry} onOpenBrochure={handleOpenBrochure} />
        <Gallery onTour={() => setTour(true)} />
        <Amenities />
        <LocationConnectivity onVisit={handleOpenSiteVisit} />
        <DirectAnswerHub />
        {tour && (
          <Modal open onClose={() => setTour(false)}>
            <DevelopmentVideo onClose={() => setTour(false)} />
          </Modal>
        )}
      </main>
      <Footer onOpenBrochure={handleOpenBrochure} onOpenQR={handleOpenQR} />
      <FloatingActions onOpenSiteVisit={handleOpenSiteVisit} />

      {isEnquiryOpen && (
        <EnquiryModal
          isOpen={isEnquiryOpen}
          onClose={() => setIsEnquiryOpen(false)}
          source={enquirySource}
          defaultRequirement={enquiryRequirement}
        />
      )}

      {isSiteVisitOpen && (
        <SiteVisitModal isOpen={isSiteVisitOpen} onClose={() => setIsSiteVisitOpen(false)} />
      )}

      {isBrochureOpen && <BrochureModal isOpen={isBrochureOpen} onClose={() => setIsBrochureOpen(false)} />}

      {isQROpen && <QRCodeModal isOpen={isQROpen} onClose={() => setIsQROpen(false)} />}
    </div>
  );
}
