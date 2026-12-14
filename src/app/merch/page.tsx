import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PosterPage } from "@/common/components/layout/poster";
import { bookingEmail, merch } from "@/common/data/band";

export const metadata: Metadata = { title: "Merch", description: "The Parkways shirts and stickers. Pick them up at a show." };

export default function Merch() {
  return (
    <PosterPage title="Merch" intro={<>Pick it up <Link href="/shows" className="poster-link">at a show</Link>, or <a className="poster-link" href={`mailto:${bookingEmail}?subject=Parkways%20merch`}>email us about merch</a>.</>}>
      <ul className="grid gap-4 border-t border-[#263829]/35 py-6 sm:grid-cols-2 md:grid-cols-3" aria-label="Merch for sale">
        {merch.map(item => (
          <li key={item.name} className="border border-[#263829]/35">
            <div className="relative aspect-square overflow-hidden bg-[#e3edce]">
              <Image src={item.image} alt={item.name} fill sizes="(max-width: 639px) 90vw, (max-width: 767px) 45vw, 30vw" className="object-contain" />
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 border-t border-[#263829]/35 p-3">
              <h2 className="text-xl">{item.name}</h2>
              <p className="poster-copy mb-0">{item.price}</p>
            </div>
          </li>
        ))}
      </ul>
    </PosterPage>
  );
}
