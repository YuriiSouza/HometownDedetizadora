"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  stagger?: boolean;
  className?: string;
  as?: "div" | "article";
  style?: React.CSSProperties;
  id?: string;
};

export function Reveal({
  children,
  stagger = false,
  className = "",
  as = "div",
  style,
  id,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -28px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const Tag = as;
  return (
    <Tag
      ref={ref as never}
      id={id}
      className={`${stagger ? "rv-s" : "rv"} ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
}
