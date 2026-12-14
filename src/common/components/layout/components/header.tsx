"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/common/components/ui/sheet";

const navigation = [
  { href: "/shows", label: "Shows" },
  { href: "/music", label: "Music" },
  { href: "/gallery", label: "Gallery" },
  { href: "/merch", label: "Merch" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function menuLinks(mobile: boolean) {
    return navigation.map(({ href, label }) => (
      <Link
        key={href}
        href={href}
        aria-current={pathname === href ? "page" : undefined}
        className="poster-nav-link"
        onClick={mobile ? () => setMenuOpen(false) : undefined}
      >
        {label}
      </Link>
    ));
  }

  return (
    <header className="poster-header fixed inset-x-0 top-0 z-50">
      <div className="poster-shell flex min-h-[72px] items-center justify-between gap-3">
        <Link href="/" className="inline-flex shrink-0 items-center" aria-current={pathname === "/" ? "page" : undefined}>
          <Image src="/logo.png" alt="The Parkways" width={3044} height={1448} sizes="(max-width: 767px) 124px, 144px" className="h-auto w-[124px] md:w-[144px]" />
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-4 md:flex lg:gap-6">
          {menuLinks(false)}
          <Link href="/bookings" className="poster-button" aria-current={pathname === "/bookings" ? "page" : undefined}>
            Booking
          </Link>
        </nav>
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <button type="button" aria-label="Open menu" className="grid size-11 place-items-center md:hidden">
              <Menu size={21} aria-hidden="true" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="poster-drawer w-[min(19rem,90vw)] gap-5 p-6" aria-describedby={undefined}>
            <SheetTitle className="poster-wordmark">The Parkways</SheetTitle>
            <nav aria-label="Mobile navigation" className="grid gap-2">
              <Link href="/" className="poster-nav-link" onClick={() => setMenuOpen(false)} aria-current={pathname === "/" ? "page" : undefined}>Home</Link>
              {menuLinks(true)}
              <Link href="/bookings" className="poster-button mt-2 w-fit" onClick={() => setMenuOpen(false)} aria-current={pathname === "/bookings" ? "page" : undefined}>
                Booking
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
