import Link from "next/link";
import Image from "next/image";

// Brand logo. `light` = full logo on a cream card (used on the dark footer);
// default = compact wordmark plaque used in the navbar.
export default function Logo({ light = false }) {
  if (light) {
    return (
      <Link href="/" aria-label="Petalicious home" className="inline-block rounded-2xl bg-ivory p-3">
        <Image src="/images/logo/logo-full.png" alt="Petalicious – A Handmade Love" width={668} height={542} className="h-24 w-auto" />
      </Link>
    );
  }
  return (
    <Link href="/" aria-label="Petalicious home" className="flex shrink-0 items-center">
      <Image src="/images/logo/logo-wordmark.png" alt="Petalicious" width={668} height={104} priority className="h-8 w-auto sm:h-10" />
    </Link>
  );
}
