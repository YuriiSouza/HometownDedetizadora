"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./Icons";
import { contacts } from "@/lib/data";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-[100] flex h-[62px] items-center transition-[background,box-shadow] duration-[250ms]"
      style={
        scrolled
          ? {
              background: "rgba(247,245,240,.94)",
              boxShadow: "0 1px 0 var(--bdr)",
              backdropFilter: "blur(16px)",
            }
          : undefined
      }
    >
      <div className="mx-auto flex w-full max-w-container items-center justify-between gap-8 px-6">
        <Logo />
        <nav aria-label="Navegação" className="hidden items-center gap-[26px] sm:flex">
          <a href="#servicos" className="text-[13px] font-medium text-ink-secondary transition-colors hover:text-brand">
            Serviços
          </a>
          <a href="#atendemos" className="text-[13px] font-medium text-ink-secondary transition-colors hover:text-brand">
            Atendemos
          </a>
          <a href="#contato" className="text-[13px] font-medium text-ink-secondary transition-colors hover:text-brand">
            Contato
          </a>
        </nav>
        <a
          href={contacts.wa_orcamento}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-[7px] whitespace-nowrap rounded-full bg-cta px-5 py-[9px] text-[13px] font-semibold text-white transition-[background,box-shadow] hover:bg-cta-hover hover:shadow-[0_4px_18px_rgba(217,95,26,.35)] sm:inline-flex"
        >
          <WhatsAppIcon width={13} height={13} />
          Orçamento grátis
        </a>
      </div>
    </header>
  );
}
