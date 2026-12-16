import Image from "next/image";
import Link from "next/link";
import { guides, guideSchema } from "@/lib/seo";
import { GuideLinks } from "./GuideLinks";

interface GuideProps {
  section: keyof typeof guides;
  heading: string;
  description: string;
  photo: string;
  alt: string;
  action: string;
  children: React.ReactNode;
}

export function BuyerGuide({ section, heading, description, photo, alt, action, children }: GuideProps) {
  const destination = section === "location" ? "/#site-visit" : "/#contact";
  const { path, label } = guides[section];
  return (
    <main className="min-h-screen bg-[#faf9f3] text-emerald-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideSchema(path, heading, description)) }} />
      <header className="max-w-6xl mx-auto px-5 py-5 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="font-serif text-xl font-semibold">The Aurora Hills</Link>
        <a href="tel:+918970198701" className="font-semibold text-sm underline underline-offset-4">Call 89701 98701</a>
      </header>
      <section className="bg-emerald-950 text-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 items-center gap-8 px-5 py-9 lg:py-14">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-emerald-100 flex flex-wrap gap-2">
              <Link href="/" className="underline">Home</Link> / <Link href="/plots-in-dharwad" className="underline">Dharwad buying guide</Link> / <span aria-current="page">{label}</span>
            </nav>
            <h1 className="mt-6 font-serif text-4xl sm:text-5xl leading-tight text-amber-100">{heading}</h1>
            <p className="mt-5 leading-relaxed text-emerald-50">{description}</p>
            <Link className="inline-block rounded-xl bg-amber-200 px-5 py-3 mt-6 text-emerald-950 font-semibold hover:bg-amber-100" href={destination}>{action}</Link>
          </div>
          <Image src={photo} width={960} height={640} alt={alt} priority sizes="(min-width:1024px) 540px, 95vw" className="rounded-2xl w-full aspect-[16/9] lg:aspect-[3/2] object-cover"/>
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-5 py-12 space-y-10">
        {children}
        <section className="border-t border-emerald-900/20 pt-8">
          <h2 className="font-serif text-3xl mb-5">Plan your next step</h2>
          <GuideLinks current={section} />
          <Link className="inline-block mt-6 font-semibold underline underline-offset-4" href={destination}>{action} →</Link>
        </section>
      </div>
    </main>
  );
}
