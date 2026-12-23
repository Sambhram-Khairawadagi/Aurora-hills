import { useEffect, useState } from "react";
import { Phone, MessageCircle, CalendarDays } from "lucide-react";
import { WHATSAPP_NUMBER, CONTACT_NUMBERS } from "@/lib/projectData";
import { trackWhatsAppClick, trackPhoneClick } from "@/lib/gtag";

export function FloatingActions({ onOpenSiteVisit }: { onOpenSiteVisit: () => void }) {
  const phone = CONTACT_NUMBERS[0];
  const [pastHero, setPastHero] = useState(false);
  const [nearVisit, setNearVisit] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero || !window.IntersectionObserver) {
      setPastHero(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting));
    observer.observe(hero);
    const visit = document.querySelector("#location .estate-btn");
    const visitObserver = new IntersectionObserver(([entry]) => setNearVisit(entry.isIntersecting), {
      rootMargin: "-72px 0px -72px",
    });
    if (visit) visitObserver.observe(visit);
    return () => {
      observer.disconnect();
      visitObserver.disconnect();
    };
  }, []);
  return (
    <aside className="estate-actions" data-past-hero={pastHero} aria-label="Contact the sales team">
      <a href={"tel:+91" + phone.replace(/\s/g, "")} onClick={() => trackPhoneClick(phone)}>
        <Phone size={19} />
        Call
      </a>
      <a
        className="chat-link"
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Please share the available villa plots and prices at The Aurora Hills, Dharwad.")}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackWhatsAppClick}
      >
        <MessageCircle size={20} />
        WhatsApp
      </a>
      {!nearVisit && (
        <button className="estate-btn" onClick={onOpenSiteVisit}>
          <CalendarDays size={18} /> Site visit
        </button>
      )}
    </aside>
  );
}
