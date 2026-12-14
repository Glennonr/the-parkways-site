import Link from "next/link";
import { bookingEmail, bookingPhone, socialLinks } from "@/common/data/band";

export default function Footer() {
  return (
    <footer className="poster-footer">
      <div className="poster-shell">
        <div className="grid gap-7 py-9 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link href="/" className="poster-wordmark">The Parkways</Link>
            <p className="poster-copy mt-1">Haddonfield, NJ</p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <Link href="/bookings" className="poster-link">Booking</Link>
            <Link href="/EPK" className="poster-link">Press kit</Link>
            <a href={`mailto:${bookingEmail}`} className="poster-link break-all">{bookingEmail}</a>
            <a href={bookingPhone.href} className="poster-link">{bookingPhone.label}</a>
          </div>
          <nav aria-label="Social media" className="flex flex-wrap content-start gap-x-4 gap-y-2">
            {socialLinks.map(link => (
              <a key={link.name} href={link.href} target="_blank" rel="noreferrer" className="poster-link">{link.name}</a>
            ))}
          </nav>
        </div>
        <p className="poster-copy border-t border-[#263829]/30 py-3">© {new Date().getFullYear()} The Parkways</p>
      </div>
    </footer>
  );
}
