import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function GuideHeader() {
  return (
    <header className="guide-header">
      <div>
        <Link href="/" aria-label="The Aurora Hills home">
          <Image
            priority
            src="/images/aurora-hills-logo-transparent.png"
            width={130}
            height={62}
            alt="The Aurora Hills"
          />
        </Link>
        <Link href="/#contact">
          Enquire <ArrowUpRight size={17} />
        </Link>
      </div>
    </header>
  );
}
