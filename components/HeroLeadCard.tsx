"use client";

import React, { useState } from "react";
import { Phone, CheckCircle2, ShieldCheck, MessageCircle, Download } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { getStoredUtm } from "@/lib/utm";
import { trackLeadSubmit, trackPhoneClick, trackWhatsAppClick, trackBrochureDownload } from "@/lib/gtag";
import { WHATSAPP_NUMBER, CONTACT_NUMBERS } from "@/lib/projectData";

interface HeroLeadCardProps {
  sourceTag?: string;
  className?: string;
}

export const HeroLeadCard: React.FC<HeroLeadCardProps> = ({
  sourceTag = "Hero Instant Form",
  className = "",
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async () => {
    const cleanPhone = phone;
    const trimmedName = name.trim();
    setLoading(true);
    setErrorMsg("");

    try {
      const utmParams = getStoredUtm();
      const finalSource = utmParams.utm_source
        ? `${utmParams.utm_source} (${utmParams.utm_campaign || sourceTag})`
        : sourceTag;

      const requirementStr = "Plot enquiry";

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: cleanPhone,
          requirement: requirementStr,
          purpose: "Plot Purchase / Investment",
          preferred_contact: "Phone",
          message: "Requested available plots and pricing.",
          source: finalSource,
          ...utmParams,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success && data.lead_id) {
        setSubmitted(true);
        trackLeadSubmit(finalSource, requirementStr, { submissionId: data.lead_id });

        return true;
      } else {
        setErrorMsg(data.error || "Submission failed. Please call us directly.");
      }
    } catch {
      setErrorMsg("Check your connection and try again, or call our team.");
    } finally {
      setLoading(false);
    }
    return false;
  };

  return (
    <div id="contact" className={"lead-panel " + className}>
      {!submitted ? (
        <>
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold font-sans text-forest-950 tracking-tight">
              Get Plot Prices &amp; Availability
            </h2>
            <p className="text-xs sm:text-sm text-forest-900/90 font-semibold mt-1 leading-relaxed">
              30×40 ft · 30×50 ft · 40×60 ft
            </p>
          </div>
          <EnquiryForm
            placement="hero"
            name={name}
            phone={phone}
            setName={setName}
            setPhone={setPhone}
            loading={loading}
            error={errorMsg}
            onSubmit={handleSubmit}
          />
          <p className="fine flex gap-2 items-center">
            <ShieldCheck size={16} className="shrink-0" /> We’ll call with a price breakdown, available plots and site visit options.
          </p>
          <div className="panel-links">
            <a
              href={"tel:+91" + CONTACT_NUMBERS[0].replace(/\s/g, "")}
              onClick={() => trackPhoneClick(CONTACT_NUMBERS[0])}
            >
              <Phone size={16} /> Call
            </a>
            <a
              href={
                "https://wa.me/" + WHATSAPP_NUMBER + "?text=Please%20share%20Aurora%20Hills%20plot%20prices"
              }
              onClick={trackWhatsAppClick}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} /> Prices on WhatsApp
            </a>
          </div>
        </>
      ) : (
        /* Instant Success Screen */
        <div className="py-6 text-center space-y-3 animate-fade-in">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-300 flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="font-serif text-2xl font-bold text-forest-950">Request received</h4>
          <p className="text-xs sm:text-sm text-gray-600 max-w-xs mx-auto leading-relaxed">
            We’ve received your request for the Aurora Hills layout and price sheet. Our team will contact you
            on the number you provided with current prices and availability.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                `Hi, I just submitted an enquiry for The Aurora Hills plots in Dharwad. I have a follow-up question.`,
              )}`}
              onClick={trackWhatsAppClick}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider shadow-sm hover:bg-[#1ebd5a] transition-all flex items-center justify-center gap-1.5"
            >
              Chat on WhatsApp
            </a>
            <a
              href="/brochure/the-aurora-hills-brochure.pdf"
              download="The-Aurora-Hills-Brochure.pdf"
              onClick={() => trackBrochureDownload("hero")}
              className="px-5 py-2.5 rounded-full bg-emerald-50 text-emerald-900 text-xs font-semibold uppercase tracking-wider border border-emerald-200 hover:bg-emerald-100 transition-all flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Download Brochure
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
