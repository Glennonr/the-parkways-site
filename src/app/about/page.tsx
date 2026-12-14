import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PosterPage, PosterSection } from "@/common/components/layout/poster";

export const metadata: Metadata = { title: "About", description: "Meet The Parkways, four friends from Haddonfield, New Jersey." };

const bandMembers = [
  { name: "John Dwyer", role: "Lead vocals and guitar", image: "/band_members/John2.jpeg" },
  { name: "Jimmy Peterman", role: "Bass", image: "/band_members/Jimmy.jpg" },
  { name: "Sam Decencio", role: "Guitar", image: "/band_members/Sam.jpg" },
  { name: "Greg Eisenhower", role: "Drums", image: "/band_members/Greg.jpg" },
];

export default function About() {
  return (
    <PosterPage title="About the band">
      <section aria-labelledby="band-story" className="poster-section grid items-center gap-7 md:grid-cols-2 md:gap-10">
        <div className="max-w-[54ch] space-y-4">
          <h2 id="band-story" className="poster-title">From Haddonfield, NJ</h2>
          <p className="poster-copy">We’re four longtime friends. Most of what we play is covers, with a few of our own songs in the set. We’ve played clubs in Philly and New York as well as here in Jersey.</p>
          <p className="poster-copy">We recorded <Link href="/music#quick-hitters" className="poster-link">Quick Hitters</Link>, our first EP, in February 2025. It has five songs from our live set.</p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden border border-[#263829]/40">
          <Image src="/gallery/Kings Road/BeatlesRooftop.webp" alt="The four members of The Parkways" fill sizes="(max-width: 767px) 90vw, 48vw" className="object-cover" />
        </div>
      </section>
      <PosterSection id="lineup" title="The lineup">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {bandMembers.map(member => (
            <li key={member.name} className="border border-[#263829]/35">
              <div className="relative aspect-square overflow-hidden">
                <Image src={member.image} alt="" fill sizes="(max-width: 767px) 45vw, 25vw" className="object-cover" />
              </div>
              <div className="border-t border-[#263829]/35 p-3">
                <h3 className="text-xl">{member.name}</h3>
                <p className="poster-copy mb-0">{member.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </PosterSection>
    </PosterPage>
  );
}
