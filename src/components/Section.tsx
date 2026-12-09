import type { ReactNode } from "react";
import { Reveal } from "./motion/Reveal";

export function Section({ eyebrow, title, intro, children, id }: { eyebrow?: string; title?: string; intro?: string; children?: ReactNode; id?: string }) {
  return (
    <section id={id} className="py-14 sm:py-20">
      <div className="container-x">
        {(eyebrow || title) && (
          <Reveal as="header" className="mb-10 max-w-2xl">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h2 className="h2">{title}</h2>}
            {intro && <p className="lead mt-3">{intro}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export function PageHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="pt-14 sm:pt-20">
      <div className="container-x hero-in">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h1 !text-4xl sm:!text-5xl">{title}</h1>
        <p className="lead mt-4 max-w-2xl">{description}</p>
      </div>
    </section>
  );
}
