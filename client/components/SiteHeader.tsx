"use client";

import Link from "next/link";
import Image from "next/image";
import { NavLinks } from "@/client/components/NavLinks";

export default function SiteHeader() {
  return (
    <>
      <header className="bg-gray-900">
        <div className="container py-3 flex justify-between items-center relative">
          <Link href="/">
            <Image
              src="/titleLogo.svg"
              alt="Logo"
              width={191}
              height={32}
              priority
            />
          </Link>

          <NavLinks />
        </div>
      </header>
    </>
  );
}
