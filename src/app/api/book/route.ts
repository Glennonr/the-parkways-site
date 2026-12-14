import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

import { bookingEmail } from "@/common/data/band";
import { getBookingMailConfig, reserveBookingAttempt } from "./booking-policy";
const bookingSchema = z.object({
  name: z.string().trim().min(1).max(100).regex(/^[^\r\n]+$/),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(50).optional(),
  venue: z.string().trim().max(200).optional(),
  date: z.union([z.literal(""), z.string().date()]).optional(),
  message: z.string().trim().min(1).max(3000),
});

function failure(message: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ success: false, message }, { status, headers });
}

export async function POST(request: Request) {
  const mail = getBookingMailConfig(process.env);
  if (!mail) return failure("The booking form is unavailable right now.", 503);

  const payload: unknown = await request.json().catch(() => null);
  const booking = bookingSchema.safeParse(payload);
  if (!booking.success) {
    return failure("Check your name, email, and message and try again.", 400);
  }

  try {
    const retryAfter = await reserveBookingAttempt(mail.redis, request.headers.get("x-vercel-forwarded-for"));
    if (retryAfter) {
      return failure("Too many attempts. Wait a minute and try again.", 429, {
        "Retry-After": String(retryAfter),
      });
    }
  } catch {
    return failure("The booking form is unavailable right now.", 503);
  }

  const { name, email, phone, venue, date, message } = booking.data;
  const details = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone && `Phone: ${phone}`,
    venue && `Venue: ${venue}`,
    date && `Preferred date: ${date}`,
  ].filter(Boolean);

  try {
    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: { user: mail.user, pass: mail.pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });

    const result = await transport.sendMail({
      from: mail.user,
      replyTo: email,
      to: bookingEmail,
      subject: `Booking inquiry from ${name}`,
      text: `${details.join("\n")}\n\nMessage:\n${message}`,
    });
    if (result.accepted.length === 0) {
      return failure("The mail server did not accept your inquiry.", 502);
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? error.code : "UNKNOWN";
    console.error("Booking email failed", code);
    return failure("Your inquiry could not be sent.", 502);
  }
}
