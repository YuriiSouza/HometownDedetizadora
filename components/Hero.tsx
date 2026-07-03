import { Reveal } from "./Reveal";
import {
  WhatsAppIcon,
  ArrowRightIcon,
  InsectIcon,
  TermiteIcon,
  RodentIcon,
  VirusIcon,
} from "./Icons";
import { contacts } from "@/lib/data";

const stats = [
  { val: "ANVISA", lbl: "Certificados" },
  { val: "+9 anos", lbl: "Experiência" },
  { val: "Garantia", lbl: "Em todos os serviços" },
];

const pests = [
  {
    icon: <InsectIcon width={22} height={22} />,
    name: "Baratas & Insetos",
    tag: "Eliminação total de rasteiros e voadores",
    hl: true,
  },
  {
    icon: <TermiteIcon width={22} height={22} />,
    name: "Cupins",
    tag: "Efeito de transferência — elimina a rainha",
  },
  {
    icon: <RodentIcon width={22} height={22} />,
    name: "Roedores",
    tag: "Controle completo de ratos e ratazanas",
  },
  {
    icon: <VirusIcon width={22} height={22} />,
    name: "Sanitização",
    tag: "Vírus, bactérias e fungos — aprovado MS",
  },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-[100px]"
      style={{
        background:
          "linear-gradient(160deg,#FFFFFF 0%,var(--bg) 55%,#EBF2ED 100%)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle,rgba(29,92,58,.06) 1.5px,transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[180px] -top-[120px] h-[680px] w-[680px]"
        style={{
          background:
            "radial-gradient(circle,rgba(29,92,58,.07) 0%,transparent 65%)",
        }}
      />
      <div className="relative mx-auto grid w-full max-w-container items-center gap-12 lg:grid-cols-2 lg:gap-[72px]">
        <div>
          <Reveal className="mb-[22px] inline-flex items-center gap-2 rounded-full border border-[var(--gbdr)] bg-brand-light px-[14px] py-[5px] text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-medium">
            <span className="badge-dot h-1.5 w-1.5 rounded-full bg-brand-medium" />
            Brasília &amp; Anápolis · Desde 2016
          </Reveal>
          <Reveal
            as="div"
            className="mb-[18px] font-display text-[clamp(40px,5.2vw,68px)] font-bold leading-[1.02] tracking-[-0.035em]"
          >
            <h1>
              Seu lar
              <br />
              <span className="text-brand">protegido.</span>
              <br />
              Pragas, nunca mais.
            </h1>
          </Reveal>
          <Reveal className="mb-[30px] max-w-[44ch] text-[17px] leading-[1.65] text-ink-secondary">
            Controle integrado de pragas com produtos certificados pela ANVISA.
            Seguro para sua família, seus pets e o meio ambiente.
          </Reveal>
          <Reveal className="flex flex-wrap items-center gap-3">
            <a
              href={contacts.wa_orcamento}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cta px-[26px] py-[14px] text-[15px] font-semibold text-white transition-[background,box-shadow,transform] hover:-translate-y-px hover:bg-cta-hover hover:shadow-[0_6px_28px_rgba(217,95,26,.38)]"
            >
              <WhatsAppIcon width={17} height={17} />
              Solicitar orçamento
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--gbdr)] bg-brand-light px-6 py-[14px] text-[15px] font-medium text-brand transition-[background,border-color] hover:border-brand-medium hover:bg-[#d4ebda]"
            >
              Ver serviços
              <ArrowRightIcon width={14} height={14} />
            </a>
          </Reveal>
          <Reveal className="mt-10 flex flex-wrap gap-7 border-t border-[var(--bdr)] pt-7">
            {stats.map((s, i) => (
              <div key={s.val} className="flex items-center gap-7">
                {i > 0 && (
                  <span className="h-[30px] w-px self-center bg-[var(--bdr)]" />
                )}
                <span className="flex flex-col gap-[3px]">
                  <span className="font-display text-[22px] font-bold tracking-[-0.03em] text-brand">
                    {s.val}
                  </span>
                  <span className="text-[11px] text-ink-muted">{s.lbl}</span>
                </span>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal stagger className="grid grid-cols-2 gap-3">
          {pests.map((p) => (
            <div
              key={p.name}
              className="flex flex-col gap-2.5 rounded-[18px] border p-[22px] shadow-card transition-[box-shadow,transform] hover:-translate-y-[3px] hover:shadow-hover"
              style={
                p.hl
                  ? {
                      borderColor: "var(--gbdr)",
                      background: "linear-gradient(140deg,var(--gl),#fff)",
                    }
                  : { borderColor: "var(--bdr)", background: "var(--bg1)" }
              }
            >
              <div className="grid h-[46px] w-[46px] place-items-center rounded-[13px] border border-[var(--gbdr)] bg-brand-light text-brand">
                {p.icon}
              </div>
              <div className="font-display text-[15px] font-semibold text-ink">
                {p.name}
              </div>
              <div className="text-[12px] leading-[1.5] text-ink-secondary">
                {p.tag}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
