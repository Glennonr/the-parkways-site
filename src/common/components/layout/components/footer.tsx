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
        <div className="grid gap-5 py-7 sm:grid-cols-2 md:grid-cols-[1fr_1fr_auto] lg:grid-cols-[1fr_1.2fr_0.8fr] lg:gap-7 lg:py-9">
          <div>
            <Link href="/" className="poster-wordmark">The Parkways</Link>
            <p className="poster-copy mt-1 mb-0">Philadelphia, PA · South Jersey</p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <Link href="/bookings" className="poster-link">Booking</Link>
            <Link href="/EPK" className="poster-link">Press kit</Link>
            <a href={`mailto:${bookingEmail}`} className="poster-link break-all">{bookingEmail}</a>
            <a href={bookingPhone.href} className="poster-link">{bookingPhone.label}</a>
          </div>
          <nav aria-label="Social media" className="flex flex-col items-start gap-2 sm:col-span-2 md:col-span-1">
            <h2 className="text-xl font-normal">Follow us</h2>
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
        <p className="poster-copy mb-0 border-t border-[#263829]/30 py-3">© {new Date().getFullYear()} The Parkways</p>
      </div>
    </footer>
  );
}
