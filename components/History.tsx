import { Reveal } from "./Reveal";
import { HouseIcon, TeamIcon, ShieldCheckIcon, BookIcon, ShieldIcon } from "./Icons";
import type { ReactNode } from "react";

const timeline: { icon: ReactNode; title: string; text: string }[] = [
  {
    icon: <HouseIcon width={16} height={16} stroke="#fff" strokeWidth={2.5} />,
    title: "2016 · Fundação",
    text: "Empresa criada em Brasília com método trazido diretamente da Flórida, EUA — onde o fundador acumulou experiência prática em campo.",
  },
  {
    icon: <TeamIcon width={16} height={16} stroke="#fff" strokeWidth={2.5} />,
    title: "Equipe técnica especializada",
    text: "Biólogo responsável técnico capacita permanentemente a equipe em biologia dos insetos e estratégias atualizadas de controle.",
  },
  {
    icon: <ShieldCheckIcon width={16} height={16} stroke="#fff" strokeWidth={2.5} />,
    title: "Certificações & expansão",
    text: "Certificados pela ANVISA, Vigilância Sanitária, CRBio e Secretaria do Meio Ambiente. Hoje atendemos Brasília e Anápolis.",
  },
];

export function History() {
  return (
    <section id="historia" className="px-6 py-24">
      <div className="mx-auto max-w-container">
        <Reveal className="grid items-center gap-10 mdx:grid-cols-2 mdx:gap-20">
          {/* Left: story */}
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-brand-medium">
              Nossa História
            </p>
            <h2 className="font-display text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.07] tracking-[-0.03em]">
              Nascemos nos EUA,
              <br />
              crescemos no Brasil.
            </h2>
            <p className="mb-8 mt-3 max-w-[50ch] text-[16px] leading-[1.65] text-ink-secondary">
              Fundada em 2016, a Hometown trouxe da Flórida para Brasília um
              método único de controle de pragas — onde o clima tropical e as
              espécies de insetos são bem semelhantes às do Brasil.
            </p>

            <div className="flex flex-col">
              {timeline.map((item, i) => (
                <div key={item.title} className="flex items-start gap-5">
                  <div className="flex shrink-0 flex-col items-center">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand">
                      {item.icon}
                    </div>
                    {i < timeline.length - 1 && (
                      <div className="my-1 min-h-[40px] w-0.5 flex-1 bg-[var(--gbdr)]" />
                    )}
                  </div>
                  <div className={i < timeline.length - 1 ? "pb-7" : ""}>
                    <div className="mb-1 font-display text-[13px] font-semibold text-brand">
                      {item.title}
                    </div>
                    <div className="text-[14px] leading-[1.6] text-ink-secondary">
                      {item.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: feature cards */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="col-span-full flex flex-col gap-2.5 rounded-[20px] bg-brand p-[28px_22px]">
              <div className="font-display text-[32px] font-bold leading-none tracking-[-0.04em] text-white">
                Flórida → Brasil
              </div>
              <div className="max-w-[36ch] text-[13px] leading-[1.55] text-white/75">
                Clima tropical semelhante ao Brasil — a experiência americana
                aplicada no combate às pragas locais.
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-[18px] border border-[var(--bdr)] bg-bg-white p-[22px] shadow-card">
              <div className="grid h-10 w-10 place-items-center rounded-[11px] border border-[var(--gbdr)] bg-brand-light text-brand">
                <BookIcon width={19} height={19} />
              </div>
              <div className="font-display text-[14px] font-semibold text-ink">
                Biólogo
                <br />
                responsável
              </div>
              <div className="text-[11px] leading-[1.5] text-ink-secondary">
                Responsável técnico com formação científica em biologia dos
                insetos.
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-[18px] border border-[var(--bdr)] bg-bg-white p-[22px] shadow-card">
              <div className="grid h-10 w-10 place-items-center rounded-[11px] border border-[var(--gbdr)] bg-brand-light text-brand">
                <ShieldIcon width={19} height={19} strokeWidth={1.7} />
              </div>
              <div className="font-display text-[14px] font-semibold text-ink">
                NR-33
                <br />
                NR-35
              </div>
              <div className="text-[11px] leading-[1.5] text-ink-secondary">
                Normas reguladoras e RDC 52/2009 rigorosamente seguidas.
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
