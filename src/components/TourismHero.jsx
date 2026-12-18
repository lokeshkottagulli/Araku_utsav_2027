import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import culture from "../assets/culture.jpg";
import highlightsVideo from "../../images/gemini_generated_video_996d56c8.mp4";
import { LazyMotion, domAnimation, m, useScroll, useTransform, useReducedMotion } from "motion/react";
import ridge from "../assets/hero/ridge-sunrise-wide.webp";
import valley from "../assets/hero/valley-enhanced.webp";
import clouds from "../assets/hero/clouds.webp";
import balloons from "../assets/hero/araku-sunrise.webp";
import sunrise from "../assets/hero/hill-sunrise-enhanced.webp";
import "./TourismHero.css";

export const banners = {
  "/races": {
    title: ["Races", "రేసులు"],
    label: ["Araku Ultra · Six distances", "అరకు అల్ట్రా · ఆరు దూరాలు"],
    image: "/guide/araku-runner.webp",
    second: "/guide/race-forest.webp",
    focus: "51% 12%",
    alignTop: true,
  },
  "/festival-highlights": {
    video: highlightsVideo,
    title: ["Festival Highlights", "ఉత్సవ విశేషాలు"],
    label: ["Araku Utsav · 2027", "అరకు ఉత్సవం · 2027"],
    image: "/guide/araku-panorama.webp",
    second: balloons,
    secondFocus: "83% 50%",
  },
  "/cultural-events": {
    title: ["Cultural Events", "సాంస్కృతిక కార్యక్రమాలు"],
    label: ["Araku Valley · Living traditions", "అరకు లోయ · సంప్రదాయాలు"],
    image: culture,
    second: "/guide/araku-dancers.webp",
    secondFocus: "50% 0%",
    secondAlignTop: true,
    focus: "50% 55%",
  },
  "/routes": {
    title: ["Route & Elevation", "రేసు మార్గాలు"],
    label: ["Eastern Ghats · Course guide", "తూర్పు కనుమలు · మార్గదర్శిని"],
    image: clouds,
    second: "/guide/araku-hills.webp",
    focus: "58% 60%",
  },
  "/destinations": {
    title: ["Travel & Stay", "ప్రయాణం & వసతి"],
    label: ["Araku Valley · Andhra Pradesh", "అరకు లోయ · ఆంధ్రప్రదేశ్"],
    image: valley,
    second: "/guide/pine-forest.webp",
  },
  "/schedule": {
    title: ["Schedule", "కార్యక్రమాలు"],
    label: ["Araku Utsav · 12–14 February 2027", "అరకు ఉత్సవం · 12–14 ఫిబ్రవరి 2027"],
    image: ridge,
    second: sunrise,
    secondFocus: "28% 30%",
    focus: "28% 50%",
  },
};

export default function TourismHero({ banner, te }) {
  const hero = useRef(null);
  const reduced = useReducedMotion();
  const [second, setSecond] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const video = useRef(null);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);
  const showVideo = banner.video && !failed && !reduced;
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!showVideo) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.9);
    }, { threshold: 0.9 });
    observer.observe(hero.current);
    return () => observer.disconnect();
  }, [showVideo]);
  useEffect(() => {
    const player = video.current;
    if (!player) return;
    if (paused) player.pause();
    else player.play().catch(error => {
      if (error.name !== "AbortError") setPaused(true);
    });
  }, [paused, showVideo]);
  useEffect(() => {
    if (showVideo || !ready || paused || reduced) return;
    const timer = window.setInterval(() => setSecond(current => !current), 8000);
    return () => window.clearInterval(timer);
  }, [ready, paused, reduced, showVideo]);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "32%"]);
  const rise = useTransform(scrollYProgress, [0, 1], [0, -96]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const foreground = reduced ? undefined : { y: rise, opacity };
  const lang = te ? 1 : 0;
  return (
    <LazyMotion features={domAnimation}>
      <section className="tour-hero" ref={hero} aria-labelledby="tour-title" data-paused={paused}
        data-video-playing={showVideo && playing && inView ? "true" : undefined}>
        <m.div
          className="tour-landscape"
          data-align-top={banner.alignTop}
          style={reduced ? undefined : { y: drift }}
        >
          {showVideo ? (
            <video ref={video} src={banner.video} poster={banner.image}
              onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
              muted={muted} loop playsInline aria-hidden="true" onError={() => setFailed(true)}
              onVolumeChange={event => setMuted(event.currentTarget.muted)} />
          ) : <img
            src={banner.image}
            alt=""
            style={{ objectPosition: banner.focus }}
            {...{ fetchpriority: "high" }}
          />}
        </m.div>
        {!showVideo && <m.div
          className="tour-landscape tour-alternate"
          data-align-top={banner.secondAlignTop}
          data-visible={second}
          style={reduced ? undefined : { y: drift }}
        >
          <img src={banner.second} alt="" style={{ objectPosition: banner.secondFocus }}
            onLoad={() => setReady(true)} />
        </m.div>}
        <m.div className="tour-copy" style={foreground}>
          <p>{banner.label[lang]}</p>
          <h1 id="tour-title">{banner.title[lang]}</h1>
        </m.div>
        <m.a className="tour-descend" href="#section-content" style={foreground}>
          {te ? "కిందకు" : "Descend"}
        </m.a>
        {showVideo ? (
          <div className="tour-switch">
            <button type="button"
              aria-label={muted ? (te ? "శబ్దం ఆన్ చేయండి" : "Unmute video") : (te ? "శబ్దం ఆఫ్ చేయండి" : "Mute video")}
              onClick={() => {
                const player = video.current;
                player.muted = !player.muted;
                setMuted(player.muted);
                if (!player.muted && player.paused) {
                  player.play().then(() => setPaused(false)).catch(() => setPaused(true));
                }
              }}>
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <button type="button" onClick={() => setPaused(!paused)}
              aria-label={paused ? (te ? "వీడియో ప్లే చేయండి" : "Play video") : (te ? "వీడియో ఆపండి" : "Pause video")}>
              {paused ? <Play size={14}/> : <Pause size={14}/>}
            </button>
          </div>
        ) : ready && (
          <div className="tour-switch" role="group" aria-label={te ? "చిత్రాలు" : "Banner images"}>
            {[false, true].map((value, index) => (
              <button key={index} type="button" aria-pressed={second === value}
                aria-label={`${te ? "చిత్రం" : "Image"} ${index + 1}`}
                onClick={() => { setSecond(value); setPaused(true); }}>
                <span />
              </button>
            ))}
            {!reduced && (
              <button type="button" onClick={() => setPaused(!paused)}
                aria-label={paused ? (te ? "కొనసాగించండి" : "Play slideshow") : (te ? "ఆపండి" : "Pause slideshow")}>
                {paused ? <Play size={14}/> : <Pause size={14}/>}
              </button>
            )}
          </div>
        )}
      </section>
    </LazyMotion>
  );
}
