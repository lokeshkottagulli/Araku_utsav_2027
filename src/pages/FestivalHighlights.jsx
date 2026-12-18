import { Link } from "react-router-dom";
import { ArrowUpRight, Music, Palette, Store, Users } from "lucide-react";
import balloons from "../assets/hero/araku-sunrise.webp";
import trails from "../assets/hero/clouds.webp";
import market from "../../images/Bustling Market Beneath Forested Hills.png";
import { mapLink } from "../data/event";
import CircularTestimonials from "@/components/ui/circular-testimonials";
import CulturalGuide from "../components/CulturalGuide";

const traditions = [
  [
    Music,
    "/guide/parade.webp",
    "Carnivals & parades",
    "కార్నివాల్, ఊరేగింపులు",
    "In 2025 the parade set out from the Tribal Museum. Folk artists and musicians took to the streets. Look for floats and flash mobs in each year’s programme.",
    "2025లో గిరిజన మ్యూజియం నుంచి జానపద కళాకారులు, వాద్యకారుల ఊరేగింపు మొదలైంది. శకటాలు, ఫ్లాష్‌మాబ్‌ల వివరాలకు వార్షిక కార్యక్రమం చూడండి.",
  ],
  [
    Users,
    "/guide/dhimsa.webp",
    "Dhimsa & living heritage",
    "ధింసా, గిరిజన వారసత్వం",
    "In Dhimsa, dancers link arms and move in a circle. The dance is part of local traditions among Valmiki, Bagata and Kondadora communities. Ask about GiriGramaDarshini visits to meet local hosts.",
    "వాల్మీకి, బగత, కొండదొర సమాజాల సంప్రదాయ ధింసా నృత్యంలో కళాకారులు చేతులు కలిపి వలయంగా అడుగులు వేస్తారు. గిరిగ్రామదర్శిని సందర్శన గురించి స్థానికులను అడగండి.",
  ],
  [
    Palette,
    "/guide/araku-acrobats-2025.jpg",
    "Competitions & shows",
    "పోటీలు, ప్రదర్శనలు",
    "The 2025 programme included a run, sports, painting and rangoli competitions. Check local notices for cycling, flower shows, tree planting and evening lights.",
    "2025లో పరుగు, క్రీడలు, చిత్రలేఖనం, ముగ్గుల పోటీలు నిర్వహించారు. సైక్లింగ్, పూల ప్రదర్శనలు, మొక్కలు నాటడం, దీపాలంకరణ కోసం స్థానిక ప్రకటనలు చూడండి.",
  ],
  [
    Store,
    market,
    "Market stalls & food courts",
    "హస్తకళలు, వంటకాలు",
    "Look for lacquer toys, embroidery, horticultural displays and Van Dhan Vikas Kendra stalls. Pair a local millet dish with a tasting of Araku coffee.",
    "లక్క బొమ్మలు, ఎంబ్రాయిడరీ, ఉద్యాన ప్రదర్శనలు, వన్ ధన్ వికాస్ కేంద్రాల స్టాళ్లు చూడండి. చిరుధాన్యాల వంటకాలతో పాటు అరకు కాఫీ రుచి చూడండి.",
  ],
];
const adventure = [
  [
    balloons,
    "Above the valley",
    "ఆకాశ విహారం",
    "Hot air balloons featured in the 2026 programme at Padmapuram Gardens. Check the festival schedule for any 2027 launch times and viewing areas.",
    "2026 ఉత్సవ కార్యక్రమాల్లో పద్మాపురం గార్డెన్స్‌లో హాట్ ఎయిర్ బెలూన్లను ప్రకటించారు. 2027లో బెలూన్లు ఎగిరే సమయాలు, వీక్షణ ప్రదేశాల కోసం ఉత్సవ షెడ్యూల్ చూడండి.",
  ],
  [
    "/adventure/paragliding.webp",
    "Paragliding",
    "పారాగ్లైడింగ్",
    "The 2026 festival programme listed paragliding at Madagada. Check the 2027 festival announcements for flight dates, prices and booking details before planning your visit.",
    "2026 ఉత్సవ కార్యక్రమాల్లో మాడగడలో పారాగ్లైడింగ్‌ను ప్రకటించారు. ప్రయాణానికి ముందు తేదీలు, ధరలు, బుకింగ్ వివరాల కోసం 2027 ఉత్సవ ప్రకటనలు చూడండి.",
  ],
  [
    "/adventure/paramotor.webp",
    "Paramotoring",
    "పారామోటరింగ్",
    "A paramotor pairs a paraglider wing with a small engine and propeller. Madagada was listed for paramotoring in 2026. Check whether passenger flights return in 2027.",
    "పారామోటరింగ్‌లో పారాగ్లైడర్‌తో పాటు చిన్న ఇంజిన్, ప్రొపెల్లర్ ఉపయోగిస్తారు. 2026లో మాడగడలో ఈ కార్యక్రమాన్ని ప్రకటించారు. 2027లో సందర్శకులకు విహారాలు ఉంటాయో తెలుసుకోండి.",
  ],
  [
    "/adventure/helicopter.webp",
    "Helicopter rides",
    "హెలికాప్టర్ విహారం",
    "The 2026 programme named Chaparai as the departure point for helicopter rides. If rides return, check the boarding location, flight duration and fare before heading out.",
    "2026 కార్యక్రమంలో హెలికాప్టర్ విహారాలకు చాపరాయిని ప్రారంభ స్థలంగా ప్రకటించారు. మళ్లీ ఈ విహారాలు ఉంటే బయలుదేరే ముందు ఎక్కే ప్రదేశం, ప్రయాణ సమయం, ధర తెలుసుకోండి.",
  ],
  [
    "/adventure/zipline.webp",
    "Ziplining & rope cycling",
    "జిప్‌లైన్, రోప్ సైక్లింగ్",
    "Glide along a cable on a zipline or pedal across on a suspended bicycle. Ask local operators which activities are open and whether you need to reserve a time slot.",
    "జిప్‌లైన్‌పై జారుతూ లేదా తీగపై సైకిల్ తొక్కుతూ అవతలి వైపుకు చేరుకోవచ్చు. ఏవి అందుబాటులో ఉన్నాయో, ముందుగా సమయం బుక్ చేసుకోవాలో స్థానిక నిర్వాహకులను అడగండి.",
  ],
  [
    "/adventure/atv.webp",
    "ATV rides",
    "ఏటీవీ రైడ్లు",
    "Ask local operators about all-terrain vehicle rides around Araku. Compare the route length and riding time, and check whether the price includes a guide.",
    "అరకు పరిసరాల్లో ఏటీవీ రైడ్ల గురించి స్థానిక నిర్వాహకులను అడగండి. మార్గం పొడవు, ప్రయాణ సమయం పోల్చి చూసి, ధరలో గైడ్ సేవలు కూడా ఉంటాయో తెలుసుకోండి.",
  ],
  [
    trails,
    "Ridges & trails",
    "కొండ బాటలు",
    "Plan a guided walk along an Eastern Ghats ridge. Ask your guide about the climb and the return time so you can fit the walk between festival events.",
    "స్థానిక గైడ్‌తో తూర్పు కనుమల్లో కొండ బాటలపై నడకకు ప్రణాళిక వేసుకోండి. ఉత్సవ కార్యక్రమాల మధ్య వెళ్లి వచ్చేందుకు ఎంత ఎత్తు ఎక్కాలో, తిరిగి రావడానికి ఎంత సమయం పడుతుందో అడగండి.",
  ],
  [
    "/adventure/waterfall.webp",
    "Waterfall walks",
    "జలపాతాల వైపు నడక",
    "For a walk to Katika Waterfalls, ask a local guide where the walking trail starts, how far you can travel by vehicle and how long to allow for the round trip.",
    "కటిక జలపాతానికి వెళ్లాలంటే వాహనంలో ఎంత దూరం వెళ్లవచ్చో, నడక ఎక్కడ మొదలవుతుందో, వెళ్లి రావడానికి ఎంత సమయం పడుతుందో స్థానిక గైడ్‌ను అడగండి.",
  ],
  [
    "/guide/camp.webp",
    "Camping in the hills",
    "కొండల్లో బస",
    "Compare tent stays, tree huts and bamboo cottages. Ask your host whether they organise a permitted evening bonfire.",
    "గుడారాలు, చెట్లపై గుడిసెలు, వెదురు కాటేజీల్లో బస గురించి తెలుసుకోండి. అనుమతితో చలిమంట ఏర్పాటు చేస్తారో అడగండి.",
  ],
];
const photos = {
  dancers: ["Araku Tribal Dancers.jpg", "Robert Griner", null],
  valley: ["Arakku Valley.jpg", "Manojz Kumar", "4.0"],
  parade: ["Traditional Festive Attire of Indian Folk Dancers.jpg", "The open draft", "4.0"],
  dhimsa: ["Tribal Women Dhimsa Dance of Andhra Pradesh.jpg", "Harshavizag", "4.0"],
  crafts: [
    "A handicrafts fair scene with people selling hand-painted bamboo goods, Kolkata, India.jpg",
    "Salil Kumar Mukherjee",
    "4.0",
  ],
  camp: ["Tent on a campsite.jpg", "E.Guggenbichler", "4.0"],
  pinery: ["Pine trees at Araku.jpg", "Drashokk", "4.0"],
  zipline: ["Zip line.jpg", "Subhashish Panigrahi", "3.0"],
  museum: ["Tribal Museum, Araku Valley.jpg", "Dissoxciate", "4.0"],
  sunrise: ["Sunrise near our camp in Araku.jpg", "IM3847", "4.0"],
  garden: ["Padmapuram gardens. Arakuvalley (21).JPG", "Bhaskaranaidu", "3.0"],
};
const stops = [
  [
    "pinery",
    "Araku Pinery",
    "అరకు పైనరీ",
    "Pine walks, seasonal blooms and craft workshops such as pottery and bamboo work.",
    "పైన్ చెట్లు, పూల తోటలు, కుండలు, వెదురు కళలు.",
  ],
  [
    "zipline",
    "Mardaguda Adventure Park",
    "మర్దగూడ అడ్వెంచర్ పార్క్",
    "Check availability of zip lines, rope cycles and family games.",
    "జిప్‌లైన్, రోప్ సైక్లింగ్, కుటుంబ ఆటలు.",
  ],
  [
    "museum",
    "Araku Tribal Museum",
    "అరకు గిరిజన మ్యూజియం",
    "Explore everyday objects and traditions. Ask about performances and nearby boating.",
    "గిరిజన జీవనం, సంప్రదాయాలు, సాంస్కృతిక ప్రదర్శనలు, సమీపంలో బోటింగ్.",
  ],
  [
    "sunrise",
    "Madagada Sunrise Viewpoint",
    "మాడగడ సూర్యోదయ ప్రదేశం",
    "Go early for valley views. Ask about traditional dress photography, archery and pottery.",
    "సూర్యోదయం, సంప్రదాయ దుస్తుల్లో ఫొటోలు, విలువిద్య, కుండల తయారీ.",
  ],
  [
    "garden",
    "Padmapuram Gardens",
    "పద్మాపురం ఉద్యానవనం",
    "Take a relaxed walk among flowering plants and shaded garden paths.",
    "పూల మొక్కల మధ్య నీడన ఉద్యానవనంలో నడవండి.",
  ],
];
const sources = [
  [
    "Ministry of Tourism · Araku Chali Festival 2025",
    "https://utsav.gov.in/public/view-event/araku-chali-festival-2025-1",
  ],
  [
    "Government Degree College, Araku · 2025 festival report (PDF)",
    "https://www.gdcaraku.ac.in/userfiles/Araku%20Chali%20Utsav%202025.pdf",
  ],
  [
    "The New Indian Express · 2026 aerial programme",
    "https://www.newindianexpress.com/states/andhra-pradesh/2026/Jan/29/cm-chandrababu-to-inaugurate-aruku-chali-festival-in-andhras-asr-district-on-thursday",
  ],
  ["Alluri district · Tourism", "https://allurisitharamaraju.ap.gov.in/tourism/"],
  ["Dhimsa · Community history", "https://dhimsa.com/history"],
  ["Araku Tourism · Activities", "https://arakutourism.com/activities/"],
  ["Ministry of Tourism · Visakha Utsav", "https://utsav.gov.in/public/view-event/visakha-utsav"],
];
export default function FestivalHighlights({ te, cultural = false }) {
  const highlightsTitle = te ? "ఉత్సవ విశేషాలు" : "Festival Highlights";
  const cultureTitle = te ? "సాంస్కృతిక కార్యక్రమాలు" : "Cultural Events";
  return (
    <div className="container-page py-12 md:py-16">
      <header className="max-w-3xl">
        <div>
          <p className="section-kicker text-[#934310]">
            {te ? "అరకు లోయ · ఆంధ్రప్రదేశ్" : "Araku Valley · Andhra Pradesh"}
          </p>
          <p className="mt-5 leading-7">
            {!cultural
              ? te
                ? "అరకు ఉత్సవంలో సాహస క్రీడలు, కొండ బాటలు, సమీప పర్యాటక ప్రదేశాలను అన్వేషించండి."
                : "Explore the valley from its ridgelines, discover past festival adventures and pick nearby places to visit between races."
              : te
                ? "అరకు చలి ఉత్సవంలో జానపద కళాకారుల ఊరేగింపులు, ధింసా నృత్యం, స్థానిక వంటకాలు ప్రత్యేక ఆకర్షణలు."
                : "At Araku’s winter Chali festival, a morning procession can lead from the Tribal Museum to a day of Dhimsa performances, craft demonstrations and coffee tastings."}
          </p>
          <p className="my-5 border-l-4 border-[#d8a13e] pl-4 text-sm leading-6">
            {te
              ? "ఇవి గత ఉత్సవాల విశేషాలు. 2027 కార్యక్రమాలు, ప్రభుత్వ డిగ్రీ కళాశాల మైదానం వేదిక, ఉచిత ప్రవేశం, రైడ్ ధరలు ఇంకా నిర్ధారణ కాలేదు."
              : "These highlights draw on earlier editions. The 2027 cultural programme, use of the Government Degree College grounds, free admission and ride prices are unconfirmed."}
          </p>
          <Link className="text-action mr-5" to={cultural ? "/festival-highlights" : "/cultural-events"}>
            {cultural ? highlightsTitle : cultureTitle} →
          </Link>
          <Link className="text-action" to="/schedule">
            {te ? "ఉత్సవ షెడ్యూల్" : "View festival schedule"} →
          </Link>
        </div>
      </header>
      <section className="mt-14">
        <h2 className="font-display text-3xl font-bold">
          {cultural
            ? te
              ? "ఉత్సవ ప్రాంగణంలో సంస్కృతి"
              : "Culture on the festival grounds"
            : te
              ? "సాహసాలు, ఆకాశ విహారం"
              : "Adventure & aerial activities"}
        </h2>
        {cultural ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {traditions.map(([Icon, image, title, name, copy, local]) => (
              <article key={title} className="group overflow-hidden rounded-2xl bg-white shadow-sm">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={image}
                    alt={image === "/guide/araku-acrobats-2025.jpg" ? (te ? "అరకు చలి ఉత్సవం 2025లో విన్యాసాలు" : "Acrobats balancing on stage at Araku Chali Utsav 2025") : ""}
                    loading="lazy"
                    className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  />
                  {image !== "/guide/dhimsa.webp" && (
                    <span className="absolute bottom-3 left-3 rounded bg-black/65 px-2 py-1 text-xs text-white">
                      {image === "/guide/araku-acrobats-2025.jpg"
                        ? (te ? "అరకు చలి ఉత్సవం 2025" : "Araku Chali Utsav 2025")
                        : (te ? "ప్రతీకాత్మక చిత్రం" : "Illustrative image")}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="flex items-center gap-3 text-xl font-bold">
                    <Icon className="shrink-0 text-[#a14d16]" />
                    {te ? name : title}
                  </h3>
                  <p className="mt-2 leading-7 text-forest/85">{te ? local : copy}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6">
            <CircularTestimonials
              intervalMs={2000}
              pauseOnNavigate={false}
              te={te}
              testimonials={adventure.map(([src, title, name, copy, local]) => ({
                src,
                objectPosition: src === balloons ? "90% center" : undefined,
                name: te ? name : title,
                designation: te ? "??????????? ??????" : "Illustrative image",
                quote: te ? local : copy,
              }))}
            />
          </div>
        )}
      </section>
      {cultural && <CulturalGuide te={te} />}
      <section className="mt-14">
        {!cultural && (
          <>
            <h2 className="mb-5 font-display text-3xl font-bold">
              {te ? "సమీపంలో చూడదగిన ప్రదేశాలు" : "Nearby places to pair with the festival"}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
              {stops.map(([photo, place, name, copy, local]) => (
                <a
                  key={place}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-lg"
                  href={mapLink(place + ", Araku Valley, Andhra Pradesh")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={`/guide/${photo}.webp`}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:motion-safe:scale-105"
                    />
                    <ArrowUpRight className="absolute right-3 top-3 size-8 rounded-full bg-white/95 p-1.5 text-forest" />
                    {["zipline", "sunrise", "pinery"].includes(photo) && (
                      <span className="absolute bottom-2 left-2 rounded bg-black/65 px-2 py-1 text-xs text-white">
                        {te ? "ప్రతీకాత్మక చిత్రం" : "Illustrative photo"}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold leading-snug group-hover:underline">
                      {te ? name : place}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-forest/80">{te ? local : copy}</p>
                  </div>
                </a>
              ))}
            </div>
          </>
        )}
        <details className="mt-5 text-sm leading-7">
          <summary className="cursor-pointer">
            {te ? "చిత్రాల మూలాలు" : "Photo credits"} · Wikimedia Commons
          </summary>
          {cultural && <p>Ganta Srinivas · <a className="underline" href="https://www.pexels.com/photo/4511053/">Pexels</a></p>}
          {Object.entries(photos)
            .filter(
              ([key]) => ["dancers", "parade", "dhimsa", "crafts"].includes(key) === cultural,
            )
            .map(([, [file, author, license]]) => (
              <p key={file}>
                <a
                  className="underline"
                  href={"https://commons.wikimedia.org/wiki/File:" + file.replaceAll(" ", "_")}
                >
                  {file}
                </a>{" "}
                · {author} ·{" "}
                {license ? (
                  <a
                    className="underline"
                    href={"https://creativecommons.org/licenses/by-sa/" + license + "/"}
                  >
                    CC BY-SA {license}
                  </a>
                ) : (
                  "Public domain"
                )}{" "}
                · resized WebP
              </p>
            ))}
        </details>
        <div className="mt-5 flex flex-wrap gap-6">
          <Link className="text-action" to="/itinerary">
            {te ? "ప్రయాణ ప్రణాళిక" : "Plan a trip"} →
          </Link>
          <Link className="text-action" to="/experiences">
            {te ? "స్థానిక అనుభవాలు" : "Find local experiences"} →
          </Link>
          <Link className="text-action" to="/homestays">
            {te ? "బస" : "Find a stay"} →
          </Link>
        </div>
      </section>
      <section className="mt-12 rounded-2xl bg-forest p-7 text-white">
        <h2 className="font-display text-2xl font-bold">
          {te ? "సమాచార వనరులు" : "Sources & further reading"}
        </h2>
        <div className="mt-5 grid gap-4 text-sm md:grid-cols-2">
          {sources.map(([title, url]) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              {title} ↗
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
