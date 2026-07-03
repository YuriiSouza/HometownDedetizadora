import { Reveal } from "./Reveal";
import { WhatsAppIcon, PhoneIcon } from "./Icons";
import { contacts } from "@/lib/data";

export function CTABanner() {
  return (
    <section id="contato" className="px-6 py-20">
      <Reveal
        className="relative mx-auto flex max-w-container flex-wrap items-center justify-between gap-10 overflow-hidden rounded-[24px] p-[36px_28px] sm:p-[56px_52px]"
        style={{
          background: "linear-gradient(145deg,var(--g) 0%,#2a7a4e 100%)",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-[360px] w-[360px]"
          style={{
            background:
              "radial-gradient(circle,rgba(255,255,255,.07) 0%,transparent 65%)",
          }}
        />
        <div className="relative">
          <h2 className="mb-2.5 font-display text-[clamp(24px,3vw,36px)] font-bold leading-[1.1] tracking-[-0.03em] text-white">
            Solicite seu orçamento
            <br />
            agora mesmo
          </h2>
          <p className="max-w-[44ch] text-[15px] leading-[1.6] text-white/75">
            Atendimento rápido pelo WhatsApp. Brasília DF e Anápolis GO.
            Aceitamos cartão, débito e Pix.
          </p>
        </div>
        <div className="relative flex flex-col items-start gap-3 lg:items-end">
          <a
            href={contacts.wa_orcamento}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-[26px] py-[14px] text-[15px] font-bold text-brand transition-[background,transform] hover:-translate-y-px hover:bg-[#F0FAF4]"
          >
            <WhatsAppIcon width={17} height={17} />
            Falar no WhatsApp
          </a>
          <div className="flex flex-wrap justify-start gap-2.5 lg:justify-end">
            <a
              href={contacts.whatsapp_df}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[7px] rounded-full border-[1.5px] border-white/[.28] px-[18px] py-2.5 text-[13px] font-medium text-white/85 transition-[border-color,background] hover:border-white/60 hover:bg-white/[.08]"
            >
              <PhoneIcon width={13} height={13} className="opacity-70" />
              DF · {contacts.phone_df}
            </a>
            <a
              href={contacts.whatsapp_anapolis}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[7px] rounded-full border-[1.5px] border-white/[.28] px-[18px] py-2.5 text-[13px] font-medium text-white/85 transition-[border-color,background] hover:border-white/60 hover:bg-white/[.08]"
            >
              <PhoneIcon width={13} height={13} className="opacity-70" />
              Anápolis · {contacts.phone_anapolis}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
