"use client";

import { useEffect, useRef, useState, type ReactElement, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { domAnimation, LazyMotion, m, useInView, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface CarouselProps {
  items: ReactElement[];
  autoplay?: boolean;
  autoplaySpeed?: number;
  suspended?: boolean;
  labels: { previous: string; next: string; pause: string; play: string };
}

const controlClass =
  "grid size-10 place-items-center rounded-full border border-forest/20 bg-white text-forest transition-colors hover:bg-forest hover:text-white focus-visible:outline-offset-2";

export function Carousel({
  items,
  autoplay = false,
  autoplaySpeed = 0.5,
  suspended = false,
  labels,
}: CarouselProps) {
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root);
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [viewport, api] = useEmblaCarousel(
    { align: "start", loop: true, duration: reducedMotion ? 0 : 25 },
    [AutoScroll({ playOnInit: false, speed: autoplaySpeed, startDelay: 1000 })],
  );
  const canPlay = autoplay && !reducedMotion;
  const playing = canPlay && visible && !suspended && !paused && !hovered && !focused;

  useEffect(() => {
    if (!api) return;
    // Embla stops the loop on drag and rebuilds it when the viewport resizes.
    const syncPlayback = () => {
      const scroll = api.plugins().autoScroll;
      if (playing) scroll.play();
      else scroll.stop();
    };
    syncPlayback();
    api.on("reInit", syncPlayback).on("pointerUp", syncPlayback);
    return () => {
      api.off("reInit", syncPlayback).off("pointerUp", syncPlayback);
    };
  }, [api, playing]);

  function step(direction: "previous" | "next") {
    if (!api) return;
    const scroll = api.plugins().autoScroll;
    scroll.stop();
    if (direction === "previous") api.scrollPrev();
    else api.scrollNext();
    if (playing) scroll.play();
  }

  return (
    <div ref={root}>
      <div
        className="overflow-hidden"
        ref={viewport}
        onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      >
        <LazyMotion features={domAnimation}>
          <div className="-ml-4 flex touch-pan-y">
            {items.map((item, index) => (
              <div
                key={item.key ?? index}
                className="min-w-0 shrink-0 basis-[80%] pl-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              >
                <m.div
                  initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                  animate={visible ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.5, delay: 0.12 * index, ease: "easeOut" }}
                >
                  {item}
                </m.div>
              </div>
            ))}
          </div>
        </LazyMotion>
      </div>
      <div className="mt-5 flex justify-center gap-3">
        <button
          type="button"
          className={controlClass}
          aria-label={labels.previous}
          onClick={() => step("previous")}
        >
          <ChevronLeft size={22} />
        </button>
        {canPlay && (
          <button
            type="button"
            className={controlClass}
            aria-label={paused ? labels.play : labels.pause}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        )}
        <button
          type="button"
          className={controlClass}
          aria-label={labels.next}
          onClick={() => step("next")}
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}

interface CardProps {
  title: string;
  category?: string;
  children: ReactNode;
  onClick: () => void;
}

export function Card({ title, category, children, onClick }: CardProps) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onClick}
      className={cn(
        "relative flex aspect-[5/6] max-h-96 w-full cursor-grab select-none flex-col justify-end overflow-hidden rounded-3xl bg-forest p-6 text-left text-white active:cursor-grabbing",
        "focus-visible:outline focus-visible:-outline-offset-4 focus-visible:outline-white",
      )}
    >
      {children}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
      {category && category !== title && (
        <span className="relative text-sm font-medium">{category}</span>
      )}
      <span className="relative mt-1 text-balance text-2xl font-bold leading-tight tracking-tight 2xl:text-3xl">
        {title}
      </span>
    </button>
  );
}

export default Carousel;
