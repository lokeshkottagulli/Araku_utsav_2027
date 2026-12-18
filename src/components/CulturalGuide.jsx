import CircularTestimonials from "@/components/ui/circular-testimonials";
import image1 from "../../images/Vibrant Mountain Valley Cultural Festival-1.png";
import image2 from "../../images/Vibrant Tribal Dance Festival-2.png";
import image3 from "../../images/Vibrant Mountain Valley Harvest Festival-3.png";
import image4 from "../../images/Misty Hillside Coffee Harvest-4.png";
import image5 from "../../images/Hillside Goddess Festival Procession-5.png";
import image6 from "../../images/Festive Bonfire at a Misty Mountain Lodge-6.png";
import image7 from "../../images/Bustling Market Beneath Forested Hills.png";

const events = [
  {
    src: image1,
    title: "Araku Utsav (late January or early February)",
    name: "అరకు ఉత్సవం (జనవరి చివర్లో లేదా ఫిబ్రవరి ప్రారంభంలో)",
    copy: "The district administration has held a winter festival in the valley in some years, most recently the Araku Utsav, also called the Chali Utsavam or cold festival, in late January and early February 2026. It brings tribal dance troupes, music concerts, food and coffee stalls, and crafts to the grounds in town. Dates are announced only a few weeks ahead and the festival has not run every year, so check the district's announcements before you plan around it. Rooms fill quickly when it is on.",
    local: "జిల్లా యంత్రాంగం కొన్ని సంవత్సరాల్లో అరకు లోయలో శీతాకాల ఉత్సవం నిర్వహించింది. చలి ఉత్సవం అని కూడా పిలిచే అరకు ఉత్సవం చివరిసారిగా 2026 జనవరి చివర్లో, ఫిబ్రవరి ప్రారంభంలో జరిగింది. పట్టణంలోని మైదానంలో గిరిజన నృత్య ప్రదర్శనలు, సంగీత కచేరీలు, స్థానిక వంటకాలు, కాఫీ స్టాళ్లు, హస్తకళల ప్రదర్శనలు ఉంటాయి. ఏటా ఈ ఉత్సవం జరగదు. తేదీలను కొన్ని వారాల ముందే ప్రకటిస్తారు కాబట్టి ప్రయాణం ఖరారు చేసుకునే ముందు జిల్లా అధికారుల ప్రకటనలు చూడండి. ఉత్సవ సమయంలో గదులు త్వరగా నిండిపోతాయి.",
  },
  {
    src: image2,
    title: "Dhimsa, the dance of the hills",
    name: "ధింసా, కొండల నృత్యం",
    copy: "Dhimsa is a circle dance of the tribal communities of this border region. Women link arms and move in a chain, stepping in time to drums played by men, with the circle widening and tightening as the rhythm changes. It belongs to weddings, harvests and village festivals, and it is also performed for visitors. Shows have been held at the Tribal Museum and near the coffee museum in the late afternoon or evening; ask at the counters for the day's times.",
    local: "ఈ సరిహద్దు ప్రాంత గిరిజనులు వలయంగా చేసే నృత్యం ధింసా. పురుషులు వాయించే డప్పుల తాళానికి మహిళలు చేతులు కలిపి గొలుసులా అడుగులు వేస్తారు. లయ మారే కొద్దీ వలయం పెద్దదవుతూ చిన్నదవుతూ ఉంటుంది. పెళ్లిళ్లు, పంట కోతలు, గ్రామ పండుగలతో పాటు సందర్శకుల కోసం కూడా ఈ నృత్యం చేస్తారు. గిరిజన మ్యూజియంలో, కాఫీ మ్యూజియం దగ్గర మధ్యాహ్నం చివర్లో లేదా సాయంత్రం ప్రదర్శనలు జరిగాయి. ఆ రోజు సమయాలను కౌంటర్లలో అడగండి.",
  },
  {
    src: image3,
    title: "Sankranti (mid-January)",
    name: "సంక్రాంతి (జనవరి మధ్యలో)",
    copy: "The harvest festival is celebrated across Andhra Pradesh in mid-January. In the valley it coincides with the peak of the winter season, so expect crowds from Visakhapatnam and higher room rates. Many Vizag families also travel up for the long weekend.",
    local: "జనవరి మధ్యలో ఆంధ్రప్రదేశ్ అంతటా సంక్రాంతి పంట పండుగ జరుపుకుంటారు. ఆ సమయంలో లోయలో శీతాకాల పర్యాటక రద్దీ ఎక్కువగా ఉంటుంది. వరుస సెలవులకు విశాఖపట్నం నుంచి అనేక కుటుంబాలు వస్తాయి. గదుల ధరలు కూడా పెరుగుతాయి.",
  },
  {
    src: image4,
    title: "The coffee harvest (winter)",
    name: "కాఫీ పండ్ల కోత (శీతాకాలం)",
    copy: "Not a festival, but the reason the valley is busy in the cool months. Picking runs through the winter; if you visit a plantation, you may see beans being hand-picked and spread out to dry.",
    local: "కాఫీ పండ్ల కోత పండుగ కాకపోయినా చలికాలంలో లోయ సందడిగా ఉండటానికి ఒక కారణం. శీతాకాలమంతా కోత సాగుతుంది. తోటకు వెళితే చేతులతో కాఫీ పండ్లు కోయడం, గింజలను ఆరబెట్టడం చూడవచ్చు.",
  },
  {
    src: image5,
    title: "Modakondamma Jatara, Paderu",
    name: "మోదకొండమ్మ జాతర, పాడేరు",
    copy: "The fair for the goddess Modakondamma at Paderu, the district headquarters, is one of the largest gatherings in the tribal hills. It is usually held in the late spring; confirm the dates locally. Expect heavy crowds and road diversions around Paderu.",
    local: "జిల్లా కేంద్రం పాడేరులో జరిగే మోదకొండమ్మ జాతర గిరిజన ప్రాంతంలోని అతిపెద్ద జాతరల్లో ఒకటి. సాధారణంగా వసంతకాలం చివర్లో జరుగుతుంది. తేదీలను స్థానికంగా నిర్ధారించుకోండి. పాడేరు పరిసరాల్లో భారీ రద్దీ, ట్రాఫిక్ మళ్లింపులు ఉండవచ్చు.",
  },
  {
    src: image6,
    title: "Christmas and New Year",
    name: "క్రిస్మస్, నూతన సంవత్సరం",
    copy: "Araku becomes a holiday spot for Visakhapatnam in the last week of December. Resorts often hold bonfire evenings. Book trains and rooms well ahead.",
    local: "డిసెంబరు చివరి వారంలో విశాఖపట్నం నుంచి చాలామంది సెలవులకు అరకు వస్తారు. రిసార్టుల్లో తరచూ సాయంత్రం చలిమంటలు ఏర్పాటు చేస్తారు. రైలు టికెట్లు, గదులు చాలా ముందుగానే బుక్ చేసుకోండి.",
  },
  {
    src: image7,
    title: "Nationwide festivals",
    name: "దేశవ్యాప్తంగా జరుపుకునే పండుగలు",
    copy: "Diwali, Dussehra and Holi are celebrated, but quietly compared with the cities. Plan on the valley's regular sights running as usual, and check whether anything shuts on the main festival days.",
    local: "దీపావళి, దసరా, హోలీ పండుగలను నగరాలతో పోలిస్తే ఇక్కడ నిరాడంబరంగా జరుపుకుంటారు. లోయలోని పర్యాటక ప్రదేశాలు సాధారణంగా తెరిచే ఉంటాయి. ముఖ్యమైన పండుగ రోజుల్లో ఏవైనా మూసివేస్తారేమో ముందుగా తెలుసుకోండి.",
  },
];

export default function CulturalGuide({ te }) {
  return (
    <section className="mt-14">
      <h2 className="font-display text-3xl font-bold">
        {te ? "అరకు పరిసరాల్లో పండుగలు, స్థానిక సంప్రదాయాలు" : "Festivals and traditions around Araku"}
      </h2>
      <div className="mt-6">
        <CircularTestimonials
          intervalMs={2000}
          pauseOnNavigate={false}
          te={te}
          testimonials={events.map(({ src, title, name, copy, local }) => ({
            src,
            name: te ? name : title,
            designation: te ? "ప్రతీకాత్మక చిత్రం" : "Illustrative image",
            quote: te ? local : copy,
          }))}
        />
      </div>
    </section>
  );
}
