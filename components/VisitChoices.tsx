"use client";

import { CalendarDays, MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/projectData";
import { trackWhatsAppClick } from "@/lib/gtag";

// A choice opens a draft only. Neither a second lead nor an appointment is recorded.
export function VisitChoices({ requirement = "" }: { requirement?: string }) {
  const size = requirement.match(/\b(30x40|30x50|40x60)\b/i)?.[1];
  const intro = `Hi, I enquired about ${size ? size + " " : ""}villa plots at Aurora Hills, Kelgeri, Dharwad.`;
  const choices = [
    ["Weekend visit", "Could I visit this weekend? Please share available times and pickup options."],
    ["Weekday visit", "Could I visit on a weekday? Please share available times and pickup options."],
    ["Written quote", "Please share available plots and a written quote showing the land price and additional costs separately."],
  ];
  return (
    <div className="mt-4 text-center text-sm text-emerald-950">
      <p>Optional · Choose a request to send on WhatsApp</p>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {choices.map(([label, message], index) => (
          <a key={label} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-800 px-4 font-semibold hover:bg-emerald-50"
            href={"https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(intro + " " + message)}
            target="_blank" rel="noopener noreferrer" onClick={trackWhatsAppClick}>
            {index === 2 ? <MessageCircle size={16} /> : <CalendarDays size={16} />}
            {label}
          </a>
        ))}
      </div>
      <p className="mt-2 text-xs">Our team will confirm your visit time by phone.</p>
    </div>
  );
}
