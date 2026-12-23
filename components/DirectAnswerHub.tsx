"use client";

import React from "react";
const BUYER_FAQS = [
  {
    id: "charges",
    query: "What does the price include?",
    capsule:
      "The quoted price covers the plot. Ask for a written breakdown of registration, taxes, development fees and maintenance. Villa construction is separate.",
  },
  {
    id: "papers",
    query: "Which documents can I review?",
    capsule:
      "Request the HDUDA layout approval, NA conversion, KJP and title papers for your chosen plot. Review them with your adviser before booking.",
  },
  {
    id: "loan",
    query: "Can I finance my plot?",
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
