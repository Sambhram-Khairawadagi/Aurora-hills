"use client";

import React, { useId } from "react";
import { BUDGET_OPTIONS, LOCATION_OPTIONS, TIMELINE_OPTIONS } from "@/lib/buyer-qualification";

export const emptyBuyerDetails = { budget: "", location_fit: "", purchase_timeline: "", qualification_version: "2026-12-01", measurement_email: "", measurement_consent: false, visit_preference: "" };
export type BuyerDetailsValue = typeof emptyBuyerDetails;

export function BuyerDetails({ value, onChange, visit = false }: { value: BuyerDetailsValue; onChange: (value: BuyerDetailsValue) => void; visit?: boolean }) {
  const id = useId();
  const field = "mt-1 w-full rounded-xl border border-emerald-200 bg-white px-3 py-3 text-base text-forest-950";
  return (
    <fieldset className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 text-forest-950">
      <legend className="px-1 text-sm font-semibold">Find a plot that fits your plans</legend>
      <div className="mt-3 space-y-3">
        <p className="text-sm">Aurora Hills is in Dharwad. Villa plots start at ₹42 lakh.</p>
        <label className="block text-sm" htmlFor={`${id}-budget`}>Your plot budget (required)
          <select required id={`${id}-budget`} className={field} value={value.budget} onChange={e => onChange({ ...value, budget: e.target.value })}>
            <option value="" disabled>Select your budget</option>
            {BUDGET_OPTIONS.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label className="block text-sm" htmlFor={`${id}-location`}>Would a plot in Dharwad suit you? (required)
          <select required id={`${id}-location`} className={field} value={value.location_fit} onChange={e => onChange({ ...value, location_fit: e.target.value })}>
            <option value="" disabled>Select your location preference</option>
            {LOCATION_OPTIONS.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label className="block text-sm" htmlFor={`${id}-timeline`}>When are you considering a purchase? (required)
          <select required id={`${id}-timeline`} className={field} value={value.purchase_timeline} onChange={e => onChange({ ...value, purchase_timeline: e.target.value })}>
            <option value="" disabled>Select your timeline</option>
            {TIMELINE_OPTIONS.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
        {(value.budget === "Below ₹42 lakh" || value.location_fit === "I only want Hubli") && <p role="status" className="text-sm text-amber-950 bg-amber-50 rounded-lg p-3">This project is in Dharwad, with villa plots from ₹42 lakh. You can still request information; our team will discuss whether it fits your plans.</p>}
        {!visit && <label className="block text-sm" htmlFor={`${id}-date`}>Preferred site visit date (optional)
          <input type="date" id={`${id}-date`} className={field} min={new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" })}
            value={value.visit_preference} onChange={e => onChange({ ...value, visit_preference: e.target.value })} />
          <span className="text-xs">Our team will confirm a time with you.</span>
        </label>}
        <details><summary className="cursor-pointer text-sm py-2">Email and measurement preference (optional)</summary>
        <label className="block text-sm" htmlFor={`${id}-email`}>Email for your enquiry (optional)
          <input id={`${id}-email`} type="email" autoComplete="email" className={field} value={value.measurement_email} onChange={e => onChange({ ...value, measurement_email: e.target.value })} />
        </label>
        <label className="flex items-start gap-2 text-xs leading-relaxed" htmlFor={`${id}-consent`}>
          <input id={`${id}-consent`} type="checkbox" className="mt-1 h-4 w-4 shrink-0" checked={value.measurement_consent} onChange={e => onChange({ ...value, measurement_consent: e.target.checked })} />
          <span>Optional: allow my email and phone number to be shared securely with Google to measure which ads lead to enquiries. This does not affect my enquiry. <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="underline">Privacy policy</a></span>
        </label>
        </details>
      </div>
    </fieldset>
  );
}
