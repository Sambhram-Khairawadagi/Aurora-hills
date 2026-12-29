"use client";

import { Modal } from "@/components/Modal";
import React, { useState, useEffect } from "react";
import { X, CheckCircle2 } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { getStoredUtm } from "@/lib/utm";
import { trackLeadSubmit } from "@/lib/gtag";
import { VisitChoices } from "./VisitChoices";

interface SiteVisitModalProps {
  isOpen: boolean;
  onClose: () => void;
  tourReference?: string;
}

export const SiteVisitModal: React.FC<SiteVisitModalProps> = ({ isOpen, onClose, tourReference }) => {
  const origin = tourReference ? "3D tour site visit" : "Site Visit Modal";
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    requirement: tourReference ? "Site Visit Request · " + tourReference : "Site Visit Request",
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
        : origin;

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          form_origin: origin,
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
      <div className="lead-dialog">
        <button type="button" className="lead-close" onClick={onClose} aria-label="Close modal">
          <X size={19} />
        </button>
        <h3>Visit Aurora Hills</h3>
        {!submitted && <p>{tourReference && <strong>{tourReference} · </strong>}Sunset Viewpoint, Kelgeri, Dharwad · Land from ₹42 lakh. We’ll call to confirm your tour and free pickup from Hubballi or Dharwad.</p>}

        {submitted ? (
          <div className="text-center py-8 space-y-4 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-300 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold font-sans text-forest-950">Request received</h4>
            <p className="text-sm text-charcoal-700 max-w-sm mx-auto font-medium">
              Thank you{formData.name.trim() ? `, ${formData.name.trim()}` : ""}. Our tour manager will
              contact you at <strong>+91 {formData.phone.replace(/[^0-9]/g, "")}</strong> to arrange your
              visit date, time and pickup.
            </p>
            <VisitChoices />
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-green-500 text-white text-xs font-bold uppercase tracking-wider shadow-md"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <EnquiryForm
              placement="visit"
              name={formData.name}
              phone={formData.phone}
              setName={(name) => setFormData((prev) => ({ ...prev, name }))}
              setPhone={(phone) => setFormData((prev) => ({ ...prev, phone }))}
              loading={loading}
              error={errorMsg}
              onSubmit={handleSubmit}
            />
          </>
        )}
      </div>
    </Modal>
  );
};
