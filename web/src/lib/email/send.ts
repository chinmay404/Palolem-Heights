import { Resend } from "resend";
import {
  bookingNotifyEmail,
  isEmailConfigured,
  resendApiKey,
  siteUrl,
} from "@/lib/env";
import { site, whatsappUrl } from "@/content/site";
import { formatDate, formatINR } from "@/lib/format";

const FROM = `Palolem Heights <bookings@palolemheights.com>`;

function layout(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;padding:0;background:#f5f1e8;font-family:Georgia,'Times New Roman',serif;color:#12291f;">
  <div style="max-width:560px;margin:0 auto;padding:32px 20px;">
    <div style="text-align:center;padding-bottom:24px;">
      <div style="font-size:22px;letter-spacing:0.18em;text-transform:uppercase;">Palolem Heights</div>
      <div style="font-size:12px;color:#3e6b4f;letter-spacing:0.14em;text-transform:uppercase;padding-top:4px;">Canacona · South Goa</div>
    </div>
    <div style="background:#fbf9f4;border-radius:12px;padding:32px 28px;">
      <h1 style="font-size:22px;font-weight:normal;margin:0 0 16px;">${title}</h1>
      ${body}
    </div>
    <div style="text-align:center;padding-top:24px;font-size:12px;color:#3e6b4f;line-height:1.8;">
      ${site.address.line1}, ${site.address.line2}, ${site.address.city}<br/>
      ${site.phonePrimary.display} · ${site.email}
    </div>
  </div></body></html>`;
}

function row(label: string, value: string) {
  return `<tr><td style="padding:6px 0;color:#3e6b4f;font-size:13px;text-transform:uppercase;letter-spacing:0.08em;">${label}</td><td style="padding:6px 0;text-align:right;font-size:15px;">${value}</td></tr>`;
}

function stayTable(d: {
  ref: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  totalAmountInr: number;
}) {
  return `<table style="width:100%;border-collapse:collapse;margin:16px 0;border-top:1px solid #eae3d3;border-bottom:1px solid #eae3d3;">
    ${row("Reference", `<strong>${d.ref}</strong>`)}
    ${row("Room", d.roomName)}
    ${row("Check-in", formatDate(d.checkIn))}
    ${row("Check-out", formatDate(d.checkOut))}
    ${row("Nights", String(d.nights))}
    ${row("Total (pay at property)", formatINR(d.totalAmountInr))}
  </table>`;
}

async function send(to: string, subject: string, html: string) {
  if (!isEmailConfigured) return;
  try {
    const resend = new Resend(resendApiKey);
    await resend.emails.send({ from: FROM, to, subject, html });
  } catch (err) {
    console.error("email send failed", err);
  }
}

export async function sendBookingReceivedEmail(d: {
  to: string;
  guestName: string;
  ref: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  totalAmountInr: number;
}) {
  const statusLink = `${siteUrl}/booking/${d.ref}?email=${encodeURIComponent(d.to)}`;
  await send(
    d.to,
    `Request received — ${d.ref} · Palolem Heights`,
    layout(
      `Thank you, ${d.guestName.split(" ")[0]}.`,
      `<p style="line-height:1.7;margin:0 0 8px;">Your booking request is with us. We personally confirm every stay — you'll hear back <strong>within 24 hours</strong>.</p>
      ${stayTable(d)}
      <p style="line-height:1.7;margin:0 0 20px;">Check your request status any time: <a href="${statusLink}" style="color:#3e6b4f;">${statusLink}</a></p>
      <p style="margin:0;"><a href="${whatsappUrl(`Hi! I just sent booking request ${d.ref}.`)}" style="display:inline-block;background:#12291f;color:#fbf9f4;text-decoration:none;padding:12px 24px;border-radius:999px;font-family:Arial,sans-serif;font-size:14px;">Chat with us on WhatsApp</a></p>`,
    ),
  );
}

export async function notifyOwnerOfRequest(d: {
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  ref: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  requests: string;
  totalAmountInr: number;
}) {
  if (!bookingNotifyEmail) return;
  await send(
    bookingNotifyEmail,
    `New booking request ${d.ref} — ${d.roomName}, ${formatDate(d.checkIn)}`,
    layout(
      `New request from ${d.guestName}`,
      `${stayTable(d)}
      <table style="width:100%;border-collapse:collapse;margin:0 0 16px;">
        ${row("Guests", String(d.guests))}
        ${row("Email", d.guestEmail)}
        ${row("Phone", d.guestPhone)}
        ${row("Requests", d.requests)}
      </table>
      <p style="margin:0;"><a href="${siteUrl}/admin" style="display:inline-block;background:#d9822b;color:#fbf9f4;text-decoration:none;padding:12px 24px;border-radius:999px;font-family:Arial,sans-serif;font-size:14px;">Open admin — confirm or decline</a></p>`,
    ),
  );
}

export async function sendStatusUpdateEmail(d: {
  to: string;
  guestName: string;
  ref: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  totalAmountInr: number;
  status: "confirmed" | "declined";
  note?: string;
}) {
  if (d.status === "confirmed") {
    await send(
      d.to,
      `Confirmed! ${d.ref} · See you in Palolem`,
      layout(
        `You're booked, ${d.guestName.split(" ")[0]}.`,
        `<p style="line-height:1.7;margin:0 0 8px;">Your stay is confirmed. Payment is at the property — cash or card.</p>
        ${stayTable(d)}
        <p style="line-height:1.7;margin:0 0 8px;"><strong>Getting here:</strong> ${site.address.line1}, ${site.address.line2}, ${site.address.city}. <a href="${site.mapsUrl}" style="color:#3e6b4f;">Open in Google Maps</a>.</p>
        <p style="line-height:1.7;margin:0 0 20px;">Check-in ${site.checkIn} · Check-out ${site.checkOut}. Tell us your arrival time on WhatsApp and we'll be ready.</p>
        <p style="margin:0;"><a href="${whatsappUrl(`Hi! Booking ${d.ref} confirmed — my arrival time is...`)}" style="display:inline-block;background:#12291f;color:#fbf9f4;text-decoration:none;padding:12px 24px;border-radius:999px;font-family:Arial,sans-serif;font-size:14px;">Share arrival time on WhatsApp</a></p>`,
      ),
    );
  } else {
    await send(
      d.to,
      `About your request ${d.ref} · Palolem Heights`,
      layout(
        `We're sorry — those dates didn't work out.`,
        `<p style="line-height:1.7;margin:0 0 8px;">We couldn't confirm your request for ${formatDate(d.checkIn)} – ${formatDate(d.checkOut)}.${d.note ? ` ${d.note}` : ""}</p>
        <p style="line-height:1.7;margin:0 0 20px;">Different dates often work — message us and we'll find something together.</p>
        <p style="margin:0;"><a href="${whatsappUrl(`Hi! My request ${d.ref} was declined — can we look at other dates?`)}" style="display:inline-block;background:#12291f;color:#fbf9f4;text-decoration:none;padding:12px 24px;border-radius:999px;font-family:Arial,sans-serif;font-size:14px;">Find other dates on WhatsApp</a></p>`,
      ),
    );
  }
}
