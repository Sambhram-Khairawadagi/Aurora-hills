import { pageMetadata } from "@/lib/seo";

import React from "react";
import { GuideHeader } from "@/components/GuideHeader";
import { ShieldCheck, Lock, Eye, FileText, Phone, Mail, MapPin } from "lucide-react";
import { CONTACT_NUMBERS, EMAIL_ADDRESS } from "@/lib/projectData";

export const metadata = pageMetadata("/privacy-policy", "Privacy Policy | The Aurora Hills Dharwad", "How The Aurora Hills and Property Basket collect and use enquiry information, handle cookies and respond to privacy requests.");

export default function PrivacyPolicyPage() {
  return (
    <div className="guide-policy">
      <GuideHeader />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="space-y-8">
          {/* Page Badge & Title */}
          <div className="space-y-3">

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-sans text-forest-950 tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-sm sm:text-base text-charcoal-600 font-medium">
              Last Updated: 23 December 2026 • The Aurora Hills (Marketed by Property Basket)
            </p>
          </div>

          <div className="guide-article space-y-7 leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-xl font-bold font-sans text-forest-950 flex items-center gap-2">
                <Eye className="w-5 h-5 text-emerald-600" />
                1. Overview & Commitment
              </h2>
              <p>
                The Aurora Hills (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), marketed by Property Basket, is committed to safeguarding the personal privacy of our website visitors, prospective buyers, and site visit guests. This Privacy Policy outlines the types of information we collect, how it is used, and the measures we take to protect your data.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold font-sans text-forest-950 flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                2. Information We Collect
              </h2>
              <p>When you interact with our website or submit inquiries, we may collect the following information:</p>
              <ul className="list-disc pl-6 space-y-1.5 text-charcoal-700">
                <li>The website forms ask for your name and mobile number. The request includes the form you used and any plot size you selected.</li>
                <li>During follow-up you may share additional details such as your email address, budget, preferred visit time or pickup point.</li>
                <li>Technical data may include your IP address, browser, pages viewed, referral source, campaign details and ad click identifiers.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold font-sans text-forest-950 flex items-center gap-2">
                <Lock className="w-5 h-5 text-emerald-600" />
                3. How We Use Your Information
              </h2>
              <p>The information collected is used strictly for legitimate real estate inquiry and service fulfillment purposes:</p>
              <ul className="list-disc pl-6 space-y-1.5 text-charcoal-700">
                <li>To contact you regarding layout plans, price quotes, availability of plots, and project brochures.</li>
                <li>To coordinate and confirm guided site visits to The Aurora Hills at Sunset Viewpoint, Dharwad.</li>
                <li>To help you enquire about financing options and eligibility, subject to lender assessment.</li>
                <li>To improve user experience, website security, and analyze marketing performance.</li>
              </ul>
              <p className="font-bold text-forest-950 pt-1">
                We do not sell or rent your contact information. We use Google tags to measure visits, contact clicks and successful enquiries. Our forms report conversion events with a submission identifier. They do not ask for an email address or send your entered name and mobile number as part of that event.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold font-sans text-forest-950">
                4. Cookies & Local Storage
              </h2>
              <p>
                We use session storage to remember campaign and ad click information as you move between pages. Analytics and advertising tools may use cookies to measure visits and enquiries. You can manage cookies and site storage in your browser.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold font-sans text-forest-950">
                5. Data Security & Storage
              </h2>
              <p>
                We implement industry-standard SSL encryption across all web traffic and data transmissions. Inquiries submitted through our forms are stored securely with restricted administrative access granted solely to authorized Property Basket property advisors.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold font-sans text-forest-950">
                6. Your Rights & Opt-Out
              </h2>
              <p>
                You have the right to access, update, or request the deletion of your personal details from our contact registry at any time. If you wish to stop receiving SMS, WhatsApp updates, or telephone calls regarding The Aurora Hills, please email or call us directly.
              </p>
            </section>

            <section className="space-y-3 pt-2 border-t border-emerald-100">
              <h2 className="text-xl font-bold font-sans text-forest-950">
                7. Contact Our Privacy & Advisory Team
              </h2>
              <p>If you have any questions regarding this Privacy Policy or your personal data, please contact:</p>
              <div className="space-y-2 pt-1 font-medium">
                <div className="flex items-center gap-2 text-forest-950">
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <span>Helpline: {CONTACT_NUMBERS.join(" • ")}</span>
                </div>
                <div className="flex items-center gap-2 text-forest-950">
                  <Mail className="w-4 h-4 text-emerald-600" />
                  <span>Email: {EMAIL_ADDRESS}</span>
                </div>
                <div className="flex items-center gap-2 text-forest-950">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  <span>Address: Sunset Viewpoint, Karnatak University, Dharwad City, Karnataka, India</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
