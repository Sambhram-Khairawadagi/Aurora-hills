"use client";

import { Modal } from "@/components/Modal";
import React, { useState, useEffect } from "react";
import { X, Calendar, CheckCircle2, ShieldCheck, Sparkles, Clock, Car } from "lucide-react";
import confetti from "canvas-confetti";
import { EnquirySteps, mobileDigits } from "@/components/EnquirySteps";
import { BuyerDetails, emptyBuyerDetails } from "@/components/BuyerDetails";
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
    email: "",
    preferred_date: "",
    preferred_time: "10:00 AM",
    visitors: 2,
    requirement: "Not decided yet",
    transport_required: "Yes",
    message: "",
  });

  const [buyerDetails, setBuyerDetails] = useState(emptyBuyerDetails);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
      setErrorMsg("");
      setBuyerDetails(emptyBuyerDetails);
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

      const res = await fetch("/api/site-visits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          message: "Plot preference: " + formData.requirement,
          name: finalName,
          phone: cleanPhone,
          source: finalSource,
          ...utmParams,
          ...buyerDetails,
          email: buyerDetails.measurement_email.trim(),
        }),
      });

      const data = await res.json();
      const submissionId = data.lead_id || data.visit_id;
      if (res.ok && data.success && submissionId) {
        setSubmitted(true);
        confetti({ particleCount: 70, spread: 80 });
        trackLeadSubmit(finalSource, "Site Visit Request", { submissionId, email: buyerDetails.measurement_email, phone: cleanPhone, consent: buyerDetails.measurement_consent });
        return true;
      } else {
        setErrorMsg(data.error || "Failed to schedule. Please call us.");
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
              Thank you{formData.name.trim() ? `, ${formData.name.trim()}` : ""}. Our tour manager will contact you at <strong>+91 {formData.phone.replace(/[^0-9]/g, "")}</strong> to confirm availability, your visit time and pickup arrangements for <strong>{formData.preferred_date}</strong>.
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

            <EnquirySteps placement="visit" name={formData.name} phone={formData.phone}
              loading={loading} onSubmit={handleSubmit} contact={<>
                {/* Free Cab Pickup Highlight */}
                <div className="p-2.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs font-bold flex items-center gap-2">
                  <span className="text-base flex-shrink-0">🚗</span>
                  <span><strong>Complimentary Cab Pickup &amp; Drop:</strong> Available across Hubli or Dharwad for your family site visit.</span>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                    Full Name <span className="text-rose-600 font-bold">*</span>
                  </label>
                  <input
                    type="text" autoComplete="name" minLength={2}
                    required placeholder="e.g. Dr. Patil / Ramesh"
                    aria-label="Full name" value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 neu-input text-forest-950 placeholder-charcoal-400 text-base"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel" autoComplete="tel-national" inputMode="numeric"  pattern="[6-9][0-9]{9}"
                      required
                      placeholder="10-digit mobile"
                      aria-label="Mobile number" value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: mobileDigits(e.target.value) })}
                      className="w-full px-3.5 py-2.5 neu-input text-forest-950 placeholder-charcoal-400 text-base"
                    />
                  </div>

                  <label className="text-sm font-semibold">Plot size
                    <select className="mt-1 w-full rounded-xl border p-3 text-base" aria-label="Plot size" value={formData.requirement}
                      onChange={e => setFormData({ ...formData, requirement: e.target.value })}>
                      {["Not decided yet", "30x40", "30x50", "40x60"].map(size => <option key={size}>{size}</option>)}
                    </select>
                  </label>
                </div>
              </>}>
              <div className="grid gap-3">
                            <div>
                              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                                Preferred Date *
                              </label>
                              <input
                                type="date"
                                min={new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" })}
                                required
                                aria-label="Preferred visit date" value={formData.preferred_date}
                                onChange={(e) => setFormData({ ...formData, preferred_date: e.target.value })}
                                className="w-full px-3.5 py-2.5 neu-input text-forest-950 text-base"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                                Time Slot
                              </label>
                              <select
                                aria-label="Visit time" value={formData.preferred_time}
                                onChange={(e) => setFormData({ ...formData, preferred_time: e.target.value })}
                                className="w-full px-3.5 py-2.5 neu-input text-forest-950 text-base bg-[#F0F4ED]"
                              >
                                <option value="10:00 AM">Morning (10:00 AM)</option>
                                <option value="11:30 AM">Morning (11:30 AM)</option>
                                <option value="02:30 PM">Afternoon (02:30 PM)</option>
                                <option value="04:30 PM">Evening (04:30 PM)</option>
                              </select>
                            </div>

                            <div>
                              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                                Pickup Needed?
                              </label>
                              <select
                                aria-label="Pickup needed" value={formData.transport_required}
                                onChange={(e) => setFormData({ ...formData, transport_required: e.target.value })}
                                className="w-full px-3.5 py-2.5 neu-input text-forest-950 text-base bg-[#F0F4ED]"
                              >
                                <option value="Yes">Yes (Complimentary Pickup)</option>
                                <option value="No">No (Own Vehicle)</option>
                              </select>
                            </div>
                          </div>

                          <BuyerDetails visit value={buyerDetails} onChange={setBuyerDetails} />

                          {errorMsg && (
                            <div role="alert" className="p-2.5 bg-red-100 border border-red-300 rounded-xl text-red-700 text-xs font-semibold">
                              {errorMsg}
                            </div>
                          )}

                          <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 rounded-full bg-emerald-700 hover:from-emerald-500 hover:to-green-600 text-white font-semibold text-xs sm:text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-transform hover:scale-[1.01] active:scale-[0.99]"
                          >
                            <Calendar className="w-4 h-4" />
                            <span>{loading ? "Booking..." : "Request Site Visit"}</span>
                          </button>
            </EnquirySteps>

          </>
        )}
      </div>
    </Modal>
  );
};
