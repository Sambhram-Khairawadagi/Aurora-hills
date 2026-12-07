"use client";

export function BuyerInformation({ onOpenEnquiry, onOpenSiteVisit }: { onOpenEnquiry: (source: string) => void; onOpenSiteVisit: () => void }) {
  return <section id="buyer-information" className="px-4 py-12 sm:py-16 bg-white text-forest-950">
    <div className="max-w-6xl mx-auto">
      <p className="text-sm font-semibold text-emerald-800">Your plot purchase, explained</p>
      <h2 className="font-serif text-3xl sm:text-4xl mt-2">Explore the details before you visit</h2>
      <p className="mt-4 max-w-3xl text-gray-700">Aurora Hills offers villa plots in Dharwad, with a project starting price of ₹42 lakh. Ask for a written quote for your chosen plot, including the full cost and payment schedule.</p>
      <div className="grid sm:grid-cols-3 gap-4 mt-7">
        {[["30 × 40 ft", "1,200 sq. ft"], ["30 × 50 ft", "1,500 sq. ft"], ["40 × 60 ft", "2,400 sq. ft"]].map(([size, area]) => <div key={size} className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5"><h3 className="text-xl font-semibold">{size}</h3><p className="mt-1 text-gray-700">{area}</p><p className="mt-3 text-sm text-gray-600">Ask for current plot numbers, facing and price.</p></div>)}
      </div>
      <p className="mt-3 text-sm text-gray-600">Sizes confirmed by the sales team. Availability and individual prices are confirmed when you enquire. ₹42 lakh is the project starting price, not a quote for every size.</p>
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="rounded-2xl border border-gray-200 p-5"><h3 className="font-semibold text-lg">Get the full cost in writing</h3><p className="mt-2 text-gray-700">Request the plot price and an itemised explanation of registration, statutory charges, development or maintenance charges, and any other applicable costs. Confirm what is included before paying.</p><p className="mt-3 text-sm text-gray-600">This enquiry is for a villa plot. Confirm any separate home-construction scope and cost with the team.</p></div>
        <div className="rounded-2xl border border-gray-200 p-5"><h3 className="font-semibold text-lg">See the project and check the documents</h3><p className="mt-2 text-gray-700">Review the layout, available plot documents and on-site development. Ask the team to identify completed amenities, work in progress and planned facilities, with their delivery timelines.</p><div className="flex flex-wrap gap-4 mt-4 text-sm text-emerald-800 underline"><a href="#gallery">Project photos</a><a href="#development">Site videos</a><a href="#layout">Layout plan</a><a href="#location">Dharwad location</a></div></div>
      </div>
      <div className="flex flex-wrap gap-3 mt-7"><button className="primary-button" onClick={() => onOpenEnquiry("Buyer Information Pack")}>Request Available Plots &amp; Prices</button><button className="secondary-button" onClick={onOpenSiteVisit}>Arrange a Guided Site Visit</button></div>
      <p className="mt-3 text-sm text-gray-600">The team will confirm the visit time and any pickup arrangements with you.</p>
      <a href="/plots-in-dharwad" className="inline-block mt-5 text-emerald-800 underline font-semibold">Read the villa plot buying guide</a>
    </div>
  </section>;
}
