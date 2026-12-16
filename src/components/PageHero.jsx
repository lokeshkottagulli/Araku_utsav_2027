import { ArrowUpRight } from "lucide-react";
import backdrop from "../assets/hero/valley-enhanced.webp";

export default function PageHero({ title, text, image = backdrop }) {
  return (
    <section
      className="page-hero"
      style={{ backgroundImage: "var(--banner-shade),url(" + image + ")" }}
    >
      <div className="container-page">
        <p className="section-kicker text-[#efc273]">Araku Usthav 2027 · 12–14 Feb</p>
        <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {text && <p className="mt-4 max-w-2xl leading-7 text-white/90">{text}</p>}
      </div>
    </section>
  );
}

export function External({ href, children, className = "text-action" }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}
