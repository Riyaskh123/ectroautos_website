// Single source of truth for the WhatsApp enquiry number.
// Format: country code + number, no "+", no spaces, no leading zero.
export const WHATSAPP_NUMBER = "918714914848";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi ECTROAUTOS, I'm interested in your emergency vehicle lighting & sound systems. Please share more details.";

/**
 * Builds a wa.me link that opens WhatsApp with a pre-filled message.
 */
export function getWhatsAppLink(message = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
