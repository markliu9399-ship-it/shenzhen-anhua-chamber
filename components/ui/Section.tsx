import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "white" | "subtle";
};

const variants = {
  default: "bg-[var(--bg-page)]",
  white: "bg-white",
  subtle: "bg-[var(--bg-subtle)]",
};

export function Section({
  children,
  className = "",
  id,
  variant = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`section-glow relative ${variants[variant]} ${className}`}
      style={{ paddingBlock: "var(--section-py)" }}
    >
      <Container>{children}</Container>
    </section>
  );
}
