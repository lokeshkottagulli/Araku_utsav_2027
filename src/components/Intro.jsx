import { useEffect, useRef, useState } from "react";
import "./Intro.css";

export default function Intro({ onFinish }) {
  const [opening, setOpening] = useState(false);
  const intro = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      onFinish();
      return;
    }

    reduced.addEventListener("change", onFinish);
    const reveal = () => setOpening(true);
    window.addEventListener("keydown", reveal);
    let cancelled = false;
    let playTimer;
    let fontTimer;

    if (opening) {
      // Also release the page if the browser doesn't fire animationend.
      playTimer = setTimeout(onFinish, 950);
    } else {
      const font = document.fonts.load("900 222px Inter").catch(() => {});
      const timeout = new Promise(resolve => { fontTimer = setTimeout(resolve, 1200); });
      Promise.race([font, timeout]).then(() => {
        if (cancelled) return;
        intro.current.classList.add("playing");
        playTimer = setTimeout(reveal, 1400);
      });
    }

    return () => {
      cancelled = true;
      clearTimeout(fontTimer);
      clearTimeout(playTimer);
      window.removeEventListener("keydown", reveal);
      reduced.removeEventListener("change", onFinish);
    };
  }, [opening, onFinish]);

  return (
    <div ref={intro} id="intro" aria-hidden="true"
      data-opening={opening || undefined}
      onPointerDown={() => setOpening(true)}
      onAnimationEnd={event => {
        if (event.target === event.currentTarget && opening) onFinish();
      }}>
      <svg viewBox="0 23 1000 414" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <g id="intro-name" textAnchor="middle">
            <text x="500" y="245" fontSize="245" textLength="930" lengthAdjust="spacingAndGlyphs"
              fill="var(--accent)">ARAKU</text>
            <text x="500" y="395" fontSize="133" textLength="930" lengthAdjust="spacingAndGlyphs"
              fill="var(--paper)">USTHAV 2027</text>
          </g>
          <filter id="intro-outline">
            <feMorphology in="SourceAlpha" operator="erode" radius="2" result="inside"/>
            <feComposite in="SourceGraphic" in2="inside" operator="out"/>
          </filter>
          <clipPath id="intro-outline-clip">
            <rect className="intro-wipe" x="-60" width="1120" height="460"/>
          </clipPath>
          <clipPath id="intro-fill-clip">
            <circle className="intro-flood" cx="0" cy="0" r="70"/>
          </clipPath>
        </defs>
        <g clipPath="url(#intro-outline-clip)" filter="url(#intro-outline)">
          <use href="#intro-name"/>
        </g>
        <g transform="translate(0 230)" clipPath="url(#intro-fill-clip)">
          <use href="#intro-name" y="-230"/>
        </g>
      </svg>
    </div>
  );
}
