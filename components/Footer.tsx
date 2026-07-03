import { Logo } from "./Logo";
import {
  InstagramIcon,
  WhatsAppIcon,
  MapPinIcon,
  PhoneIcon,
  MailIcon,
} from "./Icons";
import { services, contacts } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-ink px-6 pb-7 pt-[52px]">
      <div className="mx-auto max-w-container">
        <div className="flex flex-wrap justify-between gap-12 border-b border-white/10 pb-10">
          <div>
            <Logo footer />
            <p className="mt-3.5 max-w-[28ch] text-[13px] leading-[1.65] text-white/45">
              Controle integrado de pragas com segurança, eficácia e respeito ao
              meio ambiente desde 2016.
            </p>
            <div className="mt-[18px] flex gap-2">
              <a
                href={contacts.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-[34px] w-[34px] place-items-center rounded-full border border-white/15 text-white/50 transition-colors hover:border-white/40 hover:text-white"
              >
                <InstagramIcon width={14} height={14} />
              </a>
              <a
                href={contacts.whatsapp_df}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-[34px] w-[34px] place-items-center rounded-full border border-white/15 text-white/50 transition-colors hover:border-white/40 hover:text-white"
              >
                <WhatsAppIcon width={14} height={14} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-3.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/35">
              Serviços
            </h4>
            <ul className="flex flex-col gap-[9px]">
              {services.map((s) => (
                <li key={s.id}>
                  <a
                    href="#servicos"
                    className="text-[13px] text-white/55 transition-colors hover:text-white"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/35">
              Contato
            </h4>
            <ul className="flex flex-col gap-[9px]">
              <li className="flex items-start gap-2 text-[13px] text-white/55">
                <MapPinIcon width={13} height={13} className="mt-0.5 shrink-0 text-brand-medium" />
                Brasília, DF &amp; Anápolis, GO
              </li>
              <li className="flex items-start gap-2 text-[13px] text-white/55">
                <PhoneIcon width={13} height={13} className="mt-0.5 shrink-0 text-brand-medium" />
                <a href="tel:5561992020606" className="transition-colors hover:text-white">
                  {contacts.phone_df} — DF
                </a>
              </li>
              <li className="flex items-start gap-2 text-[13px] text-white/55">
                <PhoneIcon width={13} height={13} className="mt-0.5 shrink-0 text-brand-medium" />
                <a href="tel:5562981832486" className="transition-colors hover:text-white">
                  {contacts.phone_anapolis} — Anápolis
                </a>
              </li>
              <li className="flex items-start gap-2 text-[13px] text-white/55">
                <MailIcon width={13} height={13} className="mt-0.5 shrink-0 text-brand-medium" />
                <a
                  href={`mailto:${contacts.email}`}
                  className="transition-colors hover:text-white"
                >
                  {contacts.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-6 text-[11px] text-white/30">
          <span>© 2026 Hometown Dedetizadora. Todos os direitos reservados.</span>
          <span>Crédito, Débito e Pix</span>
        </div>
      </div>
    </footer>
  );
}
