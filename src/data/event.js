export const official = "https://arakuultrarun.com";
export const tourism = "https://allurisitharamaraju.ap.gov.in/tourism-2/";
export const email = "arakuultra@gmail.com";

export const races = [
  {
    id: "ultra160",
    distance: "160 KM",
    name: "Ultra Trail",
    te: "అల్ట్రా ట్రైల్",
    day: 12,
    start: "05:00",
    endDay: 13,
    end: "21:00",
    fee: 8000,
    type: "trail",
  },
  {
    id: "trail100",
    distance: "100 KM",
    name: "Trail Run",
    te: "ట్రైల్ రన్",
    day: 12,
    start: "05:00",
    endDay: 13,
    end: "11:00",
    fee: 5500,
    type: "trail",
  },
  {
    id: "trail50",
    distance: "50 KM",
    name: "Trail Run",
    te: "ట్రైల్ రన్",
    day: 13,
    start: "06:00",
    endDay: 13,
    end: "18:00",
    fee: 3500,
    type: "trail",
  },
  {
    id: "marathon",
    distance: "42.2 KM",
    name: "Marathon",
    te: "మారథాన్",
    day: 14,
    start: "05:45",
    endDay: 14,
    end: "12:15",
    fee: 1000,
    type: "road",
  },
  {
    id: "half",
    distance: "21.1 KM",
    name: "Half Marathon",
    te: "హాఫ్ మారథాన్",
    day: 14,
    start: "06:15",
    endDay: 14,
    end: "09:45",
    fee: 1000,
    type: "road",
  },
  {
    id: "fun5",
    distance: "5 KM",
    name: "Fun Run",
    te: "ఫన్ రన్",
    day: 14,
    start: "07:15",
    endDay: 14,
    end: "09:15",
    fee: 500,
    type: "road",
  },
];

export const startTime = Date.parse("2027-02-12T05:00:00+05:30");
export const endTime = Date.parse("2027-02-15T00:00:00+05:30");
export const raceName = (race, te) => race.distance + " · " + (te ? race.te : race.name);
export const money = (amount) => "₹" + amount.toLocaleString("en-IN");
export const mapLink = (place) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place);
export const racePhoto = (id) => official + "/CONTENT/IMAGES/" + id + ".jpg";

export function navigation(t) {
  return [
    ["/", t.home],
    ["/#about", t.about],
    ["/#races", t.races],
    ["/#experiences", t.experiences],
    ["/destinations", t.destinations],
    ["/schedule", t.schedule],
    ["/gallery", t.gallery],
    ["/routes", t.routes],
    ["/results", t.results],
    ["/partners", t.partners],
    ["/contact", t.contact],
  ];
}

// Add verified records only. Grouping and order come from the published standings.
// Fields: raceId, rank, bib, name, time, certificateUrl (optional).
export const results = [];
