"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { CONTACT_NUMBERS } from "@/lib/projectData";
import { trackPhoneClick } from "@/lib/gtag";

const links = [
  ["gallery", "Site photos"],
  ["buyer-information", "Plot sizes"],
  ["layout", "Layout"],
  ["amenities", "Amenities"],
  ["location", "Location"],
  ["faq", "FAQ"],
];

export function Navbar({ onOpenEnquiry }: { onOpenEnquiry: (source: string) => void }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const phone = CONTACT_NUMBERS[0];
  return (
    <header
      className="estate-nav"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="estate-wrap">
        <a href="#hero" onClick={() => setOpen(false)}>
          <Image
            priority
            src="/images/aurora-hills-logo-transparent.png"
            alt="The Aurora Hills"
            width={130}
            height={62}
            className="brand-mark"
          />
        </a>
        <button
          ref={trigger}
          className="nav-switch"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="estate-links"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav aria-label="Project" id="estate-links" data-open={open}>
          {links.map(([id, label]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a
          className="nav-phone"
          href={"tel:+91" + phone.replace(/\s/g, "")}
          onClick={() => trackPhoneClick(phone)}
        >
          <Phone size={16} /> {phone}
        </a>
        <button
          className="estate-btn"
          onClick={() => {
            setOpen(false);
            onOpenEnquiry("Header prices");
          }}
        >
          Get plot prices <ArrowUpRight size={17} />
        </button>
      </div>
    </header>
  );
}
