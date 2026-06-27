import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../lib/whatsapp";

export default function WhatsAppFloatingButton() {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ECTROAUTOS on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#25D366] text-white pl-3 pr-4 py-3 rounded-full shadow-lg hover:scale-105 transition"
    >
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-60 animate-beacon-ring" />
        <MessageCircle size={22} className="relative" />
      </span>
      <span className="hidden sm:inline text-sm font-semibold">WhatsApp Us</span>
    </a>
  );
}
