import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { NavLinks } from "./NavLinks";
import { NavbarAuth } from "./NavbarAuth";

export function Navbar() {
  return (
    <header className="w-full bg-surface border-b border-border h-16 flex items-center sticky top-0 z-50">
      <div className="max-w-360 mx-auto w-full px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image src="/logo.png" alt="JobPilot" width={90} height={90} />
        </Link>

        <NavLinks />

        <Suspense
          fallback={
            <div className="w-24 h-9 rounded-md bg-overlay/20 animate-pulse" />
          }
        >
          <NavbarAuth />
        </Suspense>
      </div>
    </header>
  );
}
