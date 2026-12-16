import { useEffect, useRef, useState } from "react";
import { ArrowRight, Calendar, Pause, Play, X } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { useInView, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { races } from "../data/event";
import { experiences } from "../data/content";
import { Carousel, Card } from "@/components/ui/specials-linear-carousel";

// Decorative ridge silhouettes. Measured elevations are shown on the route pages.
const ridges = [
  "M2 35L9 34 15 26 22 30 28 23 36 29 45 15 52 21 57 16 60 17 65 10 68 12 72 4 78 17 84 26 89 20 96 30",
  "M2 35L10 34 17 27 24 31 31 19 36 23 42 22 47 29 55 20 60 21 66 13 73 11 76 6 82 16 87 20 91 26 96 29",
  "M2 35L10 34 19 26 30 30 38 28 46 23 53 22 63 10 67 11 73 5 79 16 84 19 89 26 96 29",
  "M3 33L16 32 29 22 44 28 53 24 65 17 72 18 87 10 96 7",
  "M3 31L14 26 22 14 30 10 36 11 45 6 51 14 62 20 66 25 77 30 87 26 96 21",
  "M3 35L11 34 19 24 28 31 35 32 45 23 54 25 67 15 76 16 83 9 91 7 96 4",
];

export function RaceCards({ te }) {
  const shelf = useRef(null);
  const visible = useInView(shelf);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [viewport, api] = useEmblaCarousel({ active: !reduced, align: "start", loop: true }, [
    AutoScroll({ direction: "backward", speed: 0.55, startDelay: 600, playOnInit: false }),
  ]);
  const moving = visible && !paused && !hovered && !focused;
  useEffect(() => {
    if (!api || reduced) return;
    function sync() {
      const scroll = api.plugins().autoScroll;
      if (moving) scroll.play();
      else scroll.stop();
    }
    sync();
    api.on("reInit", sync).on("pointerUp", sync);
    return () => {
      api.off("reInit", sync).off("pointerUp", sync);
    };
  }, [api, moving, reduced]);

  return (
    <section ref={shelf} className="race-shelf festival-width" id="races">
      <h2 className="flex items-center gap-3">
        {te ? "రేసు విభాగాలు" : "Race Categories"}
        {!reduced && (
          <button
            type="button"
            className="pointer-events-auto rounded-full bg-black/30 p-1.5"
            aria-label={
              paused
                ? te
                  ? "కొనసాగించండి"
                  : "Resume race scrolling"
                : te
                  ? "ఆపండి"
                  : "Pause race scrolling"
            }
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        )}
      </h2>
      <div
        ref={viewport}
        className="race-viewport"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        <div className="distance-grid">
          {races.map((race, i) => {
            const marathon = race.id === "marathon" || race.id === "half";
            const name = te ? race.te : race.name;
            const tag = te
              ? ["100 మైళ్లు", "అల్ట్రా", "ట్రైల్"]
              : ["100 Miles", "Ultra Trail", "Trail Run"];
            return (
              <div className="race-slide" key={race.id}>
                <Link className="distance-card" to={"/routes?race=" + race.id}>
                  <div className="distance-line">
                    <h3 className={marathon ? "road-name" : ""}>
                      {marathon ? name : race.distance}
                    </h3>
                    {tag[i] && <span>{tag[i]}</span>}
                  </div>
                  <b>{marathon ? race.distance : name}</b>
                  <div className="distance-start">
                    {race.start} IST
                    <svg viewBox="0 0 100 42" aria-hidden="true">
                      <defs>
                        <linearGradient id={race.id + "-glow"} x1="0" y1="0" x2="0" y2="1">
                          <stop stopColor="#ee741f" stopOpacity=".34" />
                          <stop offset="1" stopColor="#ee741f" stopOpacity=".02" />
                        </linearGradient>
                      </defs>
                      <path d={ridges[i] + "V40H2Z"} fill={"url(#" + race.id + "-glow)"} />
                      <path
                        d={ridges[i]}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <circle cx="96" cy={ridges[i].split(" ").at(-1)} r="3" fill="currentColor" />
                    </svg>
                  </div>
                  <div className="distance-date">
                    <Calendar size={14} />
                    {te ? "ఫిబ్రవరి" : "Feb"} {race.day}, 2027
                  </div>
                  <span className="race-details">{te ? "రేసు వివరాలు" : "View Race Details"}</span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ActivityImage({ item }) {
  // The illustrated activities share one file with three equal-height photos.
  return (
    <div className="activity-photo">
      <img
        src={item.image}
        alt=""
        draggable={false}
        loading="lazy"
        style={item.panel == null ? undefined : { height: "300%", top: -100 * item.panel + "%" }}
      />
    </div>
  );
}

export function FestivalCards({ te }) {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  useEffect(() => {
    if (selected) dialog.current.showModal();
  }, [selected]);

  return (
    <section
      className="festival-experiences festival-width"
      id="experiences"
      aria-labelledby="experiences-title"
    >
      <h2 id="experiences-title">
        {te ? "ఉత్సవం & అనుభవాలు" : "Destination Festival & Experiences"}
      </h2>
      <Carousel
        autoplay
        suspended={!!selected}
        labels={{
          previous: te ? "మునుపటి అనుభవం" : "Previous experience",
          next: te ? "తదుపరి అనుభవం" : "Next experience",
          pause: te ? "చలనం ఆపండి" : "Pause scrolling",
          play: te ? "చలనం ప్రారంభించండి" : "Resume scrolling",
        }}
        items={experiences.map((item) => (
          <Card
            key={item.title}
            title={te ? item.teTitle : item.title}
            category={te ? item.telugu : item.caption}
            onClick={() => setSelected(item)}
          >
            <ActivityImage item={item} />
          </Card>
        ))}
      />
      <dialog
        className="activity-info"
        ref={dialog}
        aria-labelledby="activity-title"
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        {selected && (
          <article>
            <button
              type="button"
              aria-label={te ? "మూసివేయండి" : "Close"}
              onClick={() => dialog.current.close()}
            >
              <X size={19} />
            </button>
            <ActivityImage item={selected} />
            <div>
              <h3 id="activity-title">{te ? selected.teTitle : selected.title}</h3>
              <p>{te ? selected.te : selected.subtitle}</p>
              <Link className="text-action" to={selected.to}>
                {te ? "మరిన్ని వివరాలు" : selected.action}
                <ArrowRight size={15} />
              </Link>
            </div>
          </article>
        )}
      </dialog>
    </section>
  );
}
