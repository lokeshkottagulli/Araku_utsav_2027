import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Pause, Play } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
interface Testimonial {
  quote: string;
  name: string;
  designation: string;
  src: string;
  objectPosition?: string;
}
interface Colors {
  name?: string;
  designation?: string;
  testimony?: string;
  arrowBackground?: string;
  arrowForeground?: string;
  arrowHoverBackground?: string;
}
interface FontSizes {
  name?: string;
  designation?: string;
  quote?: string;
}
interface CircularTestimonialsProps {
  testimonials: Testimonial[];
  autoplay?: boolean;
  intervalMs?: number;
  pauseOnNavigate?: boolean;
  te?: boolean;
  colors?: Colors;
  fontSizes?: FontSizes;
}


export function CircularTestimonials({
  testimonials, autoplay = true, colors = {}, fontSizes = {}, te = false,
  intervalMs = 15000, pauseOnNavigate = true,
}: CircularTestimonialsProps) {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(autoplay && !reduce);
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  const active = testimonials[index];

  useEffect(() => {
    if (!playing || count < 2) return;
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % count), intervalMs);
    return () => window.clearTimeout(timer);
  }, [playing, count, index, intervalMs]);

  function move(step: number) {
    if (pauseOnNavigate) setPlaying(false);
    setIndex(i => (i + step + count) % count);
  }

  if (!active) return null;
  const button = "grid size-11 place-items-center rounded-full bg-[var(--arrow)] hover:bg-[var(--hover)] transition-colors";
  return (
    <div
      role="group"
      aria-label={te ? "పండుగలు" : "Festivals"}
      className="grid items-center gap-8 rounded-3xl bg-white px-5 py-8 shadow-sm md:grid-cols-2 md:p-10 lg:gap-12"
      onKeyDown={event => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
    >
      <div className="relative mx-auto mt-6 aspect-[6/5] w-[76%] [perspective:1000px] md:aspect-square">
        {testimonials.map(({ src, objectPosition }, i) => {
          const offset = (i - index + count) % count;
          const side = offset === count - 1 ? -1 : offset;
          return (
            <img key={src} src={src} alt="" decoding="async"
              className="absolute inset-0 size-full rounded-2xl object-cover shadow-xl motion-safe:transition-[transform,opacity] motion-safe:duration-700"
              style={{
                objectPosition,
                zIndex: side === 0 ? 3 : 1,
                opacity: Math.abs(side) <= 1 ? 1 : 0,
                transform: side === 0 ? "none" : Math.abs(side) === 1
                  ? `translate(${side * 21}%, -13%) scale(.85) rotateY(${-side * 15}deg)`
                  : "scale(.75)",
              }}
            />
          );
        })}
      </div>
      <div>
        <div className="mb-5 flex items-center gap-3"
          style={{
            "--arrow": colors.arrowBackground ?? "#18392d",
            "--hover": colors.arrowHoverBackground ?? "#a14d16",
            color: colors.arrowForeground ?? "white",
          } as React.CSSProperties}>
          <button type="button" className={button} onClick={() => move(-1)}
            aria-label={te ? "మునుపటి అంశం" : "Previous event"}><FaArrowLeft /></button>
          <span className="font-bold tabular-nums text-forest">{index + 1} / {count}</span>
          <button type="button" className={button} onClick={() => move(1)}
            aria-label={te ? "తదుపరి అంశం" : "Next event"}><FaArrowRight /></button>
          {autoplay && (
            <button type="button" className={button} onClick={() => setPlaying(!playing)}
              aria-label={playing ? (te ? "ఆపండి" : "Pause slideshow") : (te ? "ప్రారంభించండి" : "Play slideshow")}>
              {playing ? <Pause size={17} /> : <Play size={17} />}
            </button>
          )}
        </div>
        <div aria-live={playing ? "off" : "polite"} aria-atomic="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active.src}
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.2 }}>
              <h3 className="font-display font-bold leading-tight"
                style={{ color: colors.name, fontSize: fontSizes.name ?? "1.75rem" }}>{active.name}</h3>
              <p className="mt-2 font-semibold" style={{ color: colors.designation ?? "#984313", fontSize: fontSizes.designation }}>{active.designation}</p>
              <p className="mt-4 leading-7 text-forest/85" style={{ color: colors.testimony, fontSize: fontSizes.quote }}>{active.quote}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default CircularTestimonials;
