"use client";

import { useEffect, useRef, useState } from "react";
import { EnquiryModal } from "@/components/EnquiryModal";
import { SiteVisitModal } from "@/components/SiteVisitModal";
import { getStoredUtm } from "@/lib/utm";

type Request = { kind: "visit" | "quote" | "callback"; plot: string | null };
const validPlot = (id: unknown): id is string =>
  typeof id === "string" && /^[1-9]\d{0,2}$/.test(id) && Number(id) <= 391;

export function TownshipTour() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState("");
  const [request, setRequest] = useState<Request | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "slow">("loading");

  useEffect(() => {
    getStoredUtm();
    const incoming = new URLSearchParams(location.search);
    const scene = new URLSearchParams();
    const plot = incoming.get("plot");
    const ids = incoming.get("compare")?.split(",").filter(validPlot).slice(0, 3);
    if (validPlot(plot)) scene.set("plot", plot);
    else if (ids?.length) scene.set("compare", ids.join(","));
    else if (incoming.get("view") === "clubhouse") scene.set("view", "clubhouse");

    // Only fixed interaction names. Do not send form data, plot numbers, prices or admin activity.
    const signals=new Set(["tour","plot","compare","save","whatsapp","budget","visit","quote","callback"]);
    function track(action:string) {
      if(!signals.has(action)) return;
      try { window.gtag?.("event","township_"+action,{transport_type:"beacon"}); } catch {}
    }
    const deadline = window.setTimeout(() => setStatus("slow"), 18000);
    function onMessage(event: MessageEvent) {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow) return;
      const data = event.data;
      if(data?.type==="aurora-activity")track(data.action);
      if (data?.type === "aurora-ready") {
        window.clearTimeout(deadline);
        setStatus("ready");
      } else if (data?.type === "aurora-enquiry" && data.plot === null &&
          (data.kind === "callback" || data.kind === "visit")) {
        track(data.kind);
        setRequest({ kind: data.kind, plot: null });
      } else if (data?.type === "aurora-enquiry" && validPlot(data.plot)
          && (data.kind === "visit" || data.kind === "quote")) {
        track(data.kind);
        setRequest({ kind: data.kind, plot: data.plot });
      }
    }
    window.addEventListener("message", onMessage);
    setSrc("/township/viewer/index.html?" + scene);
    return () => {
      window.clearTimeout(deadline);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  const close = () => setRequest(null);
  const reference = !request?.plot ? "Other available plots" : request?.plot === "99" ? "Garden park" : request?.plot === "100" ? "Proposed clubhouse" : "Plot #" + request?.plot;
  return (
    <main className="tour-page">
      <header>
        <a href="/#layout">← Plot sizes</a>
        <span>Illustrative layout · Confirm plot positions and availability with sales</span>
        <a href="/#site-visit">Plan a visit</a>
      </header>
      {src && <iframe ref={frame} src={src} title="Aurora Hills interactive 3D township"
        allow="fullscreen; clipboard-write; web-share" allowFullScreen />}
      {status !== "ready" && (
        <div className="tour-wait" role="status">
          {status === "slow" ? "Having trouble loading the tour?" : "Opening your tour…"}
          <a href="/#layout">View the 2D layout</a>
        </div>
      )}
      {request?.kind === "visit" && <SiteVisitModal isOpen onClose={close} tourReference={reference} />}
      {request?.kind === "callback" && <EnquiryModal isOpen onClose={close} source="3D tour alternatives" defaultRequirement="Other available plots" />}
      {request?.kind === "quote" && <EnquiryModal isOpen onClose={close} source="3D tour quote" defaultRequirement={reference + " · Written quote"} />}
    </main>
  );
}
