import { WhatsAppIcon } from "./Icons";
import { contacts } from "@/lib/data";

export function WAFloat() {
  return (
    <a
      href={contacts.wa_orcamento}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale pelo WhatsApp"
      className="wa-pulse fixed bottom-6 right-6 z-[200] flex items-center gap-2.5 rounded-full bg-[#25D366] py-3 pl-3.5 pr-3.5 text-[13px] font-semibold text-white transition-transform hover:scale-[1.04] sm:pr-5"
    >
      <WhatsAppIcon width={22} height={22} className="shrink-0" fill="#fff" />
      <span className="hidden sm:inline">Solicitar orçamento</span>
    </a>
  );
}
