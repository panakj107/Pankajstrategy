import { ReactNode } from "react";
import { Container } from "./Container";

export function Section({
  children,
  className = "",
  border = true,
}: {
  children: ReactNode;
  className?: string;
  border?: boolean;
}) {
  return (
    <section className={`${border ? "border-t border-line" : ""} py-20 sm:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
