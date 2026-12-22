import Link from "next/link";
import { FaFacebook, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { bookingEmail, bookingPhone, socialLinks } from "@/common/data/band";

const socialIcons = {
  Instagram: FaInstagram,
  YouTube: FaYoutube,
  TikTok: FaTiktok,
  Facebook: FaFacebook,
};

export default function Footer() {
  return (
    <footer className="poster-footer">
      <div className="poster-shell">
        <div className="grid gap-4 py-6 sm:grid-cols-[1fr_auto] md:py-8">
          <div>
            <Link href="/" className="poster-wordmark">The Parkways</Link>
            <p className="poster-copy mt-1 mb-0">Philadelphia, PA · South Jersey</p>
            <nav aria-label="Social media" className="mt-2 -ml-2">
              <ul className="flex flex-wrap gap-1">
                {socialLinks.map(social => {
                  const Icon = socialIcons[social.name];
                  return (
                    <li key={social.name}>
                      <a href={social.href} aria-label={social.name} title={social.name} className="poster-social-link" target="_blank" rel="noreferrer">
                        <Icon aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
          <div className="grid content-center gap-x-10 gap-y-2 md:grid-cols-[auto_auto] lg:gap-x-20">
            <div className="flex flex-wrap items-start gap-x-5 gap-y-2 md:flex-col">
              <Link href="/bookings" className="poster-link">Booking</Link>
              <Link href="/EPK" className="poster-link">Press kit</Link>
            </div>
            <div className="flex flex-col items-start gap-2">
              <a href={`mailto:${bookingEmail}`} className="poster-link break-all">{bookingEmail}</a>
              <a href={bookingPhone.href} className="poster-link">{bookingPhone.label}</a>
            </div>
          </div>
        </div>
        <p className="poster-copy mb-0 border-t border-[#263829]/30 py-3">© {new Date().getFullYear()} The Parkways</p>
      </div>
    </footer>
  );
}
