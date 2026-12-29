"use client";

import { Modal } from "@/components/Modal";
import { VisitChoices } from "./VisitChoices";
import React, { useState, useEffect } from "react";
import { X, CheckCircle2, MessageCircle } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";

import { getStoredUtm } from "@/lib/utm";
import { trackLeadSubmit, trackWhatsAppClick } from "@/lib/gtag";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  source?: string;
  defaultRequirement?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  source = "Modal Form",
  defaultRequirement = "",
}) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    requirement: defaultRequirement || "Plot enquiry",
    preferred_contact: "Phone",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setFormData((prev) => ({ ...prev, requirement: defaultRequirement || "Plot enquiry" }));
  }, [defaultRequirement]);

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
        ? `${utmParams.utm_source} (${utmParams.utm_campaign || source})`
        : source;

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          name: finalName,
          phone: cleanPhone,
          source: finalSource,
          form_origin: source,
          ...utmParams,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success && data.lead_id) {
        setSubmitted(true);
        trackLeadSubmit(finalSource, formData.requirement, { submissionId: data.lead_id });
        return true;
      } else {
        setErrorMsg(data.error || "Submission failed. Please try again.");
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
        <h3>{submitted ? "Request received" : "Request a quote"}</h3>
        {!submitted && (
          <p>
            {defaultRequirement
              ? defaultRequirement.replace("x", " × ") + " · Dharwad"
              : "Current prices and availability by phone."}
          </p>
        )}

        {submitted ? (
          <div className="text-center py-8 space-y-4 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-300 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-semibold font-sans text-forest-950">
              Thank You{formData.name.trim() ? `, ${formData.name.trim()}` : ""}!
            </h4>
            <p className="text-sm text-charcoal-700 max-w-sm mx-auto font-medium">
              Our team will call you with the available plots and a price breakdown.
            </p>
            <VisitChoices requirement={formData.requirement} />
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
              placement="enquiry"
              name={formData.name}
              phone={formData.phone}
              setName={(name) => setFormData((prev) => ({ ...prev, name }))}
              setPhone={(phone) => setFormData((prev) => ({ ...prev, phone }))}
              loading={loading}
              error={errorMsg}
              onSubmit={handleSubmit}
            />
            {/* WhatsApp Alternative CTA */}
            <a
              href={`https://wa.me/918970198701?text=${encodeURIComponent("Please share prices and availability for " + (defaultRequirement || "villa plots") + " at The Aurora Hills, Dharwad.")}`}
              onClick={trackWhatsAppClick}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto flex items-center justify-center gap-2 py-4 text-sm text-emerald-900"
            >
              <MessageCircle size={16} />
              <span>Chat on WhatsApp</span>
            </a>
          </>
        )}
      </div>
    </Modal>
  );
};
