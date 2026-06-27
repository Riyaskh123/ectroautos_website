import { Link } from "react-router-dom";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import Beacon from "./Beacon";
import { PRODUCTS } from "../data/products";
import { getWhatsAppLink } from "../lib/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-paper">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Beacon color="amber" size={9} />
            <span className="font-display text-lg uppercase tracking-wide">Ectroautos</span>
          </div>
          <p className="text-sm text-paper/60 leading-relaxed">
            Emergency vehicle lighting & sound systems, manufactured in Kerala and delivered
            across India.
          </p>
        </div>

        <div>
          <h4 className="eyebrow text-amber mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-paper/70">
            <li><Link to="/about" className="hover:text-paper">About Us</Link></li>
            <li><Link to="/products" className="hover:text-paper">Products</Link></li>
            <li><Link to="/order" className="hover:text-paper">Request a Quote</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow text-amber mb-4">Products</h4>
          <ul className="space-y-2 text-sm text-paper/70">
            {PRODUCTS.slice(0, 5).map((p) => (
              <li key={p.slug}>
                <Link to={`/products/${p.slug}`} className="hover:text-paper">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="eyebrow text-amber mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm text-paper/70">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-amber" />
              <span>Vazhakulam, Ernakulam, Kerala, India</span>
            </li>
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 shrink-0 text-amber" />
              <span>+91 87149 14848</span>
            </li>
            <li>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-paper hover:text-amber font-medium"
              >
                <MessageCircle size={16} />
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-charcoal-line py-5 text-center text-xs text-paper/50">
        © {new Date().getFullYear()} ECTROAUTOS Pvt. Ltd. (OPC). All rights reserved.
      </div>
    </footer>
  );
}
