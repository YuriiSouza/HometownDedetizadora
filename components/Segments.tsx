import { Reveal } from "./Reveal";
import { HouseIcon, BuildingIcon, StoreIcon, PulseIcon } from "./Icons";
import { segments } from "@/lib/data";
import type { ReactNode } from "react";

const icons: ReactNode[] = [
  <HouseIcon key="h" width={22} height={22} />,
  <BuildingIcon key="b" width={22} height={22} />,
  <StoreIcon key="s" width={22} height={22} />,
  <PulseIcon key="p" width={22} height={22} />,
];

export function Segments() {
  return (
    <section id="atendemos" className="bg-bg-white px-6 py-24">
      <div className="mx-auto max-w-container">
        <Reveal>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-brand-medium">
            Para quem atendemos
          </p>
          <h2 className="font-display text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.07] tracking-[-0.03em]">
            Residencial, comercial
            <br />e industrial
          </h2>
          <p className="mt-3 max-w-[50ch] text-[16px] leading-[1.65] text-ink-secondary">
            Soluções específicas para cada tipo de ambiente, com segurança e
            eficácia comprovadas.
          </p>
        </Reveal>

        <Reveal stagger className="mt-12 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {segments.map((seg, i) => (
            <div
              key={seg.name}
              className="flex flex-col gap-2.5 rounded-[18px] border-[1.5px] border-[var(--bdr)] bg-bg-white p-[26px_22px] shadow-card transition-[box-shadow,border-color,transform] hover:-translate-y-[3px] hover:border-[var(--gbdr)] hover:shadow-hover"
            >
              <div className="grid h-[44px] w-[44px] place-items-center rounded-[12px] border border-[var(--gbdr)] bg-brand-light text-brand">
                {icons[i]}
              </div>
              <div className="font-display text-[15px] font-semibold text-ink">
                {seg.name}
              </div>
              <div className="text-[12px] leading-[1.55] text-ink-secondary">
                {seg.description}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
