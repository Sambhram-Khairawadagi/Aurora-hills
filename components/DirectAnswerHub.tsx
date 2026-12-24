"use client";

import React from "react";
import { CONTACT_NUMBERS } from "@/lib/projectData";
import { trackPhoneClick } from "@/lib/gtag";
const BUYER_FAQS = [
  {
    id: "charges",
    query: "Does ₹42 lakh include a villa?",
    capsule:
      "No. Aurora Hills villa plots in Dharwad start at ₹42 lakh for land only, subject to availability. Ask for a written quote showing registration, taxes, development fees and maintenance separately.",
  },
  {
    id: "papers",
    query: "Which plot documents can I review?",
    capsule:
      "Request the HDUDA layout approval, NA conversion, KJP and title papers for your chosen plot. Review them with your adviser before booking.",
  },
  {
    id: "loan",
    query: "Can I get a loan for a plot at Aurora Hills?",
    capsule:
      "Ask your lender which plots qualify, the down payment required and the repayment terms. Approval rests with your lender.",
  },
];

export const DirectAnswerHub = ({
  onOpenEnquiry,
  onOpenSiteVisit,
}: {
  onOpenEnquiry?: () => void;
  onOpenSiteVisit?: () => void;
}) => (
  <section id="aeo-direct-answer" className="py-12 lg:py-20 px-4 bg-white" aria-label="Buyer questions">
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": "https://www.theaurorahills.com/#faq",
          url: "https://www.theaurorahills.com/",
          name: "The Aurora Hills villa plots in Dharwad",
          isPartOf: { "@id": "https://www.theaurorahills.com/#website" },
          about: { "@id": "https://www.theaurorahills.com/#place" },
          inLanguage: "en-IN",
          mainEntity: BUYER_FAQS.map((answer) => ({
            "@type": "Question",
            name: answer.query,
            acceptedAnswer: { "@type": "Answer", text: answer.capsule },
          })),
        }),
      }}
    />
    <div id="faq" className="max-w-3xl mx-auto">
      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-center mb-6">Before you book</h2>
      {BUYER_FAQS.map((answer) => (
        <details key={answer.id} className="border-b border-gray-200 py-4">
          <summary className="cursor-pointer font-semibold text-base text-forest-950 py-2">
            {answer.query}
          </summary>
          <p className="aeo-answer-capsule text-base text-gray-700 leading-relaxed mt-3">{answer.capsule}</p>
          {answer.id === "charges" && (
            <a className="inline-flex items-center min-h-11 underline" href="/plot-prices-in-dharwad">Compare plot costs</a>
          )}
          {answer.id === "papers" && (
            <a className="inline-flex items-center min-h-11 underline"
              href={"tel:+91" + CONTACT_NUMBERS[0].replace(/\s/g, "")}
              onClick={() => trackPhoneClick(CONTACT_NUMBERS[0])}>Call to request plot documents</a>
          )}
        </details>
      ))}
      {(onOpenEnquiry || onOpenSiteVisit) && (
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {onOpenEnquiry && (
            <button className="primary-button" onClick={onOpenEnquiry}>
              Get plot prices
            </button>
          )}
          {onOpenSiteVisit && (
            <button className="secondary-button" onClick={onOpenSiteVisit}>
              Book a private site visit
            </button>
          )}
        </div>
      )}
    </div>
  </section>
);
