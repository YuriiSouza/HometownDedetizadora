import {
  ShieldIcon,
  CheckCircleIcon,
  ClockIcon,
  TeamIcon,
  LeafIcon,
} from "./Icons";

const items = [
  { icon: <ShieldIcon width={13} height={13} />, label: "Certificado ANVISA" },
  { icon: <CheckCircleIcon width={13} height={13} />, label: "Vigilância Sanitária" },
  { icon: <ClockIcon width={13} height={13} />, label: "Garantia em todos os serviços" },
  { icon: <TeamIcon width={13} height={13} />, label: "Equipe NR-33 · NR-35" },
  { icon: <LeafIcon width={13} height={13} />, label: "Seguro para pets & crianças" },
];

export function TrustBar() {
  return (
    <div className="bg-brand px-6 py-[18px]">
      <div className="mx-auto flex max-w-container flex-wrap items-center justify-center gap-7">
        {items.map((item, i) => (
          <div key={item.label} className="flex items-center gap-7">
            {i > 0 && (
              <span className="hidden h-[18px] w-px bg-white/20 sm:block" />
            )}
            <div className="flex items-center gap-[7px] text-[12px] font-medium text-white/[.88]">
              <span className="shrink-0 text-white/70">{item.icon}</span>
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
