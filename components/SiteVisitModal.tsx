"use client";

import { Modal } from "@/components/Modal";
import React, { useState, useEffect } from "react";
import { X, Calendar, CheckCircle2, ShieldCheck, Sparkles, Clock, Car } from "lucide-react";
import confetti from "canvas-confetti";
import { EnquiryForm } from "@/components/EnquiryForm";
import { getStoredUtm } from "@/lib/utm";
import { trackLeadSubmit } from "@/lib/gtag";

interface SiteVisitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SiteVisitModal: React.FC<SiteVisitModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    requirement: "Site Visit Request",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
      setErrorMsg("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    const cleanPhone = formData.phone;
    const trimmedName = formData.name.trim();
    setLoading(true);
    setErrorMsg("");

    const finalName = trimmedName;

    try {
      const utmParams = getStoredUtm();
      const finalSource = utmParams.utm_source
        ? `${utmParams.utm_source} Site Visit (${utmParams.utm_campaign || "Website"})`
        : "Site Visit Modal";

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          message: "Call to arrange a site visit. Date, time and pickup are unconfirmed.",
          name: finalName,
          phone: cleanPhone,
          source: finalSource,
          ...utmParams,
        }),
      });

      const data = await res.json();
      const submissionId = data.lead_id;
      if (res.ok && data.success && submissionId) {
        setSubmitted(true);
        confetti({ particleCount: 70, spread: 80 });
        trackLeadSubmit(finalSource, "Site Visit Request", { submissionId });
        return true;
      } else {
        setErrorMsg(data.error || "Could not send your request. Please call us.");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
    return false;
  };

  return (
    <Modal open={isOpen} onClose={onClose}>
      <div className="bg-[#F7F9F6] border border-white/90 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-forest-950 shadow-2xl relative neu-card max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full neu-button text-charcoal-700 hover:text-forest-950 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="p-3 rounded-2xl neu-inset text-emerald-700">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-semibold font-sans text-forest-950">
              Arrange a Guided Site Visit
            </h3>
            <span className="text-sm text-charcoal-700 font-medium">Dharwad villa plots from ₹42 lakh</span>
          </div>
        </div>

        {submitted ? (
          <div className="text-center py-8 space-y-4 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-300 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold font-sans text-forest-950">
              Visit Request Received!
            </h4>
            <p className="text-sm text-charcoal-700 max-w-sm mx-auto font-medium">
              Thank you{formData.name.trim() ? `, ${formData.name.trim()}` : ""}. Our tour manager will contact you at <strong>+91 {formData.phone.replace(/[^0-9]/g, "")}</strong> to arrange your visit date, time and pickup.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-green-500 text-white text-xs font-bold uppercase tracking-wider shadow-md"
            >
              Done
            </button>
          </div>
        ) : (
          <>

            <EnquiryForm placement="visit" name={formData.name} phone={formData.phone}
              setName={name => setFormData(prev => ({ ...prev, name }))}
              setPhone={phone => setFormData(prev => ({ ...prev, phone }))}
              loading={loading} error={errorMsg} onSubmit={handleSubmit} />

          </>
        )}
      </div>
    </Modal>
  );
};
