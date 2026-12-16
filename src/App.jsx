import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import TourismHero, { banners } from "./components/TourismHero";
import Navbar, { PartnerRibbon } from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Intro from "./components/Intro.jsx";
import Home from "./pages/Home.jsx";
import { Guide, sections } from "./pages/Guide";
import { translations } from "./data/content.js";
import { DestinationsPage, GalleryPage, PartnersPage } from "./pages/InfoPages.jsx";
const RegisterPage = lazy(() => import("./pages/EntryPages.jsx").then(m => ({ default: m.RegisterPage })));
const ContactPage = lazy(() => import("./pages/EntryPages.jsx").then(m => ({ default: m.ContactPage })));

// Load the GPS samples only when a runner opens the race information pages.
function racePage(name) {
  return lazy(async () => ({ default: (await import("./pages/RacePages.jsx"))[name] }));
}
const RoutesPage = racePage("RoutesPage");
const RacesPage = lazy(() => import("./pages/RacesPage"));
const SchedulePage = racePage("SchedulePage");
const FestivalHighlights = lazy(() => import("./pages/FestivalHighlights"));
const ResultsPage = racePage("ResultsPage");

function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  // Keep the runner's position when switching distances on the same page.
  const navigation = ["/routes", "/register", "/results"].includes(pathname) ? pathname : key;
  useEffect(() => {
    // Allow the sticky hero to finish measuring its scroll track before jumping.
    const frame = requestAnimationFrame(() => {
      const target = hash && document.getElementById(hash.slice(1));
      if (target) {
        // The race cards share the sticky hero. Skip its remaining photo transitions on a direct jump.
        const stage = target.closest(".msh-stage[data-pinned]");
        if (stage) {
          const panel = stage.querySelector(".msh-viewport");
          const end = stage.getBoundingClientRect().bottom - panel.offsetHeight;
          const inset = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
          window.scrollBy({ top: end + target.offsetTop - inset, behavior: "instant" });
        } else target.scrollIntoView({ behavior: "instant" });
      } else window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, navigation]);
  return null;
}

export default function App() {
  const { pathname, hash } = useLocation();
  const [intro, setIntro] = useState(
    () => pathname === "/" && !hash && !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const closeIntro = useCallback(() => setIntro(false), []);
  function replayIntro() {
    window.scrollTo({ top: 0, behavior: "instant" });
    setIntro(true);
  }
  const [language, setLanguage] = useState(() => localStorage.getItem("araku-language") || "en");
  const t = translations[language] || translations.en;
  const banner = banners[pathname];
  const props = { t, te: language === "te" };
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  function toggleLanguage() {
    const next = language === "en" ? "te" : "en";
    setLanguage(next);
    localStorage.setItem("araku-language", next);
  }
  return (
    <>
      {intro && <Intro onFinish={closeIntro} />}
      <div className="min-h-screen bg-cream" inert={intro ? "" : undefined}>
        <ScrollToTop />
        <Navbar immersive={!!banner} t={t} language={language} toggleLanguage={toggleLanguage} />
        <main>
          {banner && <TourismHero key={pathname} banner={banner} te={props.te} />}
          {banner && (
            <div id="section-content">
              <PartnerRibbon t={t} />
            </div>
          )}
          <Suspense
            fallback={
              <p className="container-page min-h-screen pt-32" role="status">
                {props.te ? "లోడ్ అవుతోంది…" : "Loading race details…"}
              </p>
            }
          >
            <Routes>
              <Route path="/" element={<Home t={t} language={language} />} />
              <Route path="/races" element={<RacesPage {...props} />} />
              <Route path="/destinations" element={<DestinationsPage {...props} />} />
              {sections.map(([path], index) => (
                <Route key={path} path={path} element={<Guide key={path} tab={index} te={props.te} />} />
              ))}
              <Route path="/schedule" element={<SchedulePage {...props} />} />
              <Route path="/festival-highlights" element={<FestivalHighlights te={props.te} />} />
              <Route path="/cultural-events" element={<FestivalHighlights te={props.te} cultural />} />
              <Route path="/gallery" element={<GalleryPage {...props} />} />
              <Route path="/register" element={<RegisterPage {...props} />} />
              <Route path="/contact" element={<ContactPage {...props} />} />
              <Route path="/routes" element={<RoutesPage {...props} />} />
              <Route path="/results" element={<ResultsPage {...props} />} />
              <Route path="/partners" element={<PartnersPage {...props} />} />
              <Route path="*" element={<Home t={t} language={language} />} />
            </Routes>
          </Suspense>
        </main>
        <Footer t={t} replayIntro={pathname === "/" ? replayIntro : undefined} language={language} />
      </div>
    </>
  );
}
