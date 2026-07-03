import { Reveal } from "./Reveal";

const stats = [
  { val: "2016", lbl: "Fundada em Brasília" },
  { val: "ANVISA", lbl: "Certificação nacional" },
  { val: "2", lbl: "Cidades atendidas" },
  { val: "100%", lbl: "Serviços com garantia" },
];

export function StatsBar() {
  return (
    <div className="bg-brand px-6 py-[60px]">
      <Reveal
        stagger
        className="mx-auto grid max-w-container grid-cols-2 gap-6 text-center lg:grid-cols-4"
      >
        {stats.map((s) => (
          <div key={s.lbl}>
            <div className="font-display text-[40px] font-bold leading-none tracking-[-0.04em] text-white">
              {s.val}
            </div>
            <div className="mt-1.5 text-[13px] text-white/70">{s.lbl}</div>
          </div>
        ))}
      </Reveal>
    </div>
  );
}
