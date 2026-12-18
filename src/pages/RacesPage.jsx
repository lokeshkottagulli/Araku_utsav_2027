import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { RaceCards } from "../components/FestivalCards";
import TrailRunner from "../components/TrailRunner";
import { money, official, races } from "../data/event";
import clouds from "../assets/hero/clouds.webp";
import balloons from "../assets/hero/araku-sunrise.webp";
import dance from "../assets/culture.jpg";
import activities from "../assets/festival-activities.png";

const terrain = [
  ["Forest canopy", "అటవీ బాటలు", "/guide/race-forest.webp"],
  ["Ridges & rocky slopes", "కొండ అంచులు, రాతి వాలులు", clouds],
  ["Streams & waterfalls", "వాగులు, జలపాతాలు", activities],
  ["Tribal villages", "గిరిజన గ్రామాలు", "/guide/araku-hills.webp"],
  ["Coffee & spice estates", "కాఫీ, సుగంధ ద్రవ్యాల తోటలు", "/guide/coffee.webp"],
];

function RaceComparison({ te }) {
  const [surface, setSurface] = useState("all");
  const filtered = races.filter((r) => surface === "all" || r.type === surface);
  const date = (day, time) => `${day} ${te ? "ఫిబ్ర" : "Feb"} · ${time}`;
  return (
    <section className="my-16" aria-labelledby="compare-title">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <h2 id="compare-title" className="font-display text-3xl font-bold">
          {te ? "దూరాలను పోల్చండి" : "Compare the distances"}
        </h2>
        <div className="flex gap-2">
          {[
            ["all", "All", "అన్నీ"],
            ["trail", "Trail", "ట్రైల్"],
            ["road", "Road", "రోడ్డు"],
          ].map(([key, en, tel]) => (
            <button
              key={key}
              type="button"
              aria-pressed={surface === key}
              onClick={() => setSurface(key)}
              className="rounded-full border border-forest/20 px-4 py-2 text-sm font-bold aria-pressed:bg-forest aria-pressed:text-white"
            >
              {te ? tel : en}
            </button>
          ))}
        </div>
      </div>
      <p className="my-4 text-sm">
        {te ? "ఫిబ్రవరి 2027 · భారత కాలమానం" : "February 2027 · All times in IST"}
      </p>
      <div className="divide-y divide-forest/10 rounded-2xl bg-white px-5 shadow-sm">
        {filtered.map((r) => (
          <article
            key={r.id}
            className="grid grid-cols-2 items-center gap-4 py-5 text-sm md:grid-cols-5"
          >
            <h3 className="col-span-2 font-bold md:col-span-1">
              <span className="block text-xl">{r.distance}</span>
              {te ? r.te : r.name}
            </h3>
            <div>
              <span className="block text-forest/70">{te ? "ప్రారంభం" : "Start"}</span>
              {date(r.day, r.start)}
            </div>
            <div>
              <span className="block text-forest/70">{te ? "ముగింపు" : "Cutoff"}</span>
              {date(r.endDay, r.end)}
            </div>
            <div>
              <span className="block text-forest/70">{te ? "రుసుము" : "Entry fee"}</span>
              {money(r.fee)}
            </div>
            <div className="grid justify-items-start gap-2 md:justify-items-end">
              <Link className="text-action" to={`/routes?race=${r.id}#section-content`}>
                {te ? "మార్గం" : "Course"} →
              </Link>
              <Link className="text-action" to={`/register?race=${r.id}`}>
                {te ? "నమోదు" : "Register"} →
              </Link>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm leading-6">
        {te
          ? "ట్రైల్ రేసులకు గత అనుభవం అవసరం. నమోదుకు ముందు అర్హతలు పరిశీలించండి."
          : "The three ultras have prior race experience requirements. Check which finishes qualify before you register."}{" "}
        <a
          className="font-bold underline"
          href={official + "/the-race"}
          target="_blank"
          rel="noreferrer"
        >
          {te ? "అధికారిక నిబంధనలు" : "Official race requirements"} ↗
        </a>
      </p>
    </section>
  );
}

export default function RacesPage({ te }) {
  return (
    <>
      <div className="race-directory">
        <RaceCards te={te} />
      </div>
      <TrailRunner te={te} />
      <div className="container-page pt-5 pb-14 md:pb-20">
        <section>
          <p className="section-kicker text-[#874411]">
            {te ? "అరకు అల్ట్రా · 12–14 ఫిబ్రవరి 2027" : "Araku Ultra · 12–14 February 2027"}
          </p>
          <h2 className="my-4 font-display text-4xl font-bold md:text-5xl">
            {te ? "రేసు మార్గాల విశేషాలు" : "Course highlights"}
          </h2>
          <div className="grid gap-7 leading-7 md:grid-cols-2 md:gap-12">
            <div>
              <h3 className="mb-2 text-xl font-bold">
                {te ? "తూర్పు కనుమల ట్రైల్ రేసులు" : "Five landscapes on the trails"}
              </h3>
              <p>
                {te
                  ? "160, 100, 50 కి.మీ. ట్రైల్ మార్గాల్లో అడవులు, కొండ అంచులు, రాతి వాలులు, జలపాతాలు, గిరిజన గ్రామాలు, కాఫీ తోటలు కనిపిస్తాయి. దూరాన్ని బట్టి మార్గం మారుతుంది."
                  : "On the 160 km, 100 km and 50 km trails, dense forest opens onto exposed ridgelines and rocky slopes. The longer routes pass waterfalls, tribal villages and hillsides planted with coffee and spices. The mix varies by distance."}
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-bold">
                {te ? "లోయలో రోడ్డు రేసులు" : "Sunday on the valley roads"}
              </h3>
              <p>
                {te
                  ? "ఫిబ్రవరి 14న 42.2 కి.మీ. మారథాన్, 21.1 కి.మీ. హాఫ్ మారథాన్, 5 కి.మీ. ఫన్ రన్ లోయలోని రహదారులపై జరుగుతాయి. కాఫీ తోటల మీదుగా హాఫ్ మారథాన్ సాగుతుంది."
                  : "On 14 February, the 42.2 km marathon, 21.1 km half marathon and 5 km fun run follow paved valley roads. Morning mist often settles over the valley floor. The half marathon takes runners through coffee country."}
              </p>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-5">
            {terrain.map(([en, tel, image]) => (
              <figure
                key={en}
                className="relative isolate aspect-[4/5] overflow-hidden rounded-2xl bg-forest"
              >
                <img
                  src={image}
                  loading="lazy"
                  alt=""
                  className="absolute size-full object-cover"
                  style={image === activities ? { height: "300%", bottom: 0 } : undefined}
                />
                <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-black/85 via-transparent p-4 font-bold leading-tight text-white">
                  {te ? tel : en}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-3 text-xs text-forest/75">
            {te
              ? "చిత్రాలు ఉదాహరణలు మాత్రమే."
              : "Illustrative landscapes. These are not course checkpoints."}
          </p>
        </section>
        <RaceComparison te={te} />
        <section className="grid overflow-hidden rounded-3xl bg-forest text-white lg:grid-cols-2">
          <div className="grid grid-cols-2 lg:grid-cols-1">
            {[balloons, dance].map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                loading="lazy"
                className="h-44 w-full object-cover lg:h-56"
              />
            ))}
          </div>
          <div className="self-center p-7 md:p-12">
            <p className="section-kicker text-[#f2c97a]">
              {te ? "శీతాకాల ఉత్సవం · 10–14 ఫిబ్రవరి 2027" : "Winter festival · 10–14 February 2027"}
            </p>
            <h2 className="my-4 font-display text-4xl font-bold">
              {te ? "అరకు చలి ఉత్సవం" : "Araku Chali Utsav"}
            </h2>
            <p className="leading-7">
              {te
                ? "ఫిబ్రవరి 10 నుంచి 14 వరకు చలి ఉత్సవం నిర్వహించేందుకు ప్రణాళికలు ఉన్నాయి. చివరి మూడు రోజుల్లో రేసులు జరుగుతాయి. గత ఉత్సవాల్లో అరకు కాఫీ, ధింసా నృత్యం ప్రధాన ఆకర్షణలు. హాట్ ఎయిర్ బెలూన్ విహారాలు కూడా ప్రకటించారు. 2027 కార్యక్రమాల తేదీలు ఇంకా ఖరారు కాలేదు."
                : "The winter festival is planned for 10–14 February, with races on the final three days. Past editions have celebrated Araku coffee and local tribal traditions through performances such as Dhimsa. Hot air balloon rides were also announced for 2026. Check the 2027 programme before planning around a ride or performance."}
            </p>
            <div className="mt-6 flex flex-wrap gap-5 font-bold text-[#ffdc98]">
              <Link to="/festival-highlights">{te ? "ఉత్సవ విశేషాలు" : "Festival highlights"} →</Link>
              <Link to="/cultural-events">{te ? "సాంస్కృతిక కార్యక్రమాలు" : "Cultural events"} →</Link>
            </div>
          </div>
        </section>
        <nav className="mt-8 flex flex-wrap gap-6">
          {[
            ["/schedule", "Race schedule", "రేసు షెడ్యూల్"],
            ["/destinations", "Travel & stay", "ప్రయాణం & వసతి"],
            ["/itinerary", "Plan your trip", "ప్రయాణ ప్రణాళిక"],
          ].map(([url, en, tel]) => (
            <Link key={url} className="text-action" to={url}>
              {te ? tel : en}
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </nav>
        <details className="mt-8 text-sm leading-7">
          <summary className="cursor-pointer font-bold">
            {te ? "సమాచార వనరులు" : "Sources & photo credits"}
          </summary>
          <div className="grid justify-items-start underline">
            <a href={official}>Araku Ultra</a>
            <a href={official + "/the-race"}>Race listings and eligibility</a>
            <a href="https://www.capitaltrails.in/trail-races-in-india/araku-ultra">
              CapitalTrails · Terrain
            </a>
            <a href="https://www.deccanchronicle.com/southern-states/andhra-pradesh/160-km-trail-run-for-araku-utsav-2013294">
              Deccan Chronicle · Festival dates
            </a>
            <a href="https://www.facebook.com/SportsAuthorityAP/posts/araku-its-time-to-go-big-one-destination-epic-distances-an-unforgettable-celebra/1459869539588406/">
              Sports Authority of Andhra Pradesh
            </a>
            <a href="https://www.newindianexpress.com/states/andhra-pradesh/2026/Jan/29/cm-chandrababu-to-inaugurate-aruku-chali-festival-in-andhras-asr-district-on-thursday">
              The New Indian Express · 2026 activities
            </a>
          </div>
          <p>
            Araku Ultra · Ganta Srinivas ·{" "}
            <a className="underline" href="https://commons.wikimedia.org/wiki/File:ARAKU.jpg">
              ARAKU by Kiran Guha
            </a>{" "}
            ·{" "}
            <a className="underline" href="https://commons.wikimedia.org/wiki/File:Coffee_berries.jpg">
              Coffee berries by Cornellier
            </a>{" "}
            · resized WebP copies under{" "}
            <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">
              CC BY-SA 4.0
            </a>
          </p>
        </details>
      </div>
    </>
  );
}
