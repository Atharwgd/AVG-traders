// WhatsApp contact helpers.
// Buyers in the Gulf and South Asia overwhelmingly prefer WhatsApp over forms,
// so every CTA opens a chat with the enquiry context already filled in — the
// buyer only has to fill the blanks and hit send.

export const WHATSAPP_NUMBER = "917058875028"; // +91 70588 75028

/** Build a wa.me link with a pre-filled message. */
export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const SIGN_OFF = "\n\nProduct: \nQuantity: \nDestination port: ";

export const WA = {
  /** Floating button / generic enquiry. */
  general: `Hi AVG Traders, I'd like a quotation.${SIGN_OFF}`,
  /** Hero call-to-action. */
  hero: `Hi AVG Traders, I'd like today's price and a quotation.${SIGN_OFF}`,
  /** Contact section. */
  contact: `Hi AVG Traders, I have an export enquiry.${SIGN_OFF}`,
  /** Per-product enquiry, used on the product cards. */
  product: (name: string) =>
    `Hi AVG Traders, please send a written quotation for ${name}.\n\nGrade/Spec: \nQuantity: \nDestination port: `,
} as const;
