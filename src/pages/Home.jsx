import JourneyPath from "../components/JourneyPath";
import mobileDawn from "../assets/hero/araku-sunrise-mobile.webp";
import dawn from "../assets/hero/araku-sunrise.webp";
import { RaceCards, FestivalCards } from "../components/FestivalCards";
import MultiplaneScrollHero from "../components/MultiplaneScrollHero";
import clouds from "../assets/hero/clouds.webp";
import sunrise from "../assets/hero/valley-enhanced.webp";
import hillSunrise from "../assets/hero/hill-sunrise-enhanced.webp";
import ridgeSunrise from "../assets/hero/ridge-sunrise-wide.webp";
import mobileRidge from "../assets/hero/ridge-sunrise-enhanced.webp";
import { ArrowRight, ArrowUpRight, MapPin, Mountain, Footprints, Coffee } from "lucide-react";
import { Link } from "react-router-dom";
import Countdown from "../components/Countdown";
import { destinations } from "../data/content.js";
import SectionTitle from "../components/SectionTitle.jsx";
import { GuidePreview } from "./Guide";

const waterfallFilm = "dg6R2LjlS9E";

const landscapes = [
  {
    src: dawn,
    mobileSrc: mobileDawn,
    name: "Balloons over Araku Valley",
    focus: "50% 35%",
    phoneFocus: "92% 16%",
  },
  { src: clouds, name: "Hills above the clouds", focus: "50% 60%", phoneFocus: "63% 50%" },
  {
    src: sunrise,
    name: "Morning mist over the fields",
    focus: "50% 65%",
    phoneFocus: "62% 50%",
  },
  {
    src: hillSunrise,
    name: "Sunrise over misty hills",
    focus: "50% 18%",
    phoneFocus: "30% 50%",
  },
  {
    src: ridgeSunrise,
    mobileSrc: mobileRidge,
    name: "Sun rising between mountain ridges",
    focus: "30% 60%",
    phoneFocus: "62% 50%",
  },
];

export default function Home({ t, language }) {
  const te = language === "te";
  return (
    <>
      <JourneyPath />
      <MultiplaneScrollHero
        planes={landscapes}
        scrollLength={1.2}
        language={language}
        after={
          <>
            <RaceCards te={te} />
            <FestivalCards te={te} />
          </>
        }
      >
        <div className="festival-intro">
          <h1 className="event-mark">
            <span className="araku-emblem">
              <span className="sr-only">Araku </span>
            </span>
            <span className="event-edition">
              <span className="sr-only">Utsav 2027</span>
              <span aria-hidden="true">
                {Array.from("UTSAV 2027", (letter, index) => (
                  <span key={index} className="edition-letter" style={{ "--step": index }}>
                    {letter}
                  </span>
                ))}
              </span>
            </span>
          </h1>
          <p className="event-motto">Explore. Experience. Endure.</p>
          <h2>{t.heroLine}</h2>
          <p className="date-stroke">{te ? "12 – 14 ఫిబ్రవరి 2027" : "12 – 14 February 2027"}</p>
          <a
            className="event-location"
            href="https://www.google.com/maps/search/?api=1&query=Araku+Valley+Andhra+Pradesh"
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={18} />
            {te ? "అరకు లోయ, ఆంధ్రప్రదేశ్" : "Araku Valley, Andhra Pradesh"}
          </a>
          <Countdown te={te} />
          <div className="entry-actions">
            <Link to="/register" className="festival-button">
              {te ? t.register : "Register for 2027"}
            </Link>
            <Link to="/#races" className="festival-button ghost-button">
              {te ? t.explore : "Explore Race Guide"} <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </MultiplaneScrollHero>
      <section id="about" className="bg-cream px-5 py-24">
        <div className="mx-auto grid max-w-[1120px] gap-12">
          <figure className="min-w-0">
            <iframe
              className="block aspect-video w-full border-0 bg-forest"
              src="https://www.youtube-nocookie.com/embed/zrEgCHBf7WM?playsinline=1"
              title="Araku Monsoon unseen - Drone footage by Ashwin Explorer"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
            <figcaption className="mt-3 text-xs leading-5 text-forest/80">
              <a className="underline" href="https://youtu.be/zrEgCHBf7WM" target="_blank" rel="noreferrer">
                {te ? "యూట్యూబ్‌లో చూడండి" : "Watch on YouTube"}
              </a>{" · "}Ashwin Explorer
            </figcaption>
          </figure>
          <div>
            <SectionTitle
              eyebrow={te ? "తూర్పు కనుమలు · అల్లూరి జిల్లా" : "Eastern Ghats · Alluri district"}
              title={te ? "అరకు గిరిజన ప్రాంతంలోని జలపాతాలు" : "Waterfalls of the Araku hills"}
            />
            <p className="mt-5 leading-7 text-forest/85">
              {te
                ? "డుంబ్రిగూడ సమీపంలోని చాపరాయి వద్ద వాగు వెడల్పాటి రాతి మెట్లపై పలుచని తెరలాగా జాలువారుతుంది. బొర్రా గుహల దగ్గర కటికి జలపాతం అడవి మధ్య ఎత్తైన రాతి కొండపై నుంచి కిందకు దూకుతుంది."
                : "Near Dumbriguda, the stream at Chaparai spreads into a silver sheet over broad steps of rock. At Katiki, near Borra Caves, the water takes a steeper plunge down a forested cliff."}
            </p>
            <p className="mt-3 leading-7 text-forest/85">
              {te
                ? "ఈ కొండలు అనేక గిరిజన సముదాయాలకు నిలయం. స్థానిక గైడ్‌ను దారి గురించి అడగండి. గ్రామాల్లో ఎవరినైనా ఫొటో తీసే ముందు వారి అనుమతి తీసుకోండి."
                : "These hills are home to several tribal communities. Ask a local guide about the routes between villages and falls, and ask permission before photographing residents."}
            </p>
            <a className="text-action mt-5 mr-6" href={`https://www.youtube.com/watch?v=${waterfallFilm}`} target="_blank" rel="noreferrer">
              {te ? "\u0c1a\u0c3e\u0c2a\u0c30\u0c3e\u0c2f\u0c3f" : "Watch Chaparai Falls"} <ArrowUpRight size={16} />
            </a>
            <Link className="text-action mt-5" to="/explore?theme=6">
              {te ? "జలపాతాలను చూడండి" : "Explore nearby waterfalls"} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <details className="container-page mt-10 border-t border-forest/20 pt-6">
          <summary className="cursor-pointer font-bold">{t.aboutTitle}</summary>
          <div className="mt-6">
            <SectionTitle eyebrow={t.aboutEyebrow} title={t.aboutTitle} text={t.aboutText} />
            <h3 className="mt-6 font-display text-2xl font-bold">
              {te ? "అరకు అల్ట్రా ఎందుకు?" : "Why Araku Ultra?"}
            </h3>
            <p className="mt-3 text-sm leading-7 text-forest/80">
              {te
                ? "సమాజ పరుగు నుంచి కొండలపై అల్ట్రా వరకు ఆరు దూరాలు ఉన్నాయి. ఆంధ్రప్రదేశ్ క్రీడా ప్రాధికార సంస్థ నిర్వహించే ఈ పోటీ స్థానిక పర్యాటకానికి ఊతమిస్తుంది."
                : "Six distances bring first-time runners and experienced ultrarunners to the same valley. The Sports Authority of Andhra Pradesh organises Araku Ultra to grow trail running and draw visitors to local communities."}
            </p>
            <Link to="/partners" className="text-action mt-4">
              {t.partners}
              <ArrowUpRight size={16} />
            </Link>
            <div className="mt-8 flex flex-wrap gap-6 text-sm font-bold text-[#39553f]">
              <span className="flex items-center gap-2">
                <Mountain size={18} /> Eastern Ghats
              </span>
              <span className="flex items-center gap-2">
                <Footprints size={18} /> Trail running
              </span>
              <span className="flex items-center gap-2">
                <Coffee size={18} /> Local experiences
              </span>
            </div>
          </div>
        </details>
      </section>

      <section className="bg-cream px-5 py-24">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionTitle
              eyebrow={te ? "మీ ప్రయాణం" : "PLAN YOUR DISCOVERY"}
              title={t.destinationsTitle}
            />
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#9a6426]"
            >
              {t.destinations} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {destinations.slice(0, 3).map((place, i) => (
              <Link
                to={"/destinations#place-" + i}
                key={place.name}
                className="group overflow-hidden rounded-lg bg-white shadow-sm"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    loading="lazy"
                    src={place.image}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold">{te ? place.telugu : place.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {te ? place.te : place.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GuidePreview te={te} />
      <section className="bg-[#d8a13e] px-5 py-16">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="section-kicker text-[#59411f]">12—14 FEBRUARY 2027 · ARAKU VALLEY</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-[#173522]">{t.contactTitle}</h2>
            <p className="mt-2 text-sm text-[#514329]">{t.contactText}</p>
          </div>
          <Link
            to="/contact"
            className="rounded-full bg-[#153522] px-7 py-4 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-white hover:text-[#153522]"
          >
            {t.contact} <ArrowRight className="ml-2 inline" size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
