"use client";

import { Modal } from "@/components/Modal";
import React, { useState, useEffect } from "react";
import { X, Send, CheckCircle2, ShieldCheck, Sparkles, Phone, Mail, User } from "lucide-react";
import confetti from "canvas-confetti";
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
          ...utmParams,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success && data.lead_id) {
        setSubmitted(true);
        confetti({ particleCount: 70, spread: 80 });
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
      <div className="bg-[#F7F9F6] border border-white/90 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-forest-950 shadow-2xl relative neu-card max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full neu-button text-charcoal-700 hover:text-forest-950 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5 pr-10">
          <div className="p-3 rounded-2xl neu-inset text-emerald-700">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-semibold font-sans text-forest-950">
              {submitted ? "Request received" : "Get Available Plots & Prices"}
            </h3>
            <span className="text-xs sm:text-sm text-charcoal-700 font-medium">The Aurora Hills • Dharwad</span>
          </div>
        </div>

        {!submitted && (
          <p className="text-sm text-gray-600 mb-5">Villa plots start at ₹42 lakh.</p>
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
              We’ve received your request for the Aurora Hills layout and price sheet. Our team will contact you on the number you provided with current prices and availability.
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

            <EnquiryForm placement="enquiry" name={formData.name} phone={formData.phone}
              setName={name => setFormData(prev => ({ ...prev, name }))}
              setPhone={phone => setFormData(prev => ({ ...prev, phone }))}
              loading={loading} error={errorMsg} onSubmit={handleSubmit} />
            {/* WhatsApp Alternative CTA */}
                        <a
                          href={`https://wa.me/918970198701?text=${encodeURIComponent("Hi, I am interested in The Aurora Hills plots in Dharwad. Please share pricing and layout plan details.")}`}
                          onClick={trackWhatsAppClick}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-3 rounded-full border-2 border-[#25D366] text-[#128C5E] font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#25D366] hover:text-white transition-all duration-200"
                        >
                          <span>💬</span>
                          <span>WhatsApp Instead</span>
                        </a>

                        <p className="text-center text-xs text-charcoal-600 font-medium">
                          🔒 Your number is safe. Our team will contact you about this enquiry.
                        </p>
          </>
        )}
      </div>
    </Modal>
  );
};
