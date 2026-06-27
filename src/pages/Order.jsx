import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MessageCircle, MapPin, Phone } from "lucide-react";
import Seo from "../lib/seo";
import { getWhatsAppLink } from "../lib/whatsapp";
import { PRODUCTS } from "../data/products";

export default function Order() {
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get("product") || "";

  const [form, setForm] = useState({
    name: "",
    organization: "",
    phone: "",
    product: preselected,
    quantity: "",
    message: "",
  });

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function buildMessage() {
    const productName = PRODUCTS.find((p) => p.slug === form.product)?.name;
    const lines = [
      "Hi ECTROAUTOS, I'd like to enquire about your products.",
      form.name && `Name: ${form.name}`,
      form.organization && `Organization: ${form.organization}`,
      form.phone && `Phone: ${form.phone}`,
      productName && `Product of interest: ${productName}`,
      form.quantity && `Quantity: ${form.quantity}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean);
    return lines.join("\n");
  }

  function handleSubmit(e) {
    e.preventDefault();
    window.open(getWhatsAppLink(buildMessage()), "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <Seo
        title="Request a Quote / Enquiry"
        description="Request a quote for emergency vehicle lighting, sirens, beacons, or PA systems from ECTROAUTOS. Send your enquiry instantly via WhatsApp."
        path="/order"
      />

      <section className="bg-charcoal text-paper py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <span className="eyebrow text-amber">Get in Touch</span>
          <h1 className="font-display uppercase text-3xl sm:text-4xl mt-2 tracking-wide">
            Request a Quote or Send an Enquiry
          </h1>
          <p className="text-paper/60 mt-4 max-w-xl">
            Fill in a few details and send your enquiry straight to our team on WhatsApp — no
            account or sign-up needed.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 grid md:grid-cols-[1.3fr_1fr] gap-12">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Full Name" required>
              <input
                required
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className="input"
                placeholder="Your name"
              />
            </Field>
            <Field label="Organization">
              <input
                type="text"
                value={form.organization}
                onChange={(e) => update("organization", e.target.value)}
                className="input"
                placeholder="Hospital, dealership, fleet, etc."
              />
            </Field>
          </div>

          <Field label="Phone Number" required>
            <input
              required
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              className="input"
              placeholder="+91 XXXXX XXXXX"
            />
          </Field>

          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Product of Interest">
              <select
                value={form.product}
                onChange={(e) => update("product", e.target.value)}
                className="input"
              >
                <option value="">Select a product</option>
                {PRODUCTS.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
                <option value="other">Other / Not Sure</option>
              </select>
            </Field>
            <Field label="Quantity">
              <input
                type="text"
                value={form.quantity}
                onChange={(e) => update("quantity", e.target.value)}
                className="input"
                placeholder="e.g. 5 units"
              />
            </Field>
          </div>

          <Field label="Message">
            <textarea
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              className="input min-h-[110px]"
              placeholder="Tell us about your requirement, vehicle type, or fleet size"
            />
          </Field>

          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-[#25D366] text-white font-semibold hover:opacity-90 transition"
          >
            <MessageCircle size={18} />
            Send Enquiry via WhatsApp
          </button>
        </form>

        <aside className="space-y-6">
          <div className="p-6 rounded-lg bg-charcoal text-paper">
            <h3 className="font-display uppercase text-base tracking-wide mb-4">Direct Contact</h3>
            <ul className="space-y-3 text-sm text-paper/70">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 text-amber shrink-0" />
                Vazhakulam, Ernakulam, Kerala, India
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 text-amber shrink-0" />
                +91 87149 14848
              </li>
            </ul>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber hover:text-amber-dim"
            >
              <MessageCircle size={16} /> Chat directly on WhatsApp
            </a>
          </div>

          <div className="p-6 rounded-lg border border-charcoal-line/20 bg-white">
            <h3 className="font-display uppercase text-base tracking-wide mb-3">We Supply</h3>
            <ul className="text-sm text-charcoal/70 space-y-1.5">
              <li>✔ Emergency Vehicle Lighting Systems</li>
              <li>✔ LED Light Bars</li>
              <li>✔ Warning Beacons</li>
              <li>✔ Electronic Sirens</li>
              <li>✔ Public Address Systems</li>
              <li>✔ Control Panels &amp; Accessories</li>
              <li>✔ Pan India Supply</li>
            </ul>
          </div>
        </aside>
      </section>
    </>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-charcoal/80">
        {label} {required && <span className="text-alert">*</span>}
      </span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
