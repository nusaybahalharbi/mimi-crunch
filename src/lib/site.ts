/**
 * Central site configuration.
 * Edit the WhatsApp number / message here and it updates everywhere
 * (hero button, order section, floating button, footer).
 */

// Local number as displayed to customers.
export const WHATSAPP_DISPLAY = "0560604424";

// International (E.164) form for the wa.me link.
// Saudi Arabia (+966): drop the leading 0 from the local number.
export const WHATSAPP_E164 = "966560604424";

// Pre-filled message that opens in WhatsApp.
export const WHATSAPP_MESSAGE = "Hi Mimi Crunch! I'd like to place an order.";

/** Ready-to-use wa.me deep link with the pre-filled order message. */
export const whatsappHref = `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;

export const siteConfig = {
  name: "Mimi Crunch",
  tagline: "Homemade Granola",
  description:
    "Freshly homemade granola from Mimi Crunch — made with love in small batches using premium ingredients. Order directly via WhatsApp.",
  // Used for absolute URLs (Open Graph, sitemap). Update to your real domain.
  url: "https://mimicrunch.com",
  whatsappDisplay: WHATSAPP_DISPLAY,
  whatsappHref,
} as const;
