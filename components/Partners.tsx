import Image from "next/image";

export function Partners() {
  return (
    <section id="developer" className="estate-band stone">
      <div className="estate-wrap estate-pair">
        <div>
          <p className="eyebrow">The developer</p>
          <h2>Sai Smruti Developers</h2>
          <p>
            Ask to review the HDUDA layout, NA conversion, KJP and title documents for your plot. Confirm
            current financing options directly with your bank.
          </p>
        </div>
        <div className="partner-marks">
          <p>Marketing partners</p>
          <Image src="/images/property-basket-logo.png" alt="Property Basket" width={120} height={70} />
          <Image src="/images/reachmax-logo.png" alt="Reachmaxx" width={78} height={78} />
        </div>
      </div>
    </section>
  );
}
