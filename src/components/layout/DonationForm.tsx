import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, HeartHandshake, Mail, ShieldCheck, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact, donatePurposes, payment } from "@/lib/site";
import { isValidAmount, upiPaymentLink } from "@/lib/upi";

const presetAmounts = [500, 1000, 2500, 5000];
const frequencies = ["One-time", "Monthly"] as const;
const programmes = donatePurposes.map((p) => p.programme);

const inr = (amount: number) => amount.toLocaleString("en-IN", { maximumFractionDigits: 2 });

const emptyDonor = { name: "", email: "", mobile: "", pan: "", address: "", message: "" };

/** Two-step donation: choose the gift and give details, then pay by UPI and ask for a receipt. */
export function DonationForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [amountText, setAmountText] = useState("1000");
  const [frequency, setFrequency] = useState<(typeof frequencies)[number]>("One-time");
  const [programme, setProgramme] = useState(programmes[0]);
  const [donor, setDonor] = useState(emptyDonor);
  const [reference, setReference] = useState("");
  const [emailOpened, setEmailOpened] = useState(false);
  const [qr, setQr] = useState<string | null>(null);

  const amount = Number(amountText);
  const valid = isValidAmount(amount);
  const rupees = valid ? inr(amount) : "0";
  const upiLink = valid ? upiPaymentLink(amount, programme) : "";

  // The payment step's QR code carries the chosen amount, so the donor has nothing to type.
  useEffect(() => {
    if (step !== 2 || !upiLink) return;
    let cancelled = false;
    setQr(null);
    import("qrcode")
      .then((m) => m.default.toDataURL(upiLink, { width: 640, margin: 2, errorCorrectionLevel: "M" }))
      .then((url) => !cancelled && setQr(url))
      // The bank's own QR image still works; the donor then types the amount.
      .catch(() => !cancelled && setQr(payment.qr));
    return () => {
      cancelled = true;
    };
  }, [step, upiLink]);

  const setField = (key: keyof typeof emptyDonor) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setDonor((d) => ({ ...d, [key]: e.target.value }));

  const goTo = (next: 1 | 2) => {
    setStep(next);
    document.getElementById("donation-form")?.scrollIntoView({ block: "start" });
  };

  const continueToPayment = (e: FormEvent) => {
    e.preventDefault();
    if (valid) goTo(2);
  };

  const requestReceipt = (e: FormEvent) => {
    e.preventDefault();
    const body = [
      `Full name: ${donor.name}`,
      `Email: ${donor.email}`,
      `Mobile: +91 ${donor.mobile}`,
      `Amount: INR ${amount.toFixed(2)}`,
      `Frequency preference: ${frequency}`,
      `Programme: ${programme}`,
      `UPI reference / UTR: ${reference}`,
      `PAN: ${donor.pan.toUpperCase() || "Not provided"}`,
      `Address: ${donor.address || "Not provided"}`,
      `Message: ${donor.message || "Not provided"}`,
      "",
      "Please verify the payment and share a donation receipt.",
    ].join("\n");
    window.location.href = `${contact.emailHref}?subject=${encodeURIComponent("READS donation receipt request")}&body=${encodeURIComponent(body)}`;
    setEmailOpened(true);
  };

  return (
    <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_.8fr]">
      <div>
        <ol className="mb-9 flex gap-8 border-b pb-6" aria-label="Donation steps">
          <li className="donation-step" data-active={step === 1} aria-current={step === 1 ? "step" : undefined}>
            <span>1</span>Your donation
          </li>
          <li className="donation-step" data-active={step === 2} aria-current={step === 2 ? "step" : undefined}>
            <span>2</span>Pay by UPI
          </li>
        </ol>

        {step === 1 ? (
          <form onSubmit={continueToPayment}>
            <fieldset>
              <legend className="font-display text-xl font-bold">Choose an amount</legend>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {presetAmounts.map((preset) => (
                  <Button
                    key={preset}
                    type="button"
                    variant="choice"
                    aria-pressed={amount === preset}
                    onClick={() => setAmountText(String(preset))}
                  >
                    ₹{inr(preset)}
                  </Button>
                ))}
              </div>
            </fieldset>
            <label className="mt-5 block text-sm font-semibold" htmlFor="donation-amount">
              Or enter another amount (₹)
              <input
                id="donation-amount"
                className="donation-input mt-2"
                type="number"
                inputMode="decimal"
                min="1"
                step="0.01"
                required
                placeholder="e.g. 1500"
                value={amountText}
                onChange={(e) => setAmountText(e.target.value)}
              />
            </label>
            <div className="mt-5 grid grid-cols-2 gap-3" role="group" aria-label="Donation frequency">
              {frequencies.map((f) => (
                <Button
                  key={f}
                  type="button"
                  variant="choice"
                  aria-pressed={frequency === f}
                  onClick={() => setFrequency(f)}
                >
                  {f}
                </Button>
              ))}
            </div>
            {frequency === "Monthly" && (
              <p className="mt-3 text-sm text-muted-foreground">
                Monthly gifts are made manually via UPI. No automatic debit will be set up.
              </p>
            )}

            <fieldset className="mt-8">
              <legend className="font-display text-xl font-bold">Support a programme</legend>
              <div className="mt-4 grid gap-3">
                {programmes.map((p) => (
                  <label key={p} className="programme-option">
                    <input
                      type="radio"
                      name="programme"
                      value={p}
                      checked={programme === p}
                      onChange={() => setProgramme(p)}
                    />
                    <span className="text-sm font-semibold">{p}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <h2 className="mt-9 text-xl font-bold">Your details</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold" htmlFor="donor-name">
                Full name *
                <input
                  id="donor-name"
                  autoComplete="name"
                  required
                  className="donation-input mt-2"
                  value={donor.name}
                  onChange={setField("name")}
                />
              </label>
              <label className="block text-sm font-semibold" htmlFor="donor-email">
                Email *
                <input
                  id="donor-email"
                  type="email"
                  autoComplete="email"
                  required
                  className="donation-input mt-2"
                  value={donor.email}
                  onChange={setField("email")}
                />
              </label>
              <label className="block text-sm font-semibold" htmlFor="donor-mobile">
                Mobile number *
                <span className="mt-2 flex items-center gap-3">
                  <span className="font-normal text-muted-foreground">+91</span>
                  <input
                    id="donor-mobile"
                    type="tel"
                    autoComplete="tel-national"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit Indian mobile number"
                    required
                    className="donation-input"
                    value={donor.mobile}
                    onChange={setField("mobile")}
                  />
                </span>
              </label>
              <label className="block text-sm font-semibold" htmlFor="donor-pan">
                PAN (optional, for receipt)
                <input
                  id="donor-pan"
                  className="donation-input mt-2 uppercase"
                  value={donor.pan}
                  onChange={setField("pan")}
                />
              </label>
            </div>
            <label className="mt-5 block text-sm font-semibold" htmlFor="donor-address">
              Address (optional)
              <textarea
                id="donor-address"
                autoComplete="street-address"
                rows={2}
                className="donation-input mt-2"
                value={donor.address}
                onChange={setField("address")}
              />
            </label>
            <label className="mt-5 block text-sm font-semibold" htmlFor="donor-message">
              Message (optional)
              <textarea
                id="donor-message"
                rows={3}
                className="donation-input mt-2"
                value={donor.message}
                onChange={setField("message")}
              />
            </label>
            <Button type="submit" size="lg" className="mt-7 h-12 w-full" disabled={!valid}>
              <HeartHandshake /> Donate ₹{rupees} <ArrowRight />
            </Button>
            <p className="mt-4 text-sm text-muted-foreground">
              Your details are used only when you choose to email READS for a receipt.
            </p>
          </form>
        ) : (
          <div>
            <Button variant="ghost" onClick={() => goTo(1)} className="mb-5">
              <ArrowLeft /> Edit your donation
            </Button>
            <h2 className="text-3xl font-bold">Pay ₹{rupees} by UPI</h2>
            <p className="mt-3 text-muted-foreground">Scan with {payment.apps}.</p>
            <div className="mx-auto my-7 max-w-xs rounded-lg border bg-card p-4">
              {qr ? (
                <img src={qr} alt={`READS UPI QR code for ₹${rupees}`} className="aspect-square w-full object-contain" />
              ) : (
                <div className="aspect-square w-full animate-pulse rounded bg-muted" aria-hidden />
              )}
            </div>
            <p className="text-center text-sm font-semibold text-primary">{payment.payee.pn}</p>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              Check the recipient and ₹{rupees} in your UPI app before paying.
            </p>
            <Button asChild className="mt-6 h-12 w-full">
              <a href={upiLink}>
                <Smartphone /> Open UPI app
              </a>
            </Button>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              This button works on a phone with a UPI app installed.
            </p>

            <form onSubmit={requestReceipt} className="mt-9 border-t pt-7">
              <h3 className="text-xl font-bold">Request your receipt</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                After payment, send your transaction reference to READS for verification.
              </p>
              <label className="mt-5 block text-sm font-semibold" htmlFor="upi-reference">
                UPI reference / UTR *
                <input
                  id="upi-reference"
                  required
                  className="donation-input mt-2"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                />
              </label>
              <Button type="submit" variant="outline" className="mt-4">
                <Mail /> Email donation details
              </Button>
              {emailOpened && (
                <p className="mt-4 flex items-center gap-2 text-sm text-primary" role="status">
                  <Check className="h-4 w-4 shrink-0" /> Your email draft is ready. Send it to request your receipt.
                </p>
              )}
            </form>
            <p className="mt-5 text-sm text-muted-foreground">
              Payment is verified by READS; this page does not confirm a completed payment.
            </p>
          </div>
        )}
      </div>

      <aside
        aria-label="Donation summary"
        className="donation-summary space-y-4 rounded-2xl border bg-card p-5 shadow-sm sm:p-6 lg:sticky lg:top-28"
      >
        <div className="flex items-center justify-between gap-3 border-b pb-3.5">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
              <HeartHandshake className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-bold">Donation Summary</h2>
              <p className="text-xs text-muted-foreground">Community-Led Rural Development</p>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-primary">
            Direct UPI
          </span>
        </div>
        <div className="space-y-3 rounded-xl bg-secondary/70 p-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Contribution</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-2">
              <span className="break-all text-2xl font-extrabold text-primary">₹{rupees}</span>
              <span className="rounded-md border bg-background px-2 py-0.5 text-xs font-bold">{frequency}</span>
            </p>
          </div>
          <div className="border-t border-border/60 pt-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Designated Programme</p>
            <p className="mt-0.5 text-sm font-semibold leading-snug">{programme}</p>
          </div>
        </div>
        <div className="space-y-2.5 pt-0.5 text-xs leading-relaxed text-muted-foreground">
          <div className="flex items-start gap-2.5 rounded-lg border border-primary/20 bg-primary/5 p-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div>
              <strong className="font-semibold text-primary">100% Direct Impact:</strong>
              <p>Direct transfer to READS&apos; official PNB account via UPI. Zero intermediary fees.</p>
            </div>
          </div>
          <p className="flex items-start gap-2 px-1">
            <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            Official donation receipt emailed by READS upon payment verification.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3 text-xs text-muted-foreground">
          <span>505 villages in Chhattisgarh</span>
          <span>20,500+ families supported</span>
        </div>
      </aside>
    </div>
  );
}
