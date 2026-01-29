"use client";

import Link from "next/link";
import Image from "next/image";
import { NavLinks } from "./NavLinks";

export default function SiteHeader() {
  return (
    <>
      <header className="bg-gray-900">
        <div className="max-w-7xl mx-auto w-full px-3 sm:px-7 py-3 flex justify-between items-center relative">
          <Link href="/">
            <Image
              src="/logo.svg"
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
