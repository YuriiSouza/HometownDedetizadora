import { Reveal } from "./Reveal";
import {
  InsectIcon,
  TermiteIcon,
  RodentIcon,
  SanitizeIcon,
  ShieldCheckIcon,
  ChatIcon,
} from "./Icons";
import { services, contacts } from "@/lib/data";
import type { ReactNode } from "react";

const icons: Record<string, ReactNode> = {
  desinsetizacao: <InsectIcon width={24} height={24} />,
  descupinizacao: <TermiteIcon width={24} height={24} />,
  desratizacao: <RodentIcon width={24} height={24} />,
  sanitizacao: <SanitizeIcon width={24} height={24} />,
  dedetizacao: <ShieldCheckIcon width={24} height={24} />,
};

export function Services() {
  return (
    <section id="servicos" className="px-6 py-24 sm:px-6">
      <div className="mx-auto max-w-container">
        <Reveal>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-brand-medium">
            Especialidades
          </p>
          <h2 className="font-display text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.07] tracking-[-0.03em]">
            O que eliminamos
          </h2>
          <p className="mt-3 max-w-[50ch] text-[16px] leading-[1.65] text-ink-secondary">
            Controle integrado com produtos de baixa toxicidade, registrados e
            aprovados pela ANVISA.
          </p>
        </Reveal>

        <Reveal
          stagger
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((svc) => (
            <article
              key={svc.id}
              className="relative flex flex-col gap-3 rounded-[20px] border p-[28px_24px] shadow-card transition-[box-shadow,transform,border-color] hover:-translate-y-1 hover:border-[var(--gbdr)] hover:shadow-hover"
              style={
                svc.featured
                  ? {
                      borderColor: "var(--gbdr)",
                      background: "linear-gradient(145deg,var(--gl),#fff)",
                    }
                  : { borderColor: "var(--bdr)", background: "var(--bg1)" }
              }
            >
              {svc.badge && (
                <span className="absolute -top-[11px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-cta px-3 py-[3px] text-[10px] font-bold uppercase tracking-[0.05em] text-white">
                  {svc.badge}
                </span>
              )}
              <div className="grid h-[50px] w-[50px] place-items-center rounded-[14px] border border-[var(--gbdr)] bg-brand-light text-brand">
                {icons[svc.id]}
              </div>
              <div className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">
                {svc.name}
              </div>
              <div className="text-[13px] leading-[1.6] text-ink-secondary">
                {svc.description}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-[5px]">
                {svc.pests.map((pest) => (
                  <span
                    key={pest}
                    className="rounded-full border border-[var(--bdr)] bg-bg-muted px-[9px] py-[3px] text-[10px] font-medium text-ink-secondary"
                  >
                    {pest}
                  </span>
                ))}
              </div>
            </article>
          ))}

          <article
            className="flex flex-col items-center justify-center gap-2 rounded-[20px] p-[40px_24px] text-center"
            style={{ border: "2px dashed var(--bdr)", background: "var(--bg)" }}
          >
            <ChatIcon width={32} height={32} className="text-ink-muted" />
            <div className="font-display text-[15px] font-semibold text-ink-secondary">
              Outro tipo de praga?
            </div>
            <a
              href={contacts.wa_outro}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 rounded-full bg-cta px-5 py-2.5 text-[13px] font-semibold text-white transition-[background] hover:bg-cta-hover"
            >
              Fale conosco
            </a>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
