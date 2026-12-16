import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Ellipsis } from "lucide-react";

export default function Navbar({ t, language, toggleLanguage, immersive }) {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const menu = useRef(null);
  const { pathname, hash } = useLocation();
  const te = language === "te";
  const primary = [
    ["/", t.home],
    ["/explore", te ? "ప్రదేశాలు" : "Explore"],
    ["/races", te ? t.races : "Races"],
    ["/festival-highlights", te ? "ఉత్సవ విశేషాలు" : "Festival Highlights"],
    ["/cultural-events", te ? "సాంస్కృతిక కార్యక్రమాలు" : "Cultural Events"],
    ["/routes", te ? t.routes : "Route & Elevation"],
    ["/destinations", te ? "ప్రయాణం & వసతి" : "Travel & Stay"],
    ["/schedule", t.schedule],
  ];
  const extra = [
    ["/#experiences", te ? "ఉత్సవం" : "Festival"],
    ["/experiences", t.experiences],
    ["/events", te ? "పండుగలు" : "Events & festivals"],
    ["/homestays", te ? "హోమ్‌స్టేలు" : "Homestays"],
    ["/itinerary", te ? "ప్రయాణ ప్రణాళిక" : "Plan trip"],
    ["/#about", t.about],
    ["/gallery", t.gallery],
    ["/results", t.results],
    ["/partners", t.partners],
    ["/contact", t.contact],
  ];
  useEffect(() => {
    if (!open) return;
    function outside(e) {
      if (!header.current?.contains(e.target)) setOpen(false);
    }
    function escape(e) {
      if (e.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  useEffect(() => setOpen(false), [pathname, hash]);
  const link = ([to, label]) => (
    <Link
      key={to}
      to={to}
      aria-current={pathname + hash === to ? "page" : undefined}
      onClick={() => setOpen(false)}
    >
      {label}
    </Link>
  );
  const languages = (
    <div className="festival-languages" aria-label="Language">
      <button lang="en" aria-pressed={!te} onClick={() => te && toggleLanguage()}>
        EN
      </button>
      <button lang="te" aria-pressed={te} onClick={() => !te && toggleLanguage()}>
        తెలుగు
      </button>
    </div>
  );
  return (
    <>
      {!immersive && <PartnerRibbon t={t} />}
      <header ref={header} className="festival-header" data-immersive={immersive || undefined}>
        <div className="festival-width nav-row">
          <Link
            to="/"
            aria-label="Araku Usthav 2027"
            className="mini-brand"
            onClick={() => setOpen(false)}
          >
            <span className="mini-emblem" />
            <span className="mini-word">
              <b>ARAKU</b>
              <small>USTHAV 2027</small>
            </span>
          </Link>
          <nav aria-label="Main" className="festival-links">
            {primary.map(link)}
          </nav>
          <div className="nav-end">
            {languages}
            <Link to="/register" className="festival-button" onClick={() => setOpen(false)}>
              {t.register}
            </Link>
            <button
              ref={menu}
              className="nav-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="festival-menu"
              onClick={() => setOpen(!open)}
            >
              {open ? (
                <X />
              ) : (
                <>
                  <Menu className="compact-icon" />
                  <Ellipsis className="wide-icon" />
                </>
              )}
            </button>
          </div>
          {open && (
            <nav id="festival-menu" aria-label={t.more}>
              <div className="compact-links">{primary.map(link)}</div>
              {extra.map(link)}
              {languages}
            </nav>
          )}
        </div>
      </header>
    </>
  );
}

export function PartnerRibbon({ t }) {
  return (
    <Link to="/partners" className="partner-ribbon" aria-label={t.partners}>
      <span
        role="img"
        aria-label="Government of Andhra Pradesh, Andhra Pradesh Tourism, Sports Authority of Andhra Pradesh, Fit India and Indian Athletics"
      />
    </Link>
  );
}
