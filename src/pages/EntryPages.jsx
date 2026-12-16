import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Mail, MapPin, Plus } from "lucide-react";
import PageHero, { External } from "../components/PageHero";
import { races, raceName, official, money, email } from "../data/event";

function ParticipantDraft({ raceId, te, t }) {
  const key = "araku-2027-draft-" + raceId;
  const [revision, setRevision] = useState(0);
  const [draft, setDraft] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  });
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(false);
  function saveDraft(event) {
    event.preventDefault();
    const details = Object.fromEntries(new FormData(event.currentTarget));
    try {
      localStorage.setItem(key, JSON.stringify(details));
      setDraft(details);
      setError(false);
      setSaved(true);
    } catch {
      setError(true);
    }
  }
  function clearDraft() {
    try {
      localStorage.removeItem(key);
      setDraft(null);
      setRevision((value) => value + 1);
      setSaved(false);
      setError(false);
    } catch {
      setError(true);
    }
  }
  return (
    <details className="faq mt-6">
      <summary>
        {te ? "వివరాల ముసాయిదా (ఐచ్ఛికం)" : "Optional participant draft"}
        <Plus size={18} />
      </summary>
      <p>
        {te
          ? "ఈ పరికరంలో మాత్రమే సేవ్ అవుతుంది. ఇది రేసు నమోదు కాదు."
          : "A draft stays in this browser for this distance. Saving a draft does not reserve a place."}
      </p>
      <form key={revision} onSubmit={saveDraft} onChange={() => setSaved(false)}>
        <label className="form-label">
          {t.name}
          <input
            className="field"
            required
            name="name"
            defaultValue={draft?.name || ""}
            autoComplete="name"
            pattern=".*\S.*"
          />
        </label>
        <label className="form-label">
          {t.email}
          <input
            type="email"
            className="field"
            required
            name="email"
            defaultValue={draft?.email || ""}
            autoComplete="email"
          />
        </label>
        <label className="form-label">
          {t.phone}
          <input
            className="field"
            type="tel"
            required
            name="phone"
            defaultValue={draft?.phone || ""}
            autoComplete="tel"
            pattern="[+]?[0-9][0-9 ]{6,16}[0-9]"
          />
        </label>
        <label className="form-label">
          {t.message}
          <textarea className="field" name="message" defaultValue={draft?.message || ""} rows="2" />
        </label>
        <button className="action mt-5">{te ? "ముసాయిదా సేవ్ చేయండి" : "Save draft on device"}</button>
        {draft && (
          <button type="button" className="mt-5 ml-3 underline" onClick={clearDraft}>
            {te ? "ముసాయిదా తొలగించండి" : "Clear saved draft"}
          </button>
        )}
        {saved && (
          <p role="status" className="flex gap-2">
            <CheckCircle2 size={18} />
            {te
              ? "ముసాయిదా సేవ్ అయింది. నమోదు ఇంకా పూర్తి కాలేదు."
              : "Draft saved. Complete your entry on the official portal."}
          </p>
        )}
        {error && (
          <p role="alert">
            This browser could not update the draft. You can still register on the official portal.
          </p>
        )}
      </form>
    </details>
  );
}

export function RegisterPage({ t, te }) {
  const [params, setParams] = useSearchParams();
  const selected = races.find((r) => r.id === params.get("race"));
  return (
    <>
      <PageHero
        title={te ? "రన్నర్ నమోదు" : "Runner registration"}
        text={
          te
            ? "మీ దూరాన్ని ఎంచుకోండి. అధికారిక నమోదు, చెల్లింపు అరకు అల్ట్రా వెబ్‌సైట్‌లో పూర్తి చేయండి."
            : "Choose a race here. Araku Ultra handles participant details, payment and confirmation on its official portal."
        }
      />
      <section className="container-page page-section two-col">
        <article className="panel">
          <p className="section-kicker">Araku Ultra · 2027</p>
          <h2>{t.racesTitle}</h2>
          <label className="form-label">
            {t.category}
            <select
              className="field"
              value={selected?.id || ""}
              onChange={(e) => {
                setParams({ race: e.target.value }, { replace: true });
              }}
              name="race"
            >
              <option value="" disabled>
                {t.choose}
              </option>
              {races.map((r) => (
                <option key={r.id} value={r.id}>
                  {raceName(r, te)}
                </option>
              ))}
            </select>
          </label>
          {selected && (
            <>
              <dl className="facts">
                <div>
                  <dt>{te ? "తేదీ" : "Date"}</dt>
                  <dd>{selected.day} Feb</dd>
                </div>
                <div>
                  <dt>{te ? "ప్రారంభం" : "Start"}</dt>
                  <dd>{selected.start} IST</dd>
                </div>
                <div>
                  <dt>{te ? "రుసుము" : "Listed fee"}</dt>
                  <dd>{money(selected.fee)}</dd>
                </div>
              </dl>
              <Link className="text-action" to={"/routes?race=" + selected.id}>
                {t.routes}
                <ArrowRight size={16} />
              </Link>
            </>
          )}
          <p className="note">
            {te
              ? "అధికారిక పోర్టల్‌లో దూరాన్ని మళ్లీ ఎంచుకోండి. ఇక్కడి వివరాలు అక్కడికి పంపబడవు."
              : "Select your category again on the official portal. Nothing entered here is sent to the organiser."}
          </p>
          <External className="action mt-5" href={official + "/registration"}>
            {te ? "అధికారిక నమోదు" : "Register with Araku Ultra"}
          </External>
          {selected && <ParticipantDraft key={selected.id} raceId={selected.id} te={te} t={t} />}
        </article>
        <div className="info-stack">
          <h2>{te ? "నమోదు విధానం" : "How to complete your entry"}</h2>
          {(te
            ? [
                "నమోదు నిబంధనలను చదివి మీ ఇమెయిల్‌ను ధృవీకరించండి.",
                "గుర్తింపు పత్రంలో ఉన్న పేరు, ఫోన్ నంబర్, చిరునామా నమోదు చేయండి.",
                "దూరం ఎంచుకుని అర్హత పత్రాలను సమర్పించండి.",
                "రుసుము తనిఖీ చేసి చెల్లించండి. నమోదు వివరాలను భద్రపరచుకోండి.",
              ]
            : [
                "Read the eligibility criteria and verify your email address.",
                "Enter your name as it appears on your ID, your phone number and billing address.",
                "Select your distance and supply any required qualification records.",
                "Review the fee, complete payment and keep the confirmation or application reference.",
              ]
          ).map((v, i) => (
            <div className="step" key={i}>
              <strong>0{i + 1}</strong>
              <span>{v}</span>
            </div>
          ))}
          <div className="links-row">
            <External href={official + "/application-status"}>
              {te ? "నమోదు స్థితి" : "Check application status"}
            </External>
            <Link to="/contact">{t.contact} →</Link>
          </div>
        </div>
      </section>
    </>
  );
}

const faq = [
  [
    "When and where is the festival?",
    "The festival runs from 12 to 14 February 2027 in Araku Valley, Andhra Pradesh. Race times are in IST.",
    "ఉత్సవం ఎప్పుడు, ఎక్కడ?",
    "2027 ఫిబ్రవరి 12 నుంచి 14 వరకు ఆంధ్రప్రదేశ్‌లోని అరకు లోయలో జరుగుతుంది.",
  ],
  [
    "How do I confirm my registration?",
    "Use the application status link on the registration page. Keep your payment receipt and contact the race team if you cannot find your entry.",
    "నమోదు స్థితి ఎలా చూడాలి?",
    "నమోదు పేజీలోని స్థితి లింక్ చూడండి. రసీదు భద్రపరచుకోండి.",
  ],
  [
    "Do I need prior trail experience?",
    "The three ultras have distance-specific qualifying requirements. Review the official criteria and prepare proof of a qualifying finish before applying.",
    "గత ట్రైల్ అనుభవం అవసరమా?",
    "అల్ట్రా రేసులకు దూరాన్ని బట్టి అర్హతలు ఉంటాయి. దరఖాస్తుకు ముందు అధికారిక నిబంధనలు చూడండి.",
  ],
  [
    "Where can I find my start location?",
    "See Race routes for published GPS tracks. Confirm the reporting point and time in your final race briefing.",
    "రేసు ఎక్కడ ప్రారంభమవుతుంది?",
    "రేసు మార్గాలు చూడండి. సమావేశ స్థలం, సమయాన్ని చివరి అధికారిక సూచనల్లో నిర్ధారించుకోండి.",
  ],
  [
    "Can I visit without racing?",
    "Explore the valley, coffee plantations and local culture. Ask the organiser which festival activities require a separate booking.",
    "పరుగులో పాల్గొనకుండా సందర్శించవచ్చా?",
    "లోయ, కాఫీ తోటలు చూడవచ్చు. ప్రత్యేక బుకింగ్ అవసరమయ్యే కార్యక్రమాల గురించి నిర్వాహకులను అడగండి.",
  ],
  [
    "Where are results and certificates?",
    "Choose your race on Results & winners. Official rankings and any available certificate links will appear there once published.",
    "ఫలితాలు, సర్టిఫికెట్లు ఎక్కడ ఉంటాయి?",
    "ఫలితాలు & విజేతలు పేజీలో మీ దూరం ఎంచుకోండి. విడుదలైన తర్వాత వివరాలు లభిస్తాయి.",
  ],
];

export function ContactPage({ t, te }) {
  const [draft, setDraft] = useState("");
  function prepare(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const body = data.message + "\n\n" + data.name + "\n" + data.email;
    setDraft(
      "mailto:" +
        email +
        "?subject=" +
        encodeURIComponent("Araku Ultra 2027 · " + data.topic) +
        "&body=" +
        encodeURIComponent(body),
    );
  }
  return (
    <>
      <PageHero title={t.contact} text={t.contactText} />
      <section className="container-page page-section two-col">
        <div className="info-stack">
          <p className="section-kicker">{te ? "నమోదు సహాయం" : "Registration support"}</p>
          <h2>{te ? "రేసు బృందాన్ని సంప్రదించండి" : "Contact the race team"}</h2>
          <a className="text-action" href={"mailto:" + email}>
            <Mail size={18} />
            {email}
          </a>
          <p className="flex items-start gap-2">
            <MapPin size={18} className="mt-1 shrink-0" />
            IGMC Stadium, Bandar Road, Labbipet, Vijayawada 520010, Andhra Pradesh
          </p>
          <div className="links-row">
            <External href={official + "/contact"}>
              {te ? "అధికారిక హెల్ప్‌లైన్" : "Official helpline"}
            </External>
            <External href="https://x.com/sportsinap">SAAP on X</External>
            <External href={official + "/application-status"}>
              {te ? "నమోదు స్థితి" : "Entry status"}
            </External>
          </div>
          <h2 className="mt-10">{te ? "తరచూ అడిగే ప్రశ్నలు" : "Frequently asked questions"}</h2>
          {faq.map((q) => (
            <details className="faq" key={q[0]}>
              <summary>
                {q[te ? 2 : 0]}
                <Plus size={18} />
              </summary>
              <p>{q[te ? 3 : 1]}</p>
            </details>
          ))}
        </div>
        <form className="panel" onSubmit={prepare} onChange={() => setDraft("")}>
          <h2>{te ? "విచారణ రాయండి" : "Write an enquiry"}</h2>
          <label className="form-label">
            {t.name}
            <input required className="field" name="name" autoComplete="name" />
          </label>
          <label className="form-label">
            {t.email}
            <input required type="email" className="field" name="email" autoComplete="email" />
          </label>
          <label className="form-label">
            {te ? "విషయం" : "Topic"}
            <select className="field" name="topic">
              {[te ? "నమోదు" : "Registration", t.routes, t.partners, t.results, t.experiences].map(
                (item) => (
                  <option key={item}>{item}</option>
                ),
              )}
            </select>
          </label>
          <label className="form-label">
            {t.message}
            <textarea required className="field" rows="4" maxLength="900" name="message" />
          </label>
          <p className="note">
            {te
              ? "మీ ఇమెయిల్ యాప్‌లో సమీక్షించి పంపండి."
              : "Review and send the message from your email app. This site does not send or store it."}
          </p>
          {draft ? (
            <a className="action mt-5" href={draft}>
              <Mail size={16} />
              {te ? "ఇమెయిల్ యాప్ తెరవండి" : "Open email app"}
            </a>
          ) : (
            <button className="action mt-5">
              {te ? "ఇమెయిల్ సిద్ధం చేయండి" : "Prepare email"}
              <ArrowRight size={16} />
            </button>
          )}
        </form>
      </section>
    </>
  );
}
