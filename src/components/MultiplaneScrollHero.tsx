"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { CSSProperties, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { ArrowDown, RotateCcw } from "lucide-react";
import "./MultiplaneScrollHero.css";

export interface MultiplanePlane {
  src: string;
  mobileSrc?: string;
  name: string;
  focus?: string;
  phoneFocus?: string;
}

interface MultiplaneScrollHeroProps {
  planes: readonly MultiplanePlane[];
  scrollLength?: number;
  children: ReactNode;
  after?: ReactNode;
  language: string;
}

// Hold each full photograph briefly before bringing in the next plane.
const MULTIPLANE_POSTER_PROGRESS = 0.82;
const smoothingHalfLife = 0.06;
const reducedQuery = "(prefers-reduced-motion: reduce)";
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function unit(value: number) {
  return Math.max(0, Math.min(1, value));
}

function easeInterval(value: number, start: number, end: number) {
  const t = unit((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

function entryWindow(index: number, count: number) {
  const step = MULTIPLANE_POSTER_PROGRESS / count;
  return [(index + 0.2) * step, (index + 1) * step] as const;
}

function poseLayer(plane: HTMLElement, index: number, count: number, progress: number) {
  const [start, end] = entryWindow(index, count);
  const entered = easeInterval(progress, start, end);
  const approaching = 1 - entered;
  // The supplied landscapes are opaque. Feather the leading edge as each one
  // rises, keeping the previous photograph visible behind it until it settles.
  plane.style.opacity = unit(entered / 0.32).toFixed(4);
  if (entered === 0 || entered === 1) {
    plane.style.transform = "none";
    plane.style.maskImage = "none";
    return;
  }
  const y = approaching * 18;
  const scale = 1 + approaching * 0.06;
  plane.style.transform = `translate3d(0, ${y.toFixed(3)}%, 0) scale(${scale.toFixed(5)})`;
  const edge = 92 - 132 * entered;
  plane.style.maskImage = `linear-gradient(transparent ${edge}%, black ${edge + 40}%)`;
}

function scrollParent(element: HTMLElement): HTMLElement | undefined {
  let parent = element.parentElement;
  while (parent && parent !== document.body && parent !== document.documentElement) {
    if (/^(auto|scroll|overlay)$/.test(getComputedStyle(parent).overflowY)) return parent;
    parent = parent.parentElement;
  }
}

function subscribeReduced(update: () => void) {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

interface StageHandle {
  scrollToProgress: (progress: number, behavior?: ScrollBehavior) => void;
}

interface StageProps {
  planes: readonly MultiplanePlane[];
  scrollLength: number;
  animate: boolean;
  stillIndex: number;
  label: string;
  children?: ReactNode;
  after?: ReactNode;
  onPlaneChange: (index: number) => void;
}

/** The scroll engine: a pinned viewport whose planes are posed from scroll progress. */
const Stage = forwardRef<StageHandle, StageProps>(function Stage(
  { planes, scrollLength, animate, stillIndex, label, children, after, onPlaneChange },
  ref,
) {
  const track = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const artwork = useRef<HTMLDivElement>(null);
  const controller = useRef<ScrollTrigger | null>(null);
  const distance = Math.max(0, scrollLength);
  useImperativeHandle(
    ref,
    () => ({
      scrollToProgress(value, behavior = "auto") {
        if (!Number.isFinite(value)) return;
        const movement = window.matchMedia(reducedQuery).matches ? "instant" : behavior;
        const trigger = controller.current;
        if (!trigger) {
          track.current?.scrollIntoView({ block: "start", behavior: movement });
          return;
        }
        const top = trigger.start + unit(value) * (trigger.end - trigger.start);
        (scrollParent(track.current!) ?? window).scrollTo({ top, behavior: movement });
      },
    }),
    [],
  );

  useIsoLayoutEffect(() => {
    const root = track.current!;
    const pin = viewport.current!;
    const camera = artwork.current!;
    const layers = Array.from(camera.children) as HTMLElement[];
    const scroller = scrollParent(root);
    let previous = -1;
    let activePlane = -1;
    let refreshFrame = 0;
    let lastPanelHeight = pin.clientHeight;

    function paint(raw: number) {
      // Browser scroll positions are rounded to the nearest CSS pixel.
      const interval = MULTIPLANE_POSTER_PROGRESS / Math.max(1, layers.length - 1);
      const stop = Math.round(raw / interval) * interval;
      const progress = Math.abs(raw - stop) < 0.0005 ? stop : unit(raw);
      if (progress === previous) return;
      previous = progress;
      // Give the distant hills a slower push as the next photo rises in front.
      const approach = animate ? easeInterval(progress, 0, interval) : 0;
      layers[0].style.transform = approach ? `scale(${1 + 0.1 * approach})` : "";
      let current = 0;
      for (let index = 1; index < layers.length; index++) {
        const [start, end] = entryWindow(index - 1, layers.length - 1);
        if (progress >= (start + end) / 2) current = index;
        poseLayer(layers[index], index - 1, layers.length - 1, progress);
      }
      // Zoom into the assembled landscape for the final part of the scroll.
      const push = animate ? easeInterval(progress, MULTIPLANE_POSTER_PROGRESS, 1) : 0;
      camera.style.transform = push > 0 ? `scale(${(1 + 0.08 * push).toFixed(5)})` : "";
      if (activePlane !== current) {
        activePlane = current;
        onPlaneChange(current);
      }
    }

    // Ease the painted scene toward the scroll position so wheel notches glide instead of step.
    let shown = -1;
    let goal = 0;
    let glideFrame = 0;
    let lastTime = 0;
    function glide(now: number) {
      const seconds = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;
      shown += (goal - shown) * (1 - 0.5 ** (seconds / smoothingHalfLife));
      if (Math.abs(goal - shown) < 0.0002) shown = goal;
      paint(shown);
      glideFrame = shown === goal ? 0 : requestAnimationFrame(glide);
    }
    function snap(progress: number) {
      cancelAnimationFrame(glideFrame);
      glideFrame = 0;
      goal = shown = progress;
      paint(progress);
    }
    function follow(progress: number) {
      goal = progress;
      if (shown < 0) return snap(progress);
      if (glideFrame) return;
      lastTime = performance.now();
      glideFrame = requestAnimationFrame(glide);
    }
    function sizePanel() {
      root.style.setProperty("--msh-panel", `${pin.clientHeight}px`);
    }

    sizePanel();
    if (!animate || distance === 0 || layers.length <= 1) {
      delete root.dataset.pinned;
      snap((stillIndex * MULTIPLANE_POSTER_PROGRESS) / Math.max(1, planes.length - 1));
    } else {
      root.dataset.pinned = "true";
      gsap.registerPlugin(ScrollTrigger);
      controller.current = ScrollTrigger.create({
        trigger: root,
        scroller,
        start: () => "top " + (parseFloat(getComputedStyle(pin).top) || 0),
        end: () => "+=" + Math.max(1, root.offsetHeight - pin.offsetHeight),
        onRefresh: (self) => snap(self.progress),
        onUpdate: (self) => follow(self.progress),
      });
      snap(controller.current.progress);
    }

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            sizePanel();
            if (lastPanelHeight === pin.clientHeight) return;
            lastPanelHeight = pin.clientHeight;
            cancelAnimationFrame(refreshFrame);
            refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
          })
        : null;
    observer?.observe(pin);
    if (scroller) observer?.observe(scroller);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(refreshFrame);
      cancelAnimationFrame(glideFrame);
      controller.current?.kill();
      controller.current = null;
      delete root.dataset.pinned;
    };
  }, [distance, animate, stillIndex, planes, onPlaneChange]);

  return (
    <section
      ref={track}
      aria-label={label}
      className="msh-stage"
      style={{ "--msh-length": distance } as CSSProperties}
    >
      <div ref={viewport} className="msh-viewport">
        <div className="msh-art" aria-hidden="true">
          <div ref={artwork} className="msh-camera">
            {planes.map((plane) => (
              <div
                key={plane.src}
                className="msh-plane"
                style={
                  { "--msh-focus": plane.focus, "--msh-phone-focus": plane.phoneFocus } as CSSProperties
                }
              >
                <picture>
                  {plane.mobileSrc && <source media="(max-width: 660px)" srcSet={plane.mobileSrc} />}
                  <img
                    {...{ fetchpriority: plane === planes[0] ? "high" : "low" }}
                    src={plane.src}
                    alt=""
                    draggable={false}
                    decoding="async"
                  />
                </picture>
              </div>
            ))}
          </div>
        </div>
        {children != null && <div className="msh-overlay">{children}</div>}
        {after}
      </div>
    </section>
  );
});

export default function MultiplaneScrollHero({
  planes,
  scrollLength = 2,
  language,
  children,
  after,
}: MultiplaneScrollHeroProps) {
  const prefersStill = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(reducedQuery).matches,
    () => false,
  );
  const [motionEnabled, setMotionEnabled] = useState(false);
  const [current, setCurrent] = useState(0);
  const stage = useRef<StageHandle>(null);
  const motionButton = useRef<HTMLButtonElement>(null);
  const togglePosition = useRef<{ top: number; index: number } | null>(null);
  const still = prefersStill && !motionEnabled;
  const te = language === "te";
  const replay = current === planes.length - 1;

  useEffect(() => {
    if (!prefersStill) setMotionEnabled(false);
  }, [prefersStill]);

  // Switching modes changes the height of the scroll track. Preserve the
  // selected photograph and keep the toggle in reach when the track collapses.
  useIsoLayoutEffect(() => {
    const saved = togglePosition.current;
    const button = motionButton.current;
    if (!button || !saved) return;
    togglePosition.current = null;
    if (still) {
      window.scrollBy({ top: button.getBoundingClientRect().top - saved.top, behavior: "instant" });
    } else {
      stage.current?.scrollToProgress(
        (saved.index * MULTIPLANE_POSTER_PROGRESS) / (planes.length - 1),
        "instant",
      );
    }
    button.focus({ preventScroll: true });
  }, [still, planes.length]);

  function seek(index: number) {
    if (still) setCurrent(index);
    else
      stage.current?.scrollToProgress(
        (index * MULTIPLANE_POSTER_PROGRESS) / (planes.length - 1),
        "smooth",
      );
  }

  return (
    <Stage
      ref={stage}
      planes={planes}
      scrollLength={scrollLength}
      animate={!still}
      stillIndex={still ? current : 0}
      onPlaneChange={setCurrent}
      label="Araku Usthav 2027"
      after={after}
    >
      <div className="hero-shade" />
      {children}
      <div className="msh-actions">
        {prefersStill && (
          <button
            ref={motionButton}
            type="button"
            className="msh-motion-choice"
            onClick={(event) => {
              togglePosition.current = {
                top: event.currentTarget.getBoundingClientRect().top,
                index: current,
              };
              setMotionEnabled(still);
            }}
          >
            {still
              ? te
                ? "చలనం ప్రారంభించండి"
                : "Enable scroll motion"
              : te
                ? "చలనం ఆపండి"
                : "Still view"}
          </button>
        )}
        <div className="msh-steps" role="group" aria-label={te ? "అరకు దృశ్యాలు" : "Araku landscapes"}>
          {planes.map((plane, index) => (
            <button
              type="button"
              key={plane.src}
              aria-label={plane.name}
              aria-pressed={index === current}
              onClick={() => seek(index)}
            />
          ))}
        </div>
        <button
          type="button"
          className="msh-view"
          onClick={() => seek(replay ? 0 : current + 1)}
          aria-label={
            replay ? (te ? "మళ్లీ చూడండి" : "Replay") : te ? "తదుపరి దృశ్యం" : "Next landscape"
          }
        >
          {replay ? <RotateCcw size={17} /> : <ArrowDown size={18} />}
        </button>
      </div>
    </Stage>
  );
}
