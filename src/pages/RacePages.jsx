import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Trophy, MapPin } from "lucide-react";
import { official, races, results, raceName, money, mapLink } from "../data/event";
import courses from "../data/courses.json";
import PageHero, { External } from "../components/PageHero";

function RacePicker({ race, te, onSelect }) {
  return (
    <div className="choices" role="group" aria-label={te ? "దూరం" : "Race distance"}>
      {races.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(item.id)}
          aria-pressed={item === race}
        >
          {item.distance}
        </button>
      ))}
    </div>
  );
}

function useRace() {
  const [params, setParams] = useSearchParams();
  const race = races.find((item) => item.id === params.get("race")) || races[0];
  return [race, (id) => setParams({ race: id }, { replace: true })];
}

// Each sample pairs distance (km) and altitude (m) with the same point on the GPS track.
function CourseProfile({ samples, te }) {
  const [index, setIndex] = useState(0);
  const total = samples.at(-1)[0];
  const [km, alt] = samples[index];
  const range = (k) => [Math.min(...samples.map((p) => p[k])), Math.max(...samples.map((p) => p[k]))];
  const [low, high] = range(1);
  const [south, north] = range(2);
  const [west, east] = range(3);
  const lonScale = Math.cos((south * Math.PI) / 180);
  const scale = Math.min(460 / ((east - west) * lonScale), 230 / (north - south));
  const track = samples.map((p) => [
    250 + (p[3] - (east + west) / 2) * lonScale * scale,
    135 + ((north + south) / 2 - p[2]) * scale,
  ]);
  const profile = samples.map((p) => [(p[0] / total) * 500, 185 - ((p[1] - low) / (high - low)) * 165]);
  const toPoints = (a) => a.map(([x, y]) => x.toFixed(2) + "," + y.toFixed(2)).join(" ");
  const move = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const position = ((e.clientX - rect.left) / rect.width) * total;
    const i = samples.findIndex((pt) => pt[0] >= position);
    setIndex(i < 0 ? samples.length - 1 : i);
  };
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="course-track">
          <div className="flex justify-between text-sm font-bold">
            <span>{te ? "జీపీఎస్ మార్గం" : "GPS track"}</span>
            <span>{total.toFixed(1)} km · N ↑</span>
          </div>
          <svg viewBox="0 0 500 270" role="img" aria-label="Course outline, north up">
            <polyline
              points={toPoints(track)}
              stroke="#a3c7a5"
              strokeWidth="3"
              strokeLinejoin="round"
              fill="none"
            />
            {[track[0], track.at(-1)].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="9" fill={i ? "white" : "#f1b653"} />
                <text
                  x={x > 250 ? x - 15 : x + 15}
                  y={y + 6}
                  fontSize="17"
                  textAnchor={x > 250 ? "end" : "start"}
                  fill="white"
                >
                  {i ? "Finish" : "Start"}
                </text>
              </g>
            ))}
            <circle
              cx={track[index][0]}
              cy={track[index][1]}
              r="7"
              stroke="white"
              strokeWidth="3"
              fill="#cf651c"
            />
          </svg>
          <div className="flex flex-wrap justify-between gap-4">
            {[samples[0], samples.at(-1)].map((p, i) => (
              <External
                key={i}
                className="inline-flex items-center gap-1 text-sm text-white underline"
                href={mapLink(p[2] + "," + p[3])}
              >
                {i ? (te ? "ముగింపు" : "Finish pin") : te ? "ప్రారంభం" : "Start pin"}
              </External>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-between py-2">
          <div className="flex flex-wrap justify-between gap-2 font-semibold">
            <span>{te ? "ఎత్తు వివరాలు" : "Elevation profile"}</span>
            <output>
              {km.toFixed(1)} km · {Math.round(alt)} m
            </output>
          </div>
          <svg
            viewBox="0 0 500 205"
            onPointerMove={move}
            onPointerDown={move}
            role="img"
            aria-label={"Altitude " + low + " to " + high + " m"}
            className="my-4 w-full cursor-crosshair"
          >
            {[20, 75, 130, 185].map((y) => (
              <line key={y} x2="500" y1={y} y2={y} stroke="#ddd9ca" strokeDasharray="5 5" />
            ))}
            <polygon points={"0,185 " + toPoints(profile) + " 500,185"} fill="#cfdecc" />
            <polyline points={toPoints(profile)} fill="none" stroke="#235640" strokeWidth="2.2" />
            <line
              x1={profile[index][0]}
              x2={profile[index][0]}
              y1="0"
              y2="185"
              stroke="#a46218"
              strokeWidth="2"
            />
            <circle cx={profile[index][0]} cy={profile[index][1]} r="6" fill="#cb631b" />
          </svg>
          <div className="flex justify-between text-xs">
            <span>0 km</span>
            <span>
              {Math.round(low)} – {Math.round(high)} m
            </span>
            <span>{total.toFixed(1)} km</span>
          </div>
          <input
            type="range"
            aria-label={te ? "మార్గంలో స్థానం" : "Position along course"}
            min="0"
            max={samples.length - 1}
            value={index}
            aria-valuetext={km.toFixed(1) + " km, " + Math.round(alt) + " m"}
            onChange={(e) => setIndex(Number(e.target.value))}
            className="w-full accent-forest"
          />
        </div>
      </div>
      <p className="note">
        {te
          ? "దూరాన్ని బట్టి ఎత్తు చూడటానికి స్లైడర్ కదపండి. మార్గం, ప్రారంభ స్థానం కోసం అధికారిక సూచనలు చూడండి."
          : "Move the slider to check the altitude along the track. The organiser’s GPS length differs from the category distance. Use the latest race briefing for navigation and assembly points."}
      </p>
    </div>
  );
}

export function RoutesPage({ t, te }) {
  const [race, select] = useRace();
  return (
    <>
      <section className="container-page page-section">
        <p className="mb-6 text-lg">
          {te
            ? "రేసు దూరం, సమయం, మార్గం చూడండి."
            : "Choose a distance to see race times, fees and available course profiles."}
        </p>
        <RacePicker race={race} onSelect={select} te={te} />
        <article className="panel">
          <div className="split-heading">
            <div>
              <p className="section-kicker">
                {race.type === "trail" ? "Ultra trail" : "Festival road race"}
              </p>
              <h2>{raceName(race, te)}</h2>
              {race.id === "ultra160" && <p>100 miles · 160.9 km</p>}
            </div>
            <Link className="action" to={"/register?race=" + race.id}>
              {t.register}
              <ArrowRight size={16} />
            </Link>
          </div>
          <dl className="facts">
            {[
              [te ? "ప్రారంభం" : "Start · IST", race.day + " Feb · " + race.start],
              [te ? "ముగింపు" : "Cutoff · IST", race.endDay + " Feb · " + race.end],
              [te ? "రుసుము" : "Listed entry fee", money(race.fee)],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {courses[race.id] ? (
            <CourseProfile samples={courses[race.id]} te={te} key={race.id} />
          ) : (
            <div className="notice">
              <MapPin size={23} />
              <div>
                <h3>{te ? "అరకు లోయ" : "Araku Valley"}</h3>
                <p>
                  {race.id === "trail50"
                    ? te
                      ? "అందుబాటులో ఉన్న జీపీఎస్ డేటా 50 కి.మీ.కి సరిపోలలేదు."
                      : "The available GPS file does not match the 50 km distance. Check with the race team for a confirmed course."
                    : te
                      ? "రోడ్డు రేసు వివరాలను నిర్వాహకులతో నిర్ధారించుకోండి."
                      : "This is a festival road race. The organiser’s map currently covers the trail races."}
                </p>
                <p>
                  {te
                    ? "ప్రారంభ, ముగింపు ప్రాంతాలు, ఎత్తు వివరాలు ఇంకా నిర్ధారణ కాలేదు."
                    : "Start and finish locations and an elevation profile are awaiting confirmation."}
                </p>
              </div>
            </div>
          )}
          <div className="links-row">
            <External href={official + "/route"}>
              {te ? "అధికారిక మ్యాప్" : "Official map & GPS source"}
            </External>
            <External href={official + "/the-race"}>
              {te ? "రేసు వివరాలు" : "Race details & eligibility"}
            </External>
            <Link to="/schedule">{t.schedule} →</Link>
          </div>
        </article>
      </section>
    </>
  );
}

export function SchedulePage({ t, te }) {
  const [day, setDay] = useState(12);
  const events = races
    .flatMap((r) => [
      { race: r, day: r.day, time: r.start, start: true },
      { race: r, day: r.endDay, time: r.end, start: false },
    ])
    .filter((e) => e.day === day)
    .sort((a, b) => a.time.localeCompare(b.time));
  return (
    <>
      <section className="container-page page-section max-w-4xl">
        <p className="mb-6 text-lg">{t.scheduleNote}</p>
        <div className="choices">
          {[12, 13, 14].map((d, i) => (
            <button key={d} aria-pressed={day === d} onClick={() => setDay(d)}>
              {te ? "రోజు" : "Day"} {i + 1} · {d} {te ? "ఫిబ్రవరి" : "Feb"}
            </button>
          ))}
        </div>
        <div className="panel">
          <h2>
            {te
              ? ["శుక్రవారం", "శనివారం", "ఆదివారం"][day - 12]
              : ["Friday", "Saturday", "Sunday"][day - 12]}
            , {day} {te ? "ఫిబ్రవరి" : "February"}
          </h2>
          {events.map(({ race, time, start }) => (
            <Link className="agenda" key={race.id + time} to={"/routes?race=" + race.id}>
              <time dateTime={"2027-02-" + day + "T" + time + ":00+05:30"}>{time}</time>
              <div>
                <span>
                  {start ? (te ? "ప్రారంభం" : "Race start") : te ? "ముగింపు" : "Finish cutoff"}
                </span>
                <h3>{raceName(race, te)}</h3>
              </div>
              <ArrowRight size={18} />
            </Link>
          ))}
          <p className="note">
            {te
              ? "కాఫీ రుచి, సాంస్కృతిక కార్యక్రమాలు, సాహస క్రీడల సమయాలు ఇంకా ప్రకటించలేదు."
              : "Times for coffee tasting, cultural performances and adventure activities are still pending."}
          </p>
          <div className="links-row">
            <Link to="/#experiences">{t.experiences} →</Link>
            <External href={official + "/the-race"}>
              {te ? "అధికారిక సమయాలు" : "Check official times"}
            </External>
          </div>
        </div>
      </section>
    </>
  );
}

export function ResultsPage({ te, t }) {
  const [race, select] = useRace();
  const [query, setQuery] = useState("");
  const entries = results.filter((row) => row.raceId === race.id).sort((a, b) => a.rank - b.rank);
  const filtered = entries.filter((row) =>
    (row.bib + " " + row.name).toLowerCase().includes(query.toLowerCase().trim()),
  );
  return (
    <>
      <PageHero
        title={t.results}
        text={
          te
            ? "రేసు వారీగా ఫలితాలు, విజేతలు, సర్టిఫికెట్లు."
            : "Find finish times, rankings and certificates by race."
        }
      />
      <section className="container-page page-section">
        <RacePicker
          te={te}
          race={race}
          onSelect={(id) => {
            select(id);
            setQuery("");
          }}
        />
        <div className="panel">
          <Trophy className="text-[#a46d20]" size={32} />
          <h2>{raceName(race, te)}</h2>
          {!entries.length ? (
            <>
              <p>
                {te
                  ? "ఈ విభాగానికి అధికారిక ఫలితాలు ఇంకా అందుబాటులో లేవు."
                  : "No official results have been published for this distance."}
              </p>
              <p className="note">
                {te
                  ? "విజేతలు, ర్యాంకులు, సర్టిఫికెట్ల కోసం నిర్వాహకుల ప్రకటన చూడండి."
                  : "Rankings, winners and certificate links depend on the organiser’s release. For a missing result or certificate, contact the race team with your bib number."}
              </p>
              <div className="links-row">
                <Link to="/schedule">{t.schedule} →</Link>
                <Link to="/contact">{t.contact} →</Link>
                <External href={official + "/prize"}>{te ? "బహుమతులు" : "Prize categories"}</External>
              </div>
            </>
          ) : (
            <>
              <h3>
                {te ? "విజేత" : "Winner"} · {entries[0].name} · {entries[0].time}
              </h3>
              <input
                className="field my-5"
                type="search"
                placeholder="Search by name or bib"
                aria-label="Search by name or bib"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <div className="overflow-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr>
                      {["Rank", "Bib", "Runner", "Finish", "Certificate"].map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => (
                      <tr key={row.bib}>
                        <td>{row.rank}</td>
                        <td>{row.bib}</td>
                        <td>{row.name}</td>
                        <td>{row.time}</td>
                        <td>
                          {row.certificateUrl ? (
                            <External href={row.certificateUrl}>Download</External>
                          ) : (
                            "Pending"
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {!filtered.length && <p>No matching runners</p>}
            </>
          )}
        </div>
      </section>
    </>
  );
}
