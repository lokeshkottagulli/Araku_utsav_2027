import { useState } from "react";
import { Link, NavLink, useSearchParams } from "react-router-dom";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import { mapLink } from "../data/event";
import culture from "../assets/culture.jpg";
import clouds from "../assets/hero/clouds.webp";
import hills from "../assets/hero/hill-sunrise-enhanced.webp";
import ridge from "../assets/hero/ridge-sunrise-wide.webp";

export const sections = [
  ["/explore", "Explore", "ప్రదేశాలు"],
  ["/experiences", "Experiences", "అనుభవాలు"],
  ["/events", "Events", "పండుగలు"],
  ["/homestays", "Homestays", "హోమ్‌స్టేలు"],
  ["/itinerary", "Plan trip", "ప్రయాణ ప్రణాళిక"],
];
const themes = [
  "Nature|ప్రకృతి",
  "Coffee|కాఫీ",
  "Culture|సంస్కృతి",
  "Food|వంటకాలు",
  "Adventure|సాహసం",
  "Sunrise & clouds|సూర్యోదయం",
  "Waterfalls|జలపాతాలు",
  "Spiritual|ఆధ్యాత్మికం",
  "Reservoirs|జలాశయాలు",
  "Family|కుటుంబం",
  "Viewpoints|వీక్షణ స్థలాలు",
  "Mountains|పర్వతాలు",
  "Gardens|ఉద్యానవనాలు",
];
const photos = ["/guide/araku.webp", "/guide/coffee.webp", culture, "/guide/food.webp", clouds, ridge];
const places = [
  [
    "Madagada Sunrise Viewpoint",
    "Araku",
    [5, 10, 0],
    "Look east over the valley at first light.|వేకువన లోయను చూడండి.",
    "madagada-sunrise-viewpoint.jpg", "GJ8-Ndn3UaQ",
  ],
  [
    "Sunkarametta Wooden Bridge",
    "Araku",
    [1, 0, 9],
    "Follow the walkway past pepper vines and shade-grown coffee.|కాఫీ తోటల్లో వంతెనపై నడవండి.",
    "sunkarametta-wooden-bridge.jpg", "MhKObY8zTf4",
  ],
  [
    "Araku Pinery",
    "Dumbriguda",
    [0, 9],
    "Pause for a picnic among the pines.|పైన్ చెట్ల మధ్య విశ్రాంతి తీసుకోండి.",
    "araku-pinery.jpg", "dzmVFowAYKQ",
  ],
  [
    "Chaparai Waterfalls",
    "Dumbriguda",
    [6, 0],
    "A stream spills over shelves of smooth stone.|రాతి మెట్లపై ప్రవహించే వాగు.",
    "chaparai.jpg",
  ],
  [
    "Borra Caves",
    "Ananthagiri",
    [4, 9, 0],
    "Explore limestone chambers on the road to Araku.|సున్నపురాయి గుహలను చూడండి.",
    "borra.webp",
  ],
  [
    "Sri Modakondamma Ammavari Temple",
    "Paderu",
    [7, 2],
    "A town shrine and the focus of the May jathara.|మే నెల జాతరకు ప్రసిద్ధి.",
    "sri-modakondamma-ammavari-temple.jpg", "OwBXb4_P5GY",
  ],
  [
    "Vanjangi",
    "Paderu",
    [5, 4, 11, 10],
    "Watch for a blanket of cloud below the ridge.|కొండ దిగువ మేఘాలను చూడండి.",
    "vanjangi.jpg", "0V9CWN0yYJo",
  ],
  [
    "Dallapalli Hills",
    "Paderu",
    [10, 11, 5],
    "A short walk opens onto a broad mountain panorama.|చిన్న నడకతో కొండల దృశ్యం.",
    "dallapalli-hills.jpg", "Cvn4jI1Rhm4",
  ],
  [
    "Kottapalli Waterfalls",
    "G Madugula",
    [6, 0],
    "A cascade tucked among wooded slopes.|అడవి కొండల మధ్య జలపాతం.",
    "kottapalli-waterfalls.jpg", "PShRtXgP7hw",
  ],
  [
    "Lambasingi Viewpoint",
    "Chintapalli",
    [5, 10, 11],
    "Visit early for cool air and drifting fog.|ఉదయం మంచు అందాలను ఆస్వాదించండి.",
    "lambasingi-viewpoint.jpg", "T3Ye1gB7urM",
  ],
  [
    "Matsyagundam",
    "Hukumpeta",
    [7, 0],
    "A riverside pilgrimage stop known for its fish.|చేపలకు పేరుగాంచిన పుణ్యక్షేత్రం.",
    "matsyagundam.jpg", "9jIrpSX2iIw",
  ],
  [
    "Tribal Museum",
    "Araku",
    [2, 9],
    "See traditional tools, clothing and household objects.|స్థానిక జీవన విధానాన్ని తెలుసుకోండి.",
    "museum.webp",
  ],
  [
    "GiriGramaDarshini",
    "Araku",
    [2, 3, 9],
    "Ask hosts about a village visit and local lunch.|గ్రామ సందర్శన, భోజనం గురించి అడగండి.",
    "girigramadarshini.jpg", "6ZV2RQukpAc",
  ],
  [
    "Tarabu Waterfalls",
    "Pedabayalu",
    [6, 4],
    "Ask about the forest approach before setting out.|అడవి దారి గురించి ముందుగా అడగండి.",
    "tarabu-waterfalls.jpg", "mtarZ-DxbOA",
  ],
  [
    "Kollaputtu Waterfalls",
    "Dumbriguda",
    [6, 0],
    "A quieter detour through the hills.|కొండల్లో ప్రశాంతమైన జలపాతం.",
    "kollaputtu-waterfalls.jpg", "_KWXkHniLKQ",
  ],
  [
    "Seeleru Reservoir",
    "GK Veedhi",
    [8, 0],
    "Look across still water to forested slopes.|జలాశయం అవతల పచ్చని కొండలు.",
    "seeleru-reservoir.jpg", "mq449pBzaPU",
  ],
  [
    "Tajangi",
    "Chintapalli",
    [8, 10, 5],
    "Pair a lakeside stop with Lambasingi.|లంబసింగితో పాటు సరస్సు చూడండి.",
    "tajangi.jpg", "133sU3LKGPg",
  ],
  [
    "Sujanakota",
    "Paderu",
    [0, 11],
    "A country drive through misty hill scenery.|పొగమంచు కొండల మధ్య ప్రయాణం.",
    "sujanakota.jpg", "WiZizBdbyYU",
  ],
  [
    "Padmapuram Gardens",
    "Araku",
    [12, 0, 9],
    "Take a gentle stroll along shaded paths.|చెట్ల నీడలో నడవండి.",
    "garden.webp",
  ],
  [
    "Katika Waterfalls",
    "Ananthagiri",
    [6, 4],
    "Ask about local transfers from Borra.|బొర్రా నుంచి రవాణా గురించి అడగండి.",
    "katika-waterfalls.jpg", "-pLFEjjmMSo",
  ],
  [
    "Galikonda View Point",
    "Ananthagiri",
    [10, 11, 4],
    "A sweeping lookout on the ghat road.|ఘాట్ రోడ్డుపై లోయ దృశ్యం.",
    "galikonda-view-point.jpg", "YA63INlJrAI",
  ],
  [
    "Jolaputtu Reservoir",
    "Munchingiputtu",
    [8, 0],
    "A lakeside outing near the Odisha border.|ఒడిశా సరిహద్దులో జలాశయం.",
    "jolaputtu-reservoir.jpg", "CDJJeudLTLE",
  ],
];
const sessions = [
  [0, 12, "Bamboo & pottery workshop|వెదురు కళలు", "Musiriguda · 30 min", "9392092627"],
  [1, 1, "Plantation walk & tasting|తోటలో కాఫీ రుచి", "Sunkarametta · 2 h", "9014632472"],
  [2, 12, "Village traditions & lunch|గ్రామ జీవనం", "GiriGramaDarshini · ½ day", "8247573434"],
  [2, 11, "Dhimsa & museum walk|ధింసా నృత్యం", "Tribal Museum · Araku", "6302839809"],
  [3, 12, "Millets & bamboo cooking|చిరుధాన్యాలు, బొంగు చికెన్", "Araku Kouni · 2–3 h", "8919918525"],
  [4, 20, "Climbing & rappelling|రాక్ క్లైంబింగ్", "Dandabadu · 30 min", "6304499640"],
  [
    4,
    20,
    "Guided ridge treks|గైడ్‌తో ట్రెక్కింగ్",
    "Galikonda · Jindhagada · Divinimanda",
    "6304499640",
  ],
  [5, 6, "Dawn walks|ఉదయపు నడక", "Vanjangi · Dallapalli", "6304499640"],
];
const events = [
  ["January", "Sankranti", "Harvest traditions|పంట పండుగ", 2],
  ["Jan–Feb", "Araku Chali Utsav", "Dhimsa, millet dishes and crafts|ధింసా, చిరుధాన్యాలు, కళలు", 2],
  ["12–14 Feb 2027", "Araku Usthav", "Trail races and festival|పరుగులు, ఉత్సవం", 4],
  ["May", "Modakondamma Jathara", "Temple celebrations in Paderu|పాడేరు జాతర", 7],
  ["21 June", "International Yoga Day", "Community yoga|సామూహిక యోగా", 0],
  [
    "4 July",
    "Alluri Sitharama Raju Jayanti",
    "Commemorations across the district|జిల్లాలో జయంతి వేడుకలు",
    2,
  ],
  [
    "November",
    "Janjatiya Gaurav Divas",
    "Indigenous heritage programmes|గిరిజన సాంస్కృతిక కార్యక్రమాలు",
    2,
  ],
];
const stays = [
  ["Setti Padma", "Peddavuru", 4, "9490394173"],
  ["Killo Rajeswari", "Tentiliguda", 1, "6304225402"],
  ["Duriya Janaki", "Tentiliguda", 1, "9491768868"],
  ["Armanaini Laxman Rao", "Kondaveedhi", 1, "9381931351"],
  ["Duriya Bhanumathi", "Kondaveedhi Railway Stop", 2, "9441920581"],
  ["LB Jyothi", "ZP Colony", 2, "9398780059"],
  ["Korra Vijaya Rani", "Bosubeda", 5, "8309849865"],
  ["Boribori Laxmi", "Bosubeda", 3, "7569294096"],
  ["Koyala Latha", "Kuridi", 1, "6303020685"],
  ["Koyala Varalaxmi", "Kuridi", 1, "6300984589"],
];
const journeys = [
  ["Coffee & crafts|కాఫీ, కళలు", [[1, 12, 11]]],
  ["Cloud country|మేఘాల దారి", [[9, 16]]],
  ["Waterfall circuit|జలపాతాలు", [[3, 14], [8], [13]]],
  [
    "Beyond Araku|అరకు దాటి",
    [
      [4, 1],
      [5, 8],
      [9, 16],
    ],
  ],
  [
    "Valley weekend|వారాంతం",
    [
      [0, 11, 12],
      [3, 2],
    ],
  ],
];
const translate = (te) => (s) => s.split("|")[te ? 1 : 0] || s.split("|")[0];
const grid = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";
const panel = "rounded-2xl border border-forest/10 bg-white p-6 shadow-sm space-y-3";
const heading = "font-display font-bold text-2xl";
const pill =
  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold bg-forest text-white hover:bg-[#994714]";
function Navigation({ te }) {
  return (
    <nav className="flex flex-wrap gap-2 my-6">
      {sections.map(([path, en, tel]) => (
        <NavLink key={path} to={path} className={pill + " aria-[current=page]:bg-[#994714]"}>
          {te ? tel : en}
        </NavLink>
      ))}
    </nav>
  );
}
export function GuidePreview({ te }) {
  const tr = translate(te);
  return (
    <section className="bg-[#f5f1e7] py-14">
      <div className="container-page">
        <p className="section-kicker text-[#974316]">ARAKU • ALLURI</p>
        <h2 className="font-display text-4xl font-bold mt-3">
          {tr("What would you like to discover?|మీకు ఏది ఇష్టం?")}
        </h2>
        <Navigation te={te} />
        <div className={grid}>
          {photos.map((src, i) => (
            <Link
              key={src}
              to={"/experiences?theme=" + i}
              className="relative isolate overflow-hidden rounded-2xl aspect-[1.75] group"
            >
              <img
                src={src}
                loading="lazy"
                alt=""
                className="absolute size-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-end justify-between p-5 bg-gradient-to-t from-black/80 via-transparent text-white text-xl font-bold">
                {tr(themes[i])}
                <ArrowUpRight />
              </span>
            </Link>
          ))}
        </div>
        <h2 className="font-display text-3xl font-bold mt-12 mb-5">
          {tr("Through the hills on film|లోయ వీడియోలు")}
        </h2>
        <div className="flex snap-x overflow-x-auto gap-4 pb-3">
          {[
            ["XnpyZg7NJW4", "Valley road trip|లోయ ప్రయాణం", photos[0]],
            ["vo4N9OHhE0c", "Around Araku|అరకు పరిసరాలు", hills],
            ["XONyKLsHl1Q", "Chali festival|చలి ఉత్సవం", culture],
            ["9xVVRbhlzP0", "Araku Ultra|అరకు అల్ట్రా", clouds],
          ].map(([id, title, src]) => (
            <a
              key={id}
              className="relative overflow-hidden rounded-xl shrink-0 w-[80%] sm:w-[42%] lg:w-[30%] aspect-video snap-start"
              href={"https://www.youtube.com/watch?v=" + id}
              target="_blank"
              rel="noreferrer"
            >
              <img src={src} alt="" loading="lazy" className="size-full object-cover" />
              <span className="absolute inset-0 flex items-end gap-2 p-5 bg-gradient-to-t from-black/90 to-transparent font-bold text-white">
                <PlayCircle />
                {tr(title)}
              </span>
            </a>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link to="/gallery?view=films" className={pill}>
            <PlayCircle />
            {tr("Valley films|లోయ వీడియోలు")}
          </Link>
          <Link className="text-action" to="/itinerary">
            {tr("Browse five journeys|ఐదు ప్రయాణాలు")} ↗
          </Link>
          <Link className="text-action" to="/contact">
            {tr("Ask the visitor team|సంప్రదించండి")} ↗
          </Link>
        </div>
        <Credits />
      </div>
    </section>
  );
}
function Credits() {
  return (
    <details className="mt-8 text-sm">
      <summary className="cursor-pointer">Photo credits · Wikimedia Commons</summary>
      {[
        ["Borra Cave", "Robert Griner"],
        ["Coffee berries", "Cornellier"],
        ["Araku Bamboo Chicken", "Alphakilo9"],
        ["ARAKU", "Kiran Guha"],
      ].map(([file, author], i) => (
        <p key={file}>
          <a
            className="underline"
            href={"https://commons.wikimedia.org/wiki/File:" + file.replaceAll(" ", "_") + ".jpg"}
          >
            {file}
          </a>{" "}
          · {author} ·{" "}
          {i ? (
            <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
          ) : (
            "Public domain"
          )}{" "}
          · resized WebP
        </p>
      ))}
    </details>
  );
}

function Contact({ phone, tr }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a className="text-action" href={"tel:+91" + phone}>
        {tr("Call|కాల్")} +91 {phone}
      </a>
      <a className="text-action" href={"sms:+91" + phone}>
        {tr("Enquire|సందేశం")}
      </a>
    </div>
  );
}
const locationOf = (i) => places[i][0] + ", " + places[i][1] + ", Andhra Pradesh";
function MapStop({ id }) {
  return (
    <a className="text-action" href={mapLink(locationOf(id))} target="_blank" rel="noreferrer">
      {places[id][0]} ↗
    </a>
  );
}
function Planner({ tr }) {
  const [params, setParams] = useSearchParams();
  const preset = journeys[Number(params.get("route") ?? 3)] || journeys[3];
  const [days, setDays] = useState(preset[1].length);
  const [group, setGroup] = useState(0);
  const [budget, setBudget] = useState(1);
  const [pace, setPace] = useState(1);
  const [start, setStart] = useState("Araku Valley");
  const [plan, setPlan] = useState(null);
  function build(e) {
    e.preventDefault();
    const base = preset[1];
    const alternatives = [
      [0, 18, 11],
      [4, 1, 20],
      [6, 5, 7],
      [9, 16],
      [3, 2, 14],
    ];
    const used = new Set(base.flat());
    const extra = alternatives
      .map((day) => day.filter((id) => !used.has(id)))
      .filter((day) => day.length);
    const order = [...base, ...extra].slice(0, days);
    setPlan(order.map((day) => day.slice(0, pace + 1)));
  }
  return (
    <>
      <h2 className={heading}>{tr("Choose a journey|ప్రయాణాన్ని ఎంచుకోండి")}</h2>
      <p className="my-3">
        {tr(
          "Choose a theme, then adjust the length and pace. Extra days add nearby sightseeing groups. Your group and budget guide the travel tips.|మీ ఆసక్తి, రోజులు, వేగం ఎంచుకోండి. బడ్జెట్ ప్రకారం ప్రయాణ సూచనలు అందుతాయి.",
        )}
      </p>
      <div className="flex flex-wrap gap-2 my-5">
        {journeys.map(([name, route], i) => (
          <button
            key={name}
            aria-pressed={preset === journeys[i]}
            className="rounded-xl bg-white border p-3 text-left aria-pressed:bg-forest aria-pressed:text-white"
            onClick={() => {
              setParams({ route: i });
              setDays(route.length);
              setPlan(null);
            }}
          >
            {tr(name)} · {route.length}d
          </button>
        ))}
      </div>
      <form key={preset[0]} onSubmit={build} onChange={() => setPlan(null)} className={panel}>
        <div className={grid}>
          {[
            ["Days|రోజులు", days, setDays, ["1", "2", "3", "4", "5"], 1],
            [
              "Travellers|ప్రయాణికులు",
              group,
              setGroup,
              ["Solo|ఒంటరిగా", "Couple|జంట", "Family|కుటుంబం", "Friends|స్నేహితులు"],
            ],
            [
              "Budget|బడ్జెట్",
              budget,
              setBudget,
              ["Economy|పొదుపు", "Standard|సాధారణం", "Comfort|సౌకర్యం"],
            ],
            ["Pace|వేగం", pace, setPace, ["One stop|ఒకటి", "Two stops|రెండు", "Up to three|మూడు వరకు"]],
          ].map(([label, value, update, choices, offset = 0]) => (
            <label key={label}>
              {tr(label)}
              <select
                className="field block mt-2"
                value={value}
                onChange={(e) => update(+e.target.value)}
              >
                {choices.map((name, i) => (
                  <option key={name} value={i + offset}>
                    {tr(name)}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <label>
            {tr("Starting point|ప్రారంభం")}
            <input
              className="field block mt-2"
              required
              value={start}
              onChange={(e) => setStart(e.target.value)}
            />
          </label>
        </div>
        <button className={pill}>{tr("Build itinerary|ప్రణాళిక రూపొందించండి")}</button>
      </form>
      {plan && (
        <section className="mt-6 space-y-4" aria-live="polite">
          <p>
            {tr(
              [
                "Ask about shared transport.|షేర్ వాహనాల గురించి అడగండి.",
                "Ask for a double room.|డబుల్ గది అడగండి.",
                "Check family rooms and walking distances.|కుటుంబ గదులు, నడక దూరాలు అడగండి.",
                "Check group rates.|గ్రూప్ ధరలు అడగండి.",
              ][group],
            )}{" "}
            {tr(
              [
                "Compare local buses and homestays.|బస్సులు, హోమ్‌స్టేలు పరిశీలించండి.",
                "Compare resort and homestay rates.|రిసార్ట్, హోమ్‌స్టే ధరలు చూడండి.",
                "Request a private transfer from your hotel.|హోటల్ వాహనం అడగండి.",
              ][budget],
            )}
          </p>
          {plan.map((day, i) => {
            const from = i ? locationOf(plan[i - 1].at(-1)) : start;
            return (
              <article className={panel} key={i}>
                <h3 className={heading}>
                  {tr("Day|రోజు")} {i + 1} · {places[day[0]][1]}
                </h3>
                <div className="flex flex-wrap gap-4">
                  {day.map((id) => (
                    <MapStop key={id} id={id} />
                  ))}
                </div>
                <a
                  className="underline"
                  href={
                    "https://www.google.com/maps/dir/?api=1&" +
                    new URLSearchParams({
                      origin: from,
                      destination: locationOf(day.at(-1)),
                      waypoints: day.slice(0, -1).map(locationOf).join("|"),
                    })
                  }
                >
                  {tr("Directions from|మార్గం")} {from} ↗
                </a>
              </article>
            );
          })}
          <p>
            {tr(
              "Suggested stops only. Check access, travel times and opening hours with local hosts.|ప్రయాణ సమయం, ప్రవేశ వివరాలు స్థానికంగా నిర్ధారించుకోండి.",
            )}
          </p>
          <button className={pill} onClick={() => window.print()}>
            {tr("Print or save PDF|ప్రింట్ చేయండి")}
          </button>
        </section>
      )}
    </>
  );
}
export function Guide({ te, tab }) {
  const tr = translate(te);
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const filter = params.get("theme") ?? "";
  const options = [
    themes,
    themes.slice(0, 6),
    ["Community|సామాజిక", "Culture|సంస్కృతి", "Sport|క్రీడలు", "Spiritual|ఆధ్యాత్మికం"],
    ["Ananthagiri", "Araku"],
  ][tab];
  const rows = [places, sessions, events, stays][tab] || [];
  const visible = rows.filter((row, i) => {
    const tags = [row[2], [row[0]], [[0, 2, 4, 7].indexOf(row[3])], [Number(i >= 3)]][tab];
    return (
      (!filter || tags.includes(+filter)) &&
      [...row, ...tags.map((tag) => options[tag])]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase())
    );
  });
  return (
    <section className="bg-cream min-h-screen py-12">
      <div className="container-page">
        <p className="section-kicker text-[#974316]">ARAKU USTHAV • ALLURI</p>
        <h1 className="mt-3 font-display text-5xl font-bold">{sections[tab][te ? 2 : 1]}</h1>
        <Navigation te={te} />
        {tab === 4 ? (
          <Planner key={params.get("route")} tr={tr} />
        ) : (
          <>
            <div className="flex gap-3 flex-wrap mb-5">
              <input
                type="search"
                className="field flex-1 min-w-48"
                placeholder={tr("Search by name or area|పేరు లేదా ప్రాంతం")}
                aria-label={tr("Search|వెతకండి")}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <select
                className="rounded-xl border p-3"
                aria-label={tr("Filter|వర్గం")}
                value={filter}
                onChange={(e) => setParams(e.target.value ? { theme: e.target.value } : {})}
              >
                <option value="">{tr("All|అన్నీ")}</option>
                {options.map((name, i) => (
                  <option key={name} value={i}>
                    {tr(name)}
                  </option>
                ))}
              </select>
            </div>
            <p className="mb-5 text-sm" aria-live="polite">
              {visible.length} {tr("results|ఫలితాలు")} ·{" "}
              {tr(
                "Confirm dates, rates and availability locally before travelling.|తేదీలు, ధరలు, లభ్యత నిర్ధారించుకోండి.",
              )}
            </p>
            <div className={grid}>
              {visible.map((row) => {
                const [a, b, c, d, e, videoId] = row;
                if (tab === 0)
                  return (
                    <article className={panel} key={a}>
                      <div className="relative aspect-video overflow-hidden rounded-xl">
                        <img
                          src={`/guide/${e}`}
                          alt={a}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                        {videoId && (
                          <a
                            className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/70 px-3 py-1.5 text-xs text-white hover:bg-black"
                            href={`https://youtu.be/${videoId}`}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${tr("Watch video|?????? ??????")} ? ${a}`}
                          >
                            <PlayCircle size={15} /> YouTube
                          </a>
                        )}
                      </div>
                      <p className="section-kicker text-[#974316]">
                        {b} · {tr(themes[c[0]])}
                      </p>
                      <h2 className={heading}>{a}</h2>
                      <p>{tr(d)}</p>
                      <a className="text-action" href={mapLink(locationOf(places.indexOf(row)))}>
                        {tr("View map|మ్యాప్")} ↗
                      </a>
                    </article>
                  );
                if (tab === 1)
                  return (
                    <article key={c} className={panel}>
                      <img
                        className="rounded-xl w-full h-44 object-cover"
                        src={photos[a]}
                        loading="lazy"
                        alt=""
                      />
                      <h2 className={heading}>{tr(c)}</h2>
                      <p>{d}</p>
                      <Contact phone={e} tr={tr} />
                    </article>
                  );
                if (tab === 2)
                  return (
                    <article className={panel} key={b}>
                      <p className="section-kicker text-[#974316]">{a}</p>
                      <h2 className={heading}>{b}</h2>
                      <p>{tr(c)}</p>
                      {d === 4 && (
                        <Link to="/schedule" className="text-action">
                          {tr("Festival schedule|కార్యక్రమాలు")} →
                        </Link>
                      )}
                    </article>
                  );
                return (
                  <article className={panel} key={a}>
                    <p className="section-kicker text-[#974316]">
                      {stays.indexOf(row) < 3 ? "Ananthagiri" : "Araku"} · {c}{" "}
                      {tr(c === 1 ? "room|గది" : "rooms|గదులు")}
                    </p>
                    <h2 className={heading}>{a}</h2>
                    <p>{b}</p>
                    <Contact phone={d} tr={tr} />
                  </article>
                );
              })}
            </div>
            {tab === 1 && (
              <div className="mt-6 space-y-4">
                <h2 className={heading}>{tr("Food guide|వంటకాలు")}</h2>
                <p>
                  {tr(
                    "Try ragi chapati with dal, millet tamarind rice or corn fritters. Ask about bamboo biryani and finish with korra payasam.|రాగి చపాతీ, పప్పు, సామల పులిహోర, మొక్కజొన్న వడలు, బొంగు బిర్యానీ, కొర్ర పాయసం రుచి చూడండి.",
                  )}
                </p>
                <h2 className={heading}>{tr("Treks & local guides|ట్రెక్కింగ్ మార్గాలు")}</h2>
                <p>
                  Jindhagada via Laiganda · 4–5 km / Dandabadu–Divinimanda · 5 km / Galikonda · 3 km /
                  Vanjangi · 3–4 km / Dallapalli · 200–300 m
                </p>
                <Contact tr={tr} phone="6304499640" />
                <Link to="/itinerary" className={pill}>
                  {tr("Choose a journey|ప్రయాణాలు")} →
                </Link>
              </div>
            )}
            {tab === 3 && (
              <div className="mt-5">
                <h2 className={heading}>{tr("Homestay enquiries|సమాచారం")}</h2>
                <Contact tr={tr} phone="8500096808" />
              </div>
            )}
          </>
        )}
        <details className="mt-10 rounded-xl bg-white p-5">
          <summary className="cursor-pointer font-bold">
            {tr("Visitor help desk|సందర్శకుల సహాయం")}
          </summary>
          <div className="grid gap-3 mt-4 sm:grid-cols-2">
            {[
              ["/experiences?theme=4", "Find a trekking guide|ట్రెక్కింగ్ గైడ్"],
              ["/experiences?theme=3", "What can I eat?|స్థానిక వంటకాలు"],
              ["/homestays", "Contact a host|వసతి వివరాలు"],
              ["/schedule", "When is my race?|రేసు సమయం"],
              ["/destinations", "Getting here|ప్రయాణ మార్గం"],
              ["/contact", "Send an enquiry|సంప్రదించండి"],
            ].map(([path, label]) => (
              <Link className="text-action" key={path} to={path}>
                {tr(label)} ↗
              </Link>
            ))}
          </div>
        </details>
        <div className="flex gap-5 flex-wrap mt-10 text-sm underline">
          <Link to="/destinations">{tr("Travel & stay|ప్రయాణం")}</Link>
          <Link to="/contact">{tr("Questions & enquiries|సందేహాలు")}</Link>
          <a
            href={"https://alluri-tourism.vercel.app" + sections[tab][0]}
            target="_blank"
            rel="noreferrer"
          >
            Alluri Tourism ↗
          </a>
        </div>
        <Credits />
      </div>
    </section>
  );
}
