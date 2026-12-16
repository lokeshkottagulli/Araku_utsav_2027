import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  X,
  PlayCircle,
  TrainFront,
  Hotel,
  Mountain,
  Coffee,
  Waves,
  Trees,
  Flag,
  Building2,
  Medal,
  Handshake,
} from "lucide-react";
import { destinations } from "../data/content";
import { official, tourism, mapLink, racePhoto } from "../data/event";
import PageHero, { External } from "../components/PageHero";
import clouds from "../assets/hero/clouds.webp";
import fields from "../assets/hero/valley-enhanced.webp";
import sunrise from "../assets/hero/hill-sunrise-enhanced.webp";
import culture from "../assets/culture.jpg";

export function DestinationsPage({ t, te }) {
  const icons = [Trees, Mountain, Coffee, Waves];
  return (
    <>
      <section className="container-page page-section">
        <p className="mb-6 text-lg">
          {te
            ? "రేసుల మధ్య అరకు లోయ అందాలను ఆస్వాదించండి."
            : "Make time for a coffee walk, a cave visit or a day in the valley."}
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((place, i) => {
            const Icon = icons[i];
            return (
              <article className="panel place-panel" key={place.name} id={"place-" + i}>
                <div className="relative -mx-[26px] -mt-[26px] aspect-video self-stretch">
                  <img src={place.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <span className="absolute -bottom-4 left-5 rounded-full bg-[#fffefa] p-2.5 shadow-sm">
                    <Icon size={22} className="text-[#9d6824]" aria-hidden="true" />
                  </span>
                </div>
                <h3>{te ? place.telugu : place.name}</h3>
                <p>{te ? place.te : place.description}</p>
                <External href={mapLink((place.query || place.name) + ", Araku Valley, Andhra Pradesh")}>
                  {te ? "మ్యాప్ చూడండి" : "Open map"}
                </External>
              </article>
            );
          })}
        </div>
        <div className="links-row">
          <External href={tourism}>{te ? "జిల్లా పర్యాటక సమాచారం" : "District visitor guide"}</External>
          <Link className="text-action" to="/explore">
            {te ? "అన్ని ప్రదేశాలు" : "Explore all destinations"}
          </Link>
          <Link className="text-action" to="/homestays">
            {te ? "హోమ్‌స్టేలు" : "Find a homestay"}
          </Link>
          <Link className="text-action" to="/itinerary">
            {te ? "ప్రయాణ ప్రణాళిక" : "Plan a trip"}
          </Link>
        </div>
        <div className="two-col mt-12">
          <div className="info-stack">
            <TrainFront />
            <h2>{te ? "ప్రయాణం" : "Getting to Araku"}</h2>
            <p>
              {te
                ? "విశాఖపట్నం నుంచి రైలు లేదా అనంతగిరి మీదుగా రోడ్డు మార్గంలో అరకు చేరుకోండి. విమానాశ్రయం విశాఖపట్నంలో ఉంది."
                : "Visakhapatnam is about 115 km from Araku. From the city, take the train to Araku or drive through the Ananthagiri hills. If you fly into Visakhapatnam (VTZ), allow time for the onward trip."}
            </p>
            <div className="links-row">
              <External href="https://www.irctc.co.in/">IRCTC</External>
              <External href="https://www.google.com/maps/dir/Visakhapatnam/Araku+Valley/">
                {te ? "రోడ్డు మార్గం" : "Driving directions"}
              </External>
            </div>
          </div>
          <div className="info-stack">
            <Hotel />
            <h2>{te ? "వసతి" : "Hotels & stays"}</h2>
            <p>
              {te
                ? "హరిత హిల్ రిసార్ట్, హరిత వ్యాలీ రిసార్ట్‌లలో గదుల లభ్యతను అడగండి. తెల్లవారుజామున రేసుకు ముందు రోజు చేరుకునేలా చూసుకోండి."
                : "Check availability at Haritha Hill Resort or Haritha Valley Resort. For an early race start, plan to arrive the day before and ask your host about transport to the assembly point."}
            </p>
            <div className="links-row">
              <External href="https://tourism.ap.gov.in/home">AP Tourism</External>
              <External href={official + "/travel-safety"}>
                {te ? "ప్రయాణ సమాచారం" : "Race travel guide"}
              </External>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const pictures = [
  [racePhoto("35c38df9-b872-4c53-b0b7-2c3d79ed7ece"), "On the rocky ridge", "కొండ దారిలో"],
  [racePhoto("de6844b7-bbb8-425e-ab07-fddf26bc5f9e"), "Under the canopy", "చెట్ల నీడలో"],
  [racePhoto("266a444b-6510-4152-b57e-43eb15bcb63e"), "Group warm-up", "సామూహిక వ్యాయామం"],
  [clouds, "Above the clouds", "మేఘాల పైన"],
  [fields, "Fields at dawn", "ఉదయాన పొలాలు"],
  [sunrise, "Golden hour", "సూర్యోదయం"],
  [culture, "Dance in the hills", "గిరిజన నృత్యం"],
];

export function GalleryPage({ t, te }) {
  const [tab, setTab] = useState(() =>
    new URLSearchParams(window.location.search).get("view") === "films" ? 3 : 0,
  );
  const [index, setIndex] = useState(0);
  const dialog = useRef(null);
  const photos = tab === 1 ? pictures.slice(0, 3) : tab === 2 ? pictures.slice(3) : pictures;
  const labels = te
    ? ["అన్ని చిత్రాలు", "ఈవెంట్ చిత్రాలు", "ప్రకృతి & సంస్కృతి", "వీడియోలు", "గత ఉత్సవం"]
    : ["All photos", "Event photos", "Nature & culture", "Videos", "Past highlights"];
  const shift = (step) => setIndex((i) => (i + step + photos.length) % photos.length);
  const videos = [
    ["XnpyZg7NJW4", "Araku Valley road trip", "YouTube"],
    ["vo4N9OHhE0c", "Exploring Araku Valley", "YouTube"],
    ["9xVVRbhlzP0", "Araku Ultra 2027", "Araku Ultra"],
    ["XONyKLsHl1Q", "Chali festival · 2025", "Konda Dora Raju"],
  ];
  return (
    <>
      <PageHero title={t.galleryTitle} image={sunrise} />
      <section className="container-page page-section">
        <div className="choices">
          {labels.map((label, i) => (
            <button
              key={i}
              aria-pressed={i === tab}
              onClick={() => {
                setTab(i);
                setIndex(0);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        {tab < 3 && (
          <>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {photos.map(([url, en, tel], i) => (
                <button
                  className="gallery-shot"
                  key={url}
                  onClick={() => {
                    setIndex(i);
                    dialog.current.showModal();
                  }}
                >
                  <img src={url} loading="lazy" alt="" />
                  <span>{te ? tel : en}</span>
                </button>
              ))}
            </div>
            <dialog
              ref={dialog}
              className="photo-dialog"
              aria-label={labels[tab]}
              onClick={(e) => {
                if (e.target === dialog.current) dialog.current.close();
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") shift(1);
                if (e.key === "ArrowLeft") shift(-1);
              }}
            >
              <button
                aria-label="Close"
                className="absolute right-3 top-3"
                onClick={() => dialog.current.close()}
              >
                <X />
              </button>
              <img alt={photos[index][te ? 2 : 1]} src={photos[index][0]} loading="lazy" />
              <div className="flex items-center justify-between gap-4">
                <button aria-label="Previous photo" onClick={() => shift(-1)}>
                  <ChevronLeft />
                </button>
                <span aria-live="polite">
                  {photos[index][te ? 2 : 1]} · {index + 1}/{photos.length}
                </span>
                <button aria-label="Next photo" onClick={() => shift(1)}>
                  <ChevronRight />
                </button>
              </div>
            </dialog>
            {tab !== 2 && (
              <p className="note">
                {te
                  ? "రేసు చిత్రాలు అరకు అల్ట్రా గ్యాలరీ నుంచి."
                  : "Trail photos from the Araku Ultra gallery show the course before race weekend."}
              </p>
            )}
          </>
        )}
        {tab === 3 && (
          <div className="grid gap-5 sm:grid-cols-2">
            {videos.map(([id, title, author]) => (
              <a
                key={id}
                className="gallery-shot"
                href={"https://www.youtube.com/watch?v=" + id}
                target="_blank"
                rel="noreferrer"
              >
                <img src={"https://img.youtube.com/vi/" + id + "/hqdefault.jpg"} alt="" />
                <span>
                  <PlayCircle />
                  {title} · {author}
                </span>
              </a>
            ))}
          </div>
        )}
        {tab === 4 && (
          <div className="two-col">
            <img className="w-full rounded-xl" src={culture} alt="Dancers in the hills" />
            <article className="info-stack">
              <p className="section-kicker">31 Jan – 2 Feb 2025</p>
              <h2>Araku Chali Utsav</h2>
              <p>
                {te
                  ? "గత ఉత్సవంలో ఐదు కిలోమీటర్ల పరుగు, ధింసా ప్రదర్శనలు, కాఫీ తోటల నుంచి ట్రెక్ జరిగాయి."
                  : "A 5 km run opened the 2025 winter festival. Visitors watched Dhimsa performances, tried local food and joined a trek from the Sunkarametta coffee estate."}
              </p>
              <div className="links-row">
                <External href="https://www.gdcaraku.ac.in/userfiles/Araku%20Chali%20Utsav%202025.pdf">
                  {te ? "ఫోటో నివేదిక" : "Festival report & photos (PDF)"}
                </External>
                <External href="https://www.youtube.com/watch?v=XONyKLsHl1Q">
                  {te ? "వీడియో చూడండి" : "Watch highlights"}
                </External>
              </div>
            </article>
          </div>
        )}
        <div className="links-row">
          <External href={official + "/Public-gallary"}>
            {te ? "అధికారిక గ్యాలరీ" : "Official Araku Ultra gallery"}
          </External>
        </div>
      </section>
    </>
  );
}

export function PartnersPage({ t, te }) {
  const groups = [
    [
      Flag,
      te ? "నిర్వాహకులు" : "Race organiser",
      ["Sports Authority of Andhra Pradesh", "Government of Andhra Pradesh"],
    ],
    [
      Building2,
      te ? "ప్రభుత్వం" : "Government",
      ["Alluri Sitharama Raju District Administration", "Ministry of Youth Affairs and Sports"],
    ],
    [
      Trees,
      te ? "పర్యాటకం" : "Tourism & forests",
      ["Andhra Pradesh Tourism", "AP Forest Development Corporation"],
    ],
    [Medal, te ? "క్రీడలు" : "Sport", ["Athletics Federation of India", "Khelo India", "Fit India"]],
  ];
  return (
    <>
      <PageHero
        title={t.partners}
        text={
          te
            ? "అరకు అల్ట్రా నిర్వాహకులు, సహాయక సంస్థలు."
            : "The race organiser and supporting organisations listed by Araku Ultra."
        }
      />
      <section className="container-page page-section">
        <div className="grid gap-5 sm:grid-cols-2">
          {groups.map(([Icon, title, names]) => (
            <article key={title} className="panel">
              <Icon size={26} className="text-[#9d6824]" />
              <h2>{title}</h2>
              {names.map((name) => (
                <p key={name}>{name}</p>
              ))}
            </article>
          ))}
        </div>
        <div className="notice mt-8">
          <Handshake />
          <div>
            <h3>{te ? "స్పాన్సర్ వివరాలు" : "Event sponsorship"}</h3>
            <p>
              {te
                ? "వాణిజ్య స్పాన్సర్ల జాబితా ఇంకా నిర్ధారణ కాలేదు."
                : "A separate commercial sponsor list has not been confirmed. Contact the race team about sponsorship opportunities."}
            </p>
            <div className="links-row">
              <Link to="/contact">{t.contact} →</Link>
              <External href={official}>
                {te ? "అధికారిక వెబ్‌సైట్" : "Organiser & supporter credits"}
              </External>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
