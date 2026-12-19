import Link from "next/link";
import { bookingEmail, bookingPhone } from "@/common/data/band";

export default function Footer() {
  return (
    <footer className="poster-footer">
      <div className="poster-shell">
        <div className="grid gap-7 py-9 sm:grid-cols-2">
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
        </div>
        <p className="poster-copy border-t border-[#263829]/30 py-3">© {new Date().getFullYear()} The Parkways</p>
      </div>
    </footer>
  );
}
