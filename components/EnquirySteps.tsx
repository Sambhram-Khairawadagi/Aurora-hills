"use client";

import React, { useEffect, useRef, useState } from "react";
import { trackEnquiryStage } from "@/lib/gtag";

export function mobileDigits(input: string) {
  return input.replace(/\D/g, "").replace(/^(?:91|0)(?=[6-9]\d{9}$)/, "");
}

type Props = {
  placement: "hero" | "enquiry" | "footer" | "visit";
  contact: React.ReactNode;
  children: React.ReactNode;
  name: string;
  phone: string;
  loading: boolean;
  onSubmit: (event: React.FormEvent) => Promise<boolean>;
};

export function EnquirySteps({ placement, contact, children, name, phone, loading, onSubmit }: Props) {
  const [plans, setPlans] = useState(false);
  const [error, setError] = useState("");
  const stage = useRef<"idle" | "started" | "plans" | "sent">("idle");
  const busy = useRef(false);
  const heading = useRef<HTMLParagraphElement>(null);
  const moved = useRef(false);

  function start() {
    if (stage.current !== "idle") return;
    stage.current = "started";
    trackEnquiryStage(placement, "start");
  }

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [plans]);

  useEffect(() => {
    function exit() {
      if (!busy.current && (stage.current === "started" || stage.current === "plans")) {
        trackEnquiryStage(placement, stage.current === "plans" ? "exit_plans" : "exit_contact");
        stage.current = "idle";
      }
    }
    window.addEventListener("pagehide", exit);
    return () => {
      window.removeEventListener("pagehide", exit);
      exit();
    };
  }, [placement]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || loading || stage.current === "sent") return;
    start();
    if (!plans) {
      if (name.trim().length < 2 || !/^[6-9]\d{9}$/.test(phone)) {
        setError("Enter your full name and a valid 10-digit Indian mobile number.");
        return;
      }
      setError("");
      moved.current = true;
      setPlans(true);
      if (stage.current !== "plans") trackEnquiryStage(placement, "plans");
      stage.current = "plans";
      return;
    }
    busy.current = true;
    try {
      if (await onSubmit(event)) {
        stage.current = "sent";
        trackEnquiryStage(placement, "complete");
      } else {
        trackEnquiryStage(placement, "error");
      }
    } finally {
      busy.current = false;
    }
  }

  return (
    <form onSubmit={submit} onChange={start} className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <p ref={heading} tabIndex={-1} aria-live="polite" className="scroll-mt-28 text-sm font-semibold text-emerald-900">
          {plans ? "2 of 2 · Buying plans" : "1 of 2 · Contact & plot size"}
        </p>
        {plans && <button type="button" disabled={loading} onClick={() => setPlans(false)}
          className="min-h-[44px] px-2 text-sm text-emerald-800 underline">Back</button>}
      </div>
      <div aria-hidden="true" className="h-1 rounded-full bg-emerald-100">
        <div className={`h-full rounded-full bg-emerald-700 ${plans ? "w-full" : "w-1/2"}`} />
      </div>
      {plans ? children : <>
        {(placement === "hero" || placement === "footer") && (
          <p className="text-sm font-medium text-forest-950">Dharwad villa plots from ₹42 lakh</p>
        )}
        {contact}
        {error && <p role="alert" className="text-sm text-rose-800">{error}</p>}
        <button type="submit" className="w-full rounded-xl bg-emerald-800 p-3.5 font-semibold text-white hover:bg-emerald-900">
          Continue to buying plans
        </button>
        <p className="text-center text-xs text-gray-600">Your enquiry is sent only after step 2.</p>
      </>}
    </form>
  );
}
