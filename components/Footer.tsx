import Image from "next/image";
import { CONTACT_NUMBERS, EMAIL_ADDRESS } from "@/lib/projectData";
import { trackPhoneClick } from "@/lib/gtag";

function numberLink(phone: string) {
  return (
    <a key={phone} href={"tel:+91" + phone.replace(/\s/g, "")} onClick={() => trackPhoneClick(phone)}>
      +91 {phone}
    </a>
  );
}

export function Footer({ onOpenBrochure, onOpenQR }: { onOpenBrochure: () => void; onOpenQR: () => void }) {
  return (
    <footer className="estate-footer">
      <div className="estate-wrap">
        <div className="footer-info" id="about">
          <div>
            <strong>The Aurora Hills</strong>
            <p id="developer">Developed by Sai Smruti Developers</p>
            <div className="footer-partners">
              <p>Marketed &amp; handled by</p>
              <div>
                <Image src="/images/reachmax-logo.png" width={84} height={74} alt="Reachmaxx" />
                <Image src="/images/property-basket-logo-transparent.png" width={132} height={57} alt="Property Basket" />
              </div>
            </div>
          </div>
          <div>
            {numberLink(CONTACT_NUMBERS[0])}
            <a href={"mailto:" + EMAIL_ADDRESS}>{EMAIL_ADDRESS}</a>
            <details>
              <summary>More contact numbers</summary>
              {CONTACT_NUMBERS.slice(1).map(numberLink)}
            </details>
          </div>
          <div>
            <button onClick={onOpenBrochure}>Download brochure</button>
            <button onClick={onOpenQR}>Location QR</button>
            <details>
              <summary>Buyer guides</summary>
              <a href="/plots-in-dharwad">Dharwad plot guide</a>
              <a href="/plot-prices-in-dharwad">Plot prices and costs</a>
              <a href="/plot-sizes-in-dharwad">Compare plot sizes</a>
              <a href="/aurora-hills-location">Location and directions</a>
            </details>
          </div>
        </div>
        <div className="footer-legal">
          <span>© {new Date().getFullYear()} The Aurora Hills</span>
          <a href="/privacy-policy">Privacy policy</a>
          <a href="/terms-and-conditions">Terms &amp; conditions</a>
          <a href="#hero">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
