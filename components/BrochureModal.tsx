"use client";

import { Modal } from "@/components/Modal";
import React, { useState, useEffect } from "react";
import { X, Download, CheckCircle2 } from "lucide-react";
import { getStoredUtm } from "@/lib/utm";
import { trackBrochureRequest, trackBrochureDownload } from "@/lib/gtag";
import { EnquiryForm } from "@/components/EnquiryForm";

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [downloadReady, setDownloadReady] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setDownloadReady(false);
      setErrorMsg("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    setErrorMsg("");
    setLoading(true);

    const trimmedName = name.trim();
    const finalName = trimmedName;

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: finalName,
          phone,
          requirement: "Digital Brochure Download",
          purpose: "Both",
          source: "Brochure Modal Form",
          ...getStoredUtm(),
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        setErrorMsg(result.error || "We could not save your request. Please try again.");
        return false;
      }
      trackBrochureRequest();
      setDownloadReady(true);
      return true;
    } catch {
      setErrorMsg("Your request could not be sent. Please try again or call our team.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={isOpen} onClose={onClose}>
      <div className="lead-dialog">
        <button type="button" className="lead-close" onClick={onClose} aria-label="Close modal">
          <X size={19} />
        </button>
        <h3>Project brochure</h3>
        {!downloadReady && <p>Enter your details to get the PDF.</p>}

        {downloadReady ? (
          <div className="text-center py-6 space-y-4 animate-fade-in">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-300 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h4 className="text-lg font-semibold font-sans text-forest-950">Your Brochure Is Ready</h4>
            <p className="text-sm text-charcoal-700 font-medium">
              Save the PDF to review the layout and amenities.
            </p>
            <a
              href="/brochure/the-aurora-hills-brochure.pdf"
              onClick={() => trackBrochureDownload("brochure")}
              download
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-green-500 text-white text-xs font-bold uppercase tracking-wider shadow-md"
            >
              <Download className="w-4 h-4" /> Download PDF
            </a>
          </div>
        ) : (
          <EnquiryForm
            placement="brochure"
            name={name}
            phone={phone}
            setName={setName}
            setPhone={setPhone}
            loading={loading}
            error={errorMsg}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </Modal>
  );
};
