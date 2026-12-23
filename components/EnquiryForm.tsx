"use client";

import React, { useEffect, useRef, useState } from "react";
import { trackEnquiryStage } from "@/lib/gtag";

export function mobileDigits(input: string) {
  return input.replace(/\D/g, "").replace(/^(?:91|0)(?=[6-9]\d{9}$)/, "");
}

type Props = {
  placement: "hero" | "enquiry" | "footer" | "visit" | "brochure";
  name: string;
  phone: string;
  setName: (value: string) => void;
  setPhone: (value: string) => void;
  loading: boolean;
  error: string;
  onSubmit: () => Promise<boolean>;
};

export function EnquiryForm({ placement, name, phone, setName, setPhone, loading, error, onSubmit }: Props) {
  const [warning, setWarning] = useState("");
  const stage = useRef<"idle" | "started" | "sending" | "sent">("idle");
  function start() {
    if (stage.current !== "idle") return;
    stage.current = "started";
    trackEnquiryStage(placement, "start");
  }
  useEffect(() => {
    function exit() {
      if (stage.current === "started") {
        trackEnquiryStage(placement, "exit_contact");
        stage.current = "idle";
      }
    }
    window.addEventListener("pagehide", exit);
    return () => {
      window.removeEventListener("pagehide", exit);
      exit();
    };
  }, [placement]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (loading || stage.current === "sending" || stage.current === "sent") return;
    start();
    if (name.trim().length < 2 || !/^[6-9]\d{9}$/.test(phone)) {
      setWarning("Enter your name and a valid 10-digit Indian mobile number.");
      return;
    }
    setWarning("");
    stage.current = "sending";
    const sent = await onSubmit();
    stage.current = sent ? "sent" : "started";
    trackEnquiryStage(placement, sent ? "complete" : "error");
  }

  return (
    <form onSubmit={submit} onChange={start} className="space-y-4 pt-3 text-forest-950">
      <label className="block text-sm font-semibold">
        Name
        <input
          required
          name="name"
          autoComplete="name"
          placeholder="Your name"
          className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base font-normal focus:border-emerald-700"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label className="block text-sm font-semibold">
        Mobile number
        <span className="mt-1 flex items-center rounded-xl border border-gray-300 bg-white px-4 focus-within:border-emerald-700">
          <span aria-hidden="true" className="mr-3 text-base text-gray-600">
            +91
          </span>
          <input
            required
            type="tel"
            name="phone"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="10 digits"
            className="min-w-0 flex-1 bg-transparent py-3 text-base font-normal outline-none"
            value={phone}
            onChange={(e) => setPhone(mobileDigits(e.target.value))}
          />
        </span>
      </label>
      {(warning || error) && (
        <p role="alert" className="text-sm text-rose-800">
          {warning || error}
        </p>
      )}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-emerald-800 p-3.5 font-semibold text-white hover:bg-emerald-900 disabled:opacity-70"
      >
        {loading
          ? "Sending…"
          : placement === "visit"
            ? "Request a visit"
            : placement === "brochure"
              ? "Get brochure"
              : placement === "hero"
                ? "Get plot prices"
                : "Request prices"}
      </button>
    </form>
  );
}
