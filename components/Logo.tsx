export function LogoMark({ size = 38 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 38 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <rect width="38" height="38" rx="10" fill="#E6F3EC" />
      <path d="M19 8L7 15.5V30h8v-7h8v7h8V15.5L19 8Z" fill="#1D5C3A" opacity=".18" />
      <path
        d="M19 9L8 16v13h7v-6h8v6h7V16L19 9Z"
        stroke="#1D5C3A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M19 9L8 16" stroke="#1D5C3A" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M19 9L30 16" stroke="#1D5C3A" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="25" cy="23" r="6" fill="#1D5C3A" />
      <path
        d="M22.5 23l1.5 1.5 2.5-2.5"
        stroke="#fff"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LogoMarkFooter({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 38 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <rect width="38" height="38" rx="10" fill="rgba(29,92,58,.25)" />
      <path
        d="M19 9L8 16v13h7v-6h8v6h7V16L19 9Z"
        stroke="#2E7D54"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="23" r="6" fill="#2E7D54" />
      <path
        d="M22.5 23l1.5 1.5 2.5-2.5"
        stroke="#fff"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <a href="#inicio" className="flex items-center gap-2.5" aria-label="Hometown Dedetizadora">
      {footer ? <LogoMarkFooter /> : <LogoMark />}
      <span className="flex flex-col leading-none">
        <span
          className="font-display text-[14px] font-bold tracking-[-0.02em]"
          style={{ color: footer ? "#fff" : "var(--g)" }}
        >
          HOMETOWN
        </span>
        <span
          className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: footer ? "rgba(255,255,255,.4)" : "var(--tx3)" }}
        >
          Dedetizadora
        </span>
      </span>
    </a>
  );
}
