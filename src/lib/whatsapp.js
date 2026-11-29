import { profile } from "@/data/profile";

/**
 * Builds a wa.me deep link with the contact form's fields pre-filled into
 * the message body. Pure client-side — no backend, no form service. On a
 * phone it opens the WhatsApp app; on desktop it opens WhatsApp Web/Desktop.
 * The number comes from profile.whatsappNumber (country code, no "+").
 */
export function buildWhatsAppLink({ name, email, subject, message } = {}) {
  const lines = [
    "Hi Arun, I'm reaching out from your portfolio.",
    "",
    name && `*Name:* ${name}`,
    email && `*Email:* ${email}`,
    subject && `*Subject:* ${subject}`,
    "",
    message,
  ].filter((l) => l !== undefined && l !== false && l !== null);

  return `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(lines.join("\n").trim())}`;
}

// Plain chat link with a short greeting (used for the "WhatsApp" contact row).
export const whatsappChatLink = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
  "Hi Arun, I came across your portfolio and would like to connect."
)}`;
