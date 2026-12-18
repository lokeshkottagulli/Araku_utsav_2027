import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import "./JourneyPath.css";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

function measure(main, sections) {
  const [hero] = sections;
  const viewport = hero.querySelector(".msh-viewport");
  const root = main.getBoundingClientRect();
  const panel = viewport.getBoundingClientRect();
  const width = main.clientWidth;
  const small = width <= 1260;
  const inset = small ? 17 : Math.min(78, (width - 1180) / 4);
  const colors = ["#ffda84", "#c45121", "#147463", "#bd511c", "#147463", "#ba501d", "#163e30"];
  const points = sections.map((section, i) => {
    const rect = section.getBoundingClientRect();
    // The two shelves leave the sticky hero at its final scroll position.
    const top = hero.contains(section) && section !== hero
      ? hero.offsetHeight - panel.height + rect.top - panel.top
      : rect.top - root.top;
    return {
      top,
      x: i % 2 ? inset : width - inset,
      crossing: i === 0 ? 20 : section.id === "races" ? top - 16
        : section.id === "experiences" ? top + 12 : top + 20,
      color: colors[i % colors.length],
    };
  });
  const height = main.offsetHeight;
  const start = points[0].crossing;
  const end = height - 38;
  const ruler = document.createElementNS("http://www.w3.org/2000/svg", "path");
  let d = `M${inset} ${start}`;
  const marks = [{ scroll: start, length: 0 }];
  function mark(scroll) {
    ruler.setAttribute("d", d);
    marks.push({ scroll, length: ruler.getTotalLength() });
  }

  // Reserve scroll distance for each horizontal pass, even though its Y is constant.
  points.forEach((point, i) => {
    const { x, crossing: y } = point;
    const direction = i % 2 ? -1 : 1;
    const r = small ? 20 : 42;
    const previous = points[i - 1];
    const next = points[i + 1];
    // Finish the opening pass before the sticky navigation covers it.
    const span = i === 0 ? 65 : Math.min(small ? 115 : 185,
      (y - (previous?.crossing ?? -Infinity)) * .36,
      ((next?.crossing ?? end) - y) * .36);
    if (previous) {
      d += ` V${y - r}`;
      mark(y - span);
      d += ` Q${previous.x} ${y} ${previous.x + direction * r} ${y}`;
    }
    point.y = y + r + 10;
    d += ` H${x - direction * r} Q${x} ${y} ${x} ${y + r} V${point.y}`;
    mark(y + span);
    point.length = marks.at(-1).length;
  });
  d += ` V${end}`;
  mark(end);
  return { d, points, small, height, width, marks, start, end };
}

export default function JourneyPath() {
  const svg = useRef(null);
  const [route, setRoute] = useState(null);
  useLayoutEffect(() => {
    const main = svg.current.parentElement;
    const sections = [...main.querySelectorAll(":scope > section, #races, #experiences")];
    let frame;
    function refresh() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setRoute(measure(main, sections)));
    }
    const observer = new ResizeObserver(refresh);
    [main, ...sections].forEach(section => observer.observe(section));
    ScrollTrigger.addEventListener("refreshInit", refresh);
    refresh();
    return () => {
      observer.disconnect();
      ScrollTrigger.removeEventListener("refreshInit", refresh);
      cancelAnimationFrame(frame);
    };
  }, []);

  useLayoutEffect(() => {
    if (!route) return;
    const { d, points, small } = route;
    const root = svg.current;
    const line = root.querySelector(".journey-progress");
    const arrow = root.querySelector(".journey-arrow");
    const stops = root.querySelectorAll(".journey-stop");
    const raw = MotionPathPlugin.getRawPath(d);
    MotionPathPlugin.cacheRawPathMeasurements(raw, 64);
    const { marks, start, end } = route;
    const total = marks.at(-1).length;
    function render(y) {
      const i = marks.findIndex((mark, index) => index > 0 && y <= mark.scroll);
      const from = marks[i - 1] ?? marks.at(-2);
      const to = marks[i] ?? marks.at(-1);
      const t = gsap.utils.clamp(0, 1, (y - from.scroll) / (to.scroll - from.scroll));
      const length = from.length + (to.length - from.length) * t;
      const progress = length / total;
      const { x, y: top, angle } = MotionPathPlugin.getPositionOnPath(raw, progress, true);
      line.style.strokeDashoffset = 1 - progress;
      arrow.setAttribute("transform", `translate(${x} ${top}) rotate(${angle}) scale(${small ? .55 : 1})`);
      stops.forEach((stop, i) => stop.classList.toggle("reached", length >= points[i].length - 1));
    }
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const cursor = { scroll: 0 };
      const origin = root.getBoundingClientRect().top + window.scrollY;
      const distance = () => origin + end - window.innerHeight * .46;
      const update = () => {
        const lead = Math.max(0, window.innerHeight * .46 - origin - start);
        const enter = Math.min(1, cursor.scroll / window.innerHeight);
        render(Math.min(end, start + cursor.scroll + lead * enter * (2 - enter)));
      };
      const tween = gsap.to(cursor, {
        scroll: distance, ease: "none", onUpdate: update,
        scrollTrigger: {
          trigger: root.parentElement,
          start: 0,
          end: () => Math.min(ScrollTrigger.maxScroll(window), distance()),
          invalidateOnRefresh: true,
          scrub: .18,
        },
      });
      tween.progress(tween.scrollTrigger.progress);
      update();
    });
    media.add("(prefers-reduced-motion: reduce)", () => render(end));
    return () => media.revert();
  }, [route]);

  return (
    <svg className="home-journey" ref={svg} width={route?.width ?? 0} height={route?.height ?? 0} aria-hidden="true">
      {route && <>
        <defs>
          <linearGradient id="journey-ink" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2={route.height}>
            {route.points.map(({ top, color }, i, points) => (
              <Fragment key={i}>
                <stop offset={Math.max(0, top - 32) / route.height} stopColor={points[i - 1]?.color ?? color} />
                <stop offset={(top + 32) / route.height} stopColor={color} />
              </Fragment>
            ))}
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#journey-ink)" strokeLinecap="round" strokeWidth={route.small ? 2 : 3}>
          <path d={route.d} opacity=".38" strokeDasharray="2 8" />
          <path className="journey-progress" d={route.d} pathLength="1" strokeDasharray="1" />
        </g>
        {route.points.map(({ x, y, color }, i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${route.small ? .65 : 1})`} className="journey-stop" color={color}>
            <circle r="8" fill="#fffaf0" stroke="currentColor" strokeWidth="2.5" />
            <circle className="journey-dot" r="4.5" fill="currentColor" />
            <circle className="journey-ring" r="9" fill="none" stroke="currentColor" />
          </g>
        ))}
        <g className="journey-arrow">
          <circle r="17" fill="#db2927" stroke="white" strokeWidth="2.5" />
          <path d="M10 0 -7 -8 -4 0 -7 8Z" fill="white" stroke="white" strokeLinejoin="round" />
        </g>
      </>}
    </svg>
  );
}
