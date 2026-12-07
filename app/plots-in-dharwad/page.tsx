import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BUYER_FAQS } from "@/lib/buyer-faq";

const title = "Premium Villa Plots in Dharwad From ₹42 Lakh | Aurora Hills";
const description = "Compare 30x40, 30x50 and 40x60 ft villa plots at Aurora Hills, Dharwad. Explore the township, review plot documents and arrange a guided site visit.";
const url = "https://www.theaurorahills.com/plots-in-dharwad";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: ["/images/gallery/oct-main-boulevard-water-tank.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/gallery/oct-main-boulevard-water-tank.webp"] },
};
const steps = [
  ["Shortlist the right plot", "Share your budget, preferred size, intended use and buying timeline. Ask for current plot numbers, facing and a written quotation."],
  ["See the township in person", "Walk the site and compare the plot with the sanctioned layout. Ask which infrastructure and amenities are completed, underway or planned."],
  ["Review the full purchase", "Review title and approval documents with your adviser. Confirm total charges, payment milestones, maintenance and booking or cancellation terms in writing."],
];

export default function PlotsInDharwadPage() {
  return <main className="min-h-screen bg-[#FAFBF7] text-forest-950">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@graph": [
        { "@type": "WebPage", "@id": url, url, name: title, description, isPartOf: { "@id": "https://www.theaurorahills.com/#website" } },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.theaurorahills.com/" },
          { "@type": "ListItem", position: 2, name: "Villa plots in Dharwad", item: url },
        ] },
        { "@type": "FAQPage", mainEntity: BUYER_FAQS.map(faq => ({ "@type": "Question", name: faq.query, acceptedAnswer: { "@type": "Answer", text: faq.capsule } })) },
      ],
    }) }} />
    <header className="max-w-6xl mx-auto px-5 py-5 flex items-center justify-between gap-4">
      <Link href="/" className="font-serif font-semibold text-xl">The Aurora Hills</Link>
      <a href="tel:+918970198701" className="font-semibold text-sm text-emerald-800">Call 89701 98701</a>
    </header>
    <section className="bg-emerald-950 text-white px-5 py-12 sm:py-20">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-sm uppercase tracking-widest text-emerald-200">Premium township · Dharwad</p>
          <h1 className="font-serif text-4xl sm:text-5xl leading-tight mt-4">Villa plots in Dharwad.<br /><span className="text-amber-200">From ₹42 lakh.</span></h1>
          <p className="mt-6 text-lg leading-relaxed text-emerald-50">Space for the home you want to build, within a planned township at Sunset Viewpoint, Kelgeri, Dharwad. Explore the setting, compare plot sizes and see the project before deciding.</p>
          <p className="mt-4 text-sm text-emerald-200">30×40 · 30×50 · 40×60 ft. Plot purchase only; villa construction is separate. Availability and individual quotations require confirmation.</p>
          <div className="flex flex-wrap gap-3 mt-7">
            <Link href="/#contact" className="rounded-xl bg-amber-200 text-emerald-950 px-6 py-4 font-semibold">Request Available Plots &amp; Prices</Link>
            <Link href="/#buyer-information" className="rounded-xl border border-emerald-300 px-6 py-4 font-semibold">Plan Your Site Visit</Link>
          </div>
        </div>
        <figure>
          <Image src="/images/gallery/oct-main-boulevard-water-tank.webp" alt="Actual developed roads and plotted layout at Aurora Hills in Dharwad" width={1448} height={952} priority className="w-full rounded-2xl object-cover aspect-[4/3]" />
          <figcaption className="text-xs text-emerald-200 mt-3">Actual project photograph. Check current development and plot availability during your visit.</figcaption>
        </figure>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-5 py-14 sm:py-20">
      <h2 className="font-serif text-3xl sm:text-4xl">Compare your villa plot options</h2>
      <p className="max-w-3xl mt-4 text-gray-700">Choose a size around your requirements and total budget. Confirm permitted construction with your architect and the relevant approvals before planning your villa.</p>
      <div className="grid sm:grid-cols-3 gap-5 mt-8">
        {[["30 × 40 ft", "1,200 sq. ft"], ["30 × 50 ft", "1,500 sq. ft"], ["40 × 60 ft", "2,400 sq. ft"]].map(([size, area]) => <article key={size} className="rounded-2xl border border-emerald-200 bg-white p-6">
          <h3 className="text-2xl font-serif">{size}</h3><p className="mt-2 text-gray-600">{area}</p>
          <p className="mt-5 text-sm text-gray-700">Request available plot numbers, facing and the complete price.</p>
          <Link href="/#contact" className="inline-block mt-5 text-emerald-800 underline font-semibold">Ask for a written quote</Link>
        </article>)}
      </div>
      <p className="text-sm text-gray-600 mt-4">₹42 lakh is the project starting price, not the price of every plot size. Ask which registration, statutory, development and maintenance charges apply.</p>
    </section>
    <section className="bg-white border-y border-emerald-100 px-5 py-14 sm:py-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        <div><p className="text-sm font-semibold text-emerald-800">For a future home or a long-term purchase</p><h2 className="font-serif text-3xl sm:text-4xl mt-3">Look beyond the plot boundary</h2>
          <p className="mt-5 leading-relaxed text-gray-700">Consider the township setting, approach roads, planned lifestyle amenities and the location that fits your family. If you are purchasing as an investment, assess the full cost, holding period and resale conditions alongside the physical site.</p>
          <p className="mt-4 text-sm text-gray-600">Future appreciation, rental income and resale prices are not guaranteed.</p>
        </div>
        <div className="rounded-2xl bg-emerald-50 p-7"><h3 className="text-xl font-semibold">Inspect the evidence</h3>
          <p className="mt-3 leading-relaxed text-gray-700">Review actual photos and site videos, the sanctioned layout and documents for your chosen plot. Ask the team to identify completed facilities, work in progress and planned amenities, with timelines.</p>
          <div className="flex flex-wrap gap-4 mt-5 text-emerald-800 underline font-semibold"><Link href="/#gallery">Site photos</Link><Link href="/#development">Site videos</Link><Link href="/#layout">Layout plan</Link></div>
        </div>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-5 py-14 sm:py-20">
      <h2 className="font-serif text-3xl sm:text-4xl">From enquiry to a considered decision</h2>
      <div className="grid md:grid-cols-3 gap-7 mt-8">{steps.map(([heading, text], i) => <article key={heading}><span className="text-sm font-semibold text-emerald-700">0{i + 1}</span><h3 className="text-xl font-semibold mt-3">{heading}</h3><p className="mt-3 text-gray-700 leading-relaxed">{text}</p></article>)}</div>
    </section>
    <section className="bg-emerald-900 text-white px-5 py-14 sm:py-20">
      <div className="max-w-4xl mx-auto"><h2 className="font-serif text-3xl sm:text-4xl">Based in Hubli, Bengaluru or North Karnataka?</h2>
        <p className="mt-5 text-emerald-50 text-lg leading-relaxed">Explore a Dharwad property before planning your journey. Request plot details, shortlist your requirements and agree a guided site visit with the sales team. The project itself is at Sunset Viewpoint, Kelgeri, Dharwad.</p>
        <p className="mt-4 text-emerald-100">Complimentary local pickup in Hubli-Dharwad is subject to confirmation. Check your route and travel time before departure.</p>
        <div className="flex flex-wrap gap-4 mt-7"><a href="https://maps.app.goo.gl/3EnF93gjmTueXy667" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-emerald-300 px-6 py-4 font-semibold">See the Dharwad Location</a><Link href="/#contact" className="rounded-xl bg-white text-emerald-950 px-6 py-4 font-semibold">Discuss Your Plot Requirements</Link></div>
      </div>
    </section>
    <section className="max-w-4xl mx-auto px-5 py-14 sm:py-20">
      <h2 className="font-serif text-3xl sm:text-4xl mb-6">Villa plot buyer questions</h2>
      {BUYER_FAQS.map(faq => <details key={faq.id} className="py-5 border-b border-gray-200"><summary className="cursor-pointer font-semibold">{faq.query}</summary><p className="text-gray-700 leading-relaxed mt-3">{faq.capsule}</p></details>)}
      <Link href="/" className="inline-block mt-8 text-emerald-800 underline">Explore the complete Aurora Hills project</Link>
    </section>
  </main>;
}
