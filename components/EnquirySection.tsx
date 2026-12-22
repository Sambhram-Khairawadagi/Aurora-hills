"use client";

import React, { useState } from "react";
import { Phone, User, Send, CheckCircle2, ShieldCheck, Sparkles, Download, MessageSquare } from "lucide-react";
import confetti from "canvas-confetti";
import { EnquiryForm } from "@/components/EnquiryForm";
import { CONTACT_NUMBERS, WHATSAPP_NUMBER } from "@/lib/projectData";
import { getStoredUtm } from "@/lib/utm";
import { trackLeadSubmit, trackPhoneClick, trackWhatsAppClick, trackBrochureDownload } from "@/lib/gtag";

interface EnquirySectionProps {
  onSuccess?: () => void;
}

export const EnquirySection: React.FC<EnquirySectionProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    requirement: "Plot enquiry",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async () => {
    const cleanPhone = formData.phone;
    const trimmedName = formData.name.trim();
    setLoading(true);
    setErrorMsg("");

    try {
      const utmParams = getStoredUtm();
      const finalSource = utmParams.utm_source
        ? `${utmParams.utm_source} (${utmParams.utm_campaign || "Footer Enquiry Form"})`
        : "Footer Enquiry Form";

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: cleanPhone,
          requirement: formData.requirement,
          purpose: "Plot Purchase / Investment",
          preferred_contact: "Phone",
          message: "Submitted via main website contact section.",
          source: finalSource,
          ...utmParams,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success && data.lead_id) {
        setSubmitted(true);
        confetti({ particleCount: 75, spread: 85 });
        trackLeadSubmit(finalSource, formData.requirement, { submissionId: data.lead_id });
        if (onSuccess) onSuccess();
        return true;
      } else {
        setErrorMsg(data.error || "Submission failed. Please call us directly.");
      }
    } catch {
      setErrorMsg("Network error. Please call our sales desk directly.");
    } finally {
      setLoading(false);
    }
    return false;
  };

  const salesPhone = CONTACT_NUMBERS[0] || "8970198701";

  return (
    <section id="contact" className="py-20 lg:py-28 vibrant-section-glow text-forest-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* Left Column: Direct Call Desk & Trust Badges */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full vibrant-badge-emerald text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Direct Developer Desk
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-sans text-forest-950 tracking-tight leading-tight">
              Get in Touch for <br />
              <span className="vibrant-text-gradient">Exclusive Plot Pricing</span>
            </h2>

            <p className="text-charcoal-700 text-sm sm:text-base leading-relaxed font-normal">
              Speak directly with our senior consultant to review HDUDA sanctions, check available plot numbers, and discuss your plot requirements.
            </p>

            {/* Direct Telephone Numbers Card */}
            <div className="p-6 rounded-3xl vibrant-card shadow-lg space-y-3">
              <div className="text-xs uppercase tracking-wider font-extrabold text-emerald-800">
                Official Helpline Numbers (Click to Call):
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CONTACT_NUMBERS.map((num, idx) => (
                  <a
                    key={idx}
                    href={`tel:${num.replace(/\s+/g, "")}`}
                    onClick={() => trackPhoneClick(num)}
                    className="p-3 rounded-2xl bg-white border border-emerald-200/80 text-forest-950 hover:text-emerald-700 text-xs font-bold flex items-center gap-2 transition-all hover:scale-105 shadow-sm group"
                  >
                    <div className="p-1.5 rounded-lg vibrant-icon-emerald">
                      <Phone className="w-3.5 h-3.5 text-white group-hover:scale-110 transition-transform" />
                    </div>
                    <span>{num}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Guarantees Pill */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-emerald-900 font-bold">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Privacy</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Zero Brokerage</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>SBI Loan Approved</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Converting 3-Field Lead Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-b from-white to-emerald-50/50 border-2 border-emerald-400/50 shadow-2xl shadow-emerald-950/10">
              {submitted ? (
                <div className="text-center py-10 space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-300 flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black font-sans text-forest-950">
                    Enquiry Received!
                  </h3>
                  <p className="text-sm text-charcoal-700 max-w-md mx-auto">
                    Thank you, <strong className="text-emerald-700">{formData.name}</strong>. We’ll call you at <strong>{formData.phone}</strong> with current prices, available plots and site visit options.
                  </p>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        `Hi, I submitted an enquiry at The Aurora Hills. Please send details.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={trackWhatsAppClick}
                      className="px-5 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider shadow-md hover:bg-[#1ebd5a] transition-all"
                    >
                      Chat on WhatsApp 🟢
                    </a>
                    <a
                      href="/brochure/the-aurora-hills-brochure.pdf"
                      onClick={() => trackBrochureDownload("footer")}
                      download
                      className="px-5 py-2.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold uppercase tracking-wider hover:bg-emerald-200 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" /> Download Brochure PDF
                    </a>
                  </div>
                </div>
              ) : (
                <div>
                  <>

                    <EnquiryForm placement="footer" name={formData.name} phone={formData.phone}
              setName={name => setFormData(prev => ({ ...prev, name }))}
              setPhone={phone => setFormData(prev => ({ ...prev, phone }))}
              loading={loading} error={errorMsg} onSubmit={handleSubmit} />
                    {/* WhatsApp Quick Alternative */}
                                        <div className="pt-2 text-center">
                                          <span className="text-xs text-charcoal-600 block mb-1.5 font-medium">or prefer chatting right away?</span>
                                          <a
                                            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                                              "Hi, I am interested in The Aurora Hills plots in Dharwad. Please share details and pricing on WhatsApp."
                                            )}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={trackWhatsAppClick}
                                            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-800 hover:text-emerald-950 hover:underline"
                                          >
                                            <span className="w-2 h-2 rounded-full bg-[#25D366]" />
                                            <span>Chat Directly with Sales Desk on WhatsApp</span>
                                          </a>
                                        </div>
                  </>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
