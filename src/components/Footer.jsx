import { navigation } from "../data/event";
import { Link } from "react-router-dom";
import { MapPin, ArrowUpRight } from "lucide-react";

export default function Footer({ t, replayIntro, language }) {
  return (
    <footer className="bg-[#0d2418] px-5 py-14 text-white">
      <div className="container-page grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold tracking-widest text-[#e5b65e] lg:text-3xl">
            ARAKU USTHAV 2027
          </p>
          <p className="mt-3 text-sm text-white/55">{t.footer}</p>
        </div>
        <div>
          <p className="section-kicker text-[#e5b65e]">Explore</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-white/65">
            {[...navigation(t), ["/register", t.register]].map(([url, label]) => (
              <Link className="hover:text-white" key={url} to={url}>
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="section-kicker text-[#e5b65e]">Event location</p>
          <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-white/65">
            <MapPin size={17} className="mt-1 shrink-0" />
            Araku Valley, Andhra Pradesh, India
          </p>
          <a
            className="mt-3 inline-flex items-center gap-2 text-sm text-[#e5b65e]"
            href="https://www.google.com/maps/search/?api=1&query=Araku+Valley+Andhra+Pradesh"
            target="_blank"
            rel="noreferrer"
          >
            Open map <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <div className="container-page mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-white/35">
        <span>
          © 2027 Araku Usthav. Independent festival guide. Race entries are handled by Araku Ultra.
        </span>
        {replayIntro && (
          <button
            type="button"
            className="text-[#e5b65e] hover:underline motion-reduce:hidden"
            onClick={replayIntro}
          >
            {language === "te" ? "పరిచయం మళ్లీ చూడండి" : "Replay intro"} ↻
          </button>
        )}
      </div>
    </footer>
  );
}
