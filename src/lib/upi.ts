import { payment } from "@/lib/site";

/** A payable amount: at least ₹1, with no more than two decimal places. */
export function isValidAmount(amount: number): boolean {
  return Number.isFinite(amount) && amount >= 1 && Math.abs(amount * 100 - Math.round(amount * 100)) < 1e-6;
}

/** UPI payment address with the amount filled in; used for the QR code and the "Open UPI app" button. */
export function upiPaymentLink(amount: number, programme: string): string {
  const fields = {
    ...payment.payee,
    tn: `READS donation: ${programme}`,
    am: amount.toFixed(2),
    cu: "INR",
    mode: "02",
  };
  // Spaces must be %20: several UPI apps show the "+" that URLSearchParams writes. "@" stays as in the bank's QR.
  const query = Object.entries(fields)
    .map(([key, value]) => `${key}=${encodeURIComponent(value).replace("%40", "@")}`)
    .join("&");
  return `upi://pay?${query}`;
}
