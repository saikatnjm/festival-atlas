// Blog: Gangasagar Mela 2027. Facts from Wikipedia "Gangasagar Mela" and "Gangasagar", Wikivoyage "Sagar Island" and the Incredible India page, fetched 12 Dec 2026 (AGENTS.md rule 1).

import type { Article } from "./types";
import type { L } from "@/lib/i18n";

const l = (bn: string, en: string): L => ({ bn, en });

const WIKI_MELA = { title: "Wikipedia, Gangasagar Mela", url: "https://en.wikipedia.org/wiki/Gangasagar_Mela" };
const WIKI_SAGAR = { title: "Wikipedia, Gangasagar", url: "https://en.wikipedia.org/wiki/Gangasagar" };
const VOYAGE = { title: "Wikivoyage, Sagar Island", url: "https://en.wikivoyage.org/wiki/Sagar_Island" };
const INCREDIBLE = {
  title: "Incredible India, Gangasagar Mela",
  url: "https://www.incredibleindia.gov.in/en/festivals-and-events/west-bengal/gangasagar-mela",
};

export const GANGASAGAR_MELA: Article = {
  slug: "gangasagar-mela-2027",
  published: "2026-12-12",
  updated: "2026-12-12",
  title: l("গঙ্গাসাগর মেলা ২০২৭: কোথায়, কীভাবে যাবে", "Gangasagar Mela 2027: Where, When, How to Reach"),
  description: l(
    "গঙ্গাসাগর মেলা ২০২৭ নিয়ে জানো: কোথায় হয়, কেন মকর সংক্রান্তিতে, ইতিহাস, কলকাতা থেকে যাওয়ার পথ আর ভিড়ের টিপস।",
    "Gangasagar Mela 2027 explained: where it is held, why on Makar Sankranti, its history, the route from Kolkata and crowd tips.",
  ),
  h1: l("গঙ্গাসাগর মেলা ২০২৭", "Gangasagar Mela 2027"),
  lead: l(
    "সাগরদ্বীপের দক্ষিণ প্রান্তে গঙ্গা আর বঙ্গোপসাগরের মিলনস্থলে মকর সংক্রান্তিতে বসে এই মেলা। কোথায়, কেন আর কীভাবে যাবে, সংক্ষেপে বলছি।",
    "Each Makar Sankranti a fair gathers where the Ganga meets the Bay of Bengal at the southern tip of Sagar Island. Here is where, why and how to get there.",
  ),
  icon: "🌊",
  body: [
    { kind: "h2", text: l("গঙ্গাসাগর মেলা কোথায় হয়", "Where is Gangasagar Mela held") },
    {
      kind: "p",
      text: l(
        "মেলা বসে পশ্চিমবঙ্গের দক্ষিণ ২৪ পরগনা জেলার সাগরদ্বীপে, গঙ্গাসাগর নামের জায়গায়। রাজ্য সরকার এই মেলার পৃষ্ঠপোষক।",
        "The fair is held at Gangasagar on Sagar Island in South 24 Parganas district, West Bengal, and the state government sponsors it.",
      ),
      source: WIKI_MELA,
    },
    {
      kind: "p",
      text: l(
        "দ্বীপের দক্ষিণ প্রান্তে গঙ্গা (হুগলি) বঙ্গোপসাগরে মিশেছে। মেলাপ্রাঙ্গণ এই মিলনস্থলের তীরেই।",
        "At the southern tip of the island the Ganga (Hooghly) meets the Bay of Bengal, and the fairground lies on the bank of that confluence.",
      ),
      source: WIKI_SAGAR,
    },
    { kind: "h2", text: l("কপিল মুনির মন্দির", "The Kapil Muni temple") },
    {
      kind: "p",
      text: l(
        "মেলা গড়ে উঠেছে কপিল মুনির আশ্রমকে ঘিরে। কপিল মুনিকে সাংখ্য দর্শনের আদি প্রবক্তা বলা হয়। স্নানের পর তীর্থযাত্রীরা তাঁর পুজো করেন আর দেশি ঘিয়ের প্রদীপ জ্বালান।",
        "The fair is organised around the ashram of Kapil Muni, described as the founder of Samkhya philosophy. After bathing, pilgrims worship him and light a lamp of desi ghee.",
      ),
      source: WIKI_MELA,
    },
    {
      kind: "p",
      text: l(
        "এখনকার স্থায়ী মন্দির রূপ পেয়েছে ১৯৬৪ থেকে ১৯৭৪ সালের মধ্যে। তার আগে, ১৯১৪ সালের একটি গেজেটিয়ারে বাঁশের বেড়া দেওয়া অস্থায়ী কাঠামোর কথা আছে।",
        "The present permanent temple took shape between 1964 and 1974. Before that, a 1914 gazetteer described a temporary structure fenced with bamboo.",
      ),
      source: WIKI_MELA,
    },
    { kind: "h2", text: l("কেন মকর সংক্রান্তিতে", "Why at Makar Sankranti") },
    {
      kind: "p",
      text: l(
        "মেলা বসে মকর সংক্রান্তিতে, যখন সূর্য মকর রাশিতে প্রবেশ করে। দিনটা সাধারণত ১৪ জানুয়ারি। ভক্তরা পুণ্যস্নান করেন, সূর্যকে অর্ঘ্য দেন আর নিজেদের ভুলের জন্য ক্ষমা চান।",
        "The fair is held on Makar Sankranti, when the Sun enters Capricorn, usually on 14 January. Pilgrims take a holy dip, make offerings to Surya and seek forgiveness for their wrongs.",
      ),
      source: WIKI_MELA,
    },
    {
      kind: "p",
      text: l(
        "কিংবদন্তি বলছে, রাজা সগরের ষাট হাজার ছেলে কপিল মুনির ক্রোধে ভস্ম হয়ে যান। রাজা ভগীরথের তপস্যায় গঙ্গা স্বর্গ থেকে নেমে এসে তাঁদের আত্মার মুক্তি দেন। এই কাহিনির সঙ্গে গঙ্গাসাগরের স্নান জড়িয়ে আছে।",
        "In the legend, King Sagara's 60,000 sons were reduced to ash by Kapil Muni's wrath, and King Bhagiratha brought the Ganga down from heaven to free their souls. The Gangasagar dip is tied to this story.",
      ),
      source: WIKI_MELA,
    },
    { kind: "h2", text: l("গঙ্গাসাগর মেলার ইতিহাস", "History of Gangasagar Mela") },
    {
      kind: "p",
      text: l(
        "এই সঙ্গমের উল্লেখ আছে মহাভারতের বনপর্বে। পঞ্চম শতকের কালিদাসের রঘুবংশেও এই তীর্থযাত্রার কথা আছে। পাল বংশের রাজা দেবপালও এখানকার আচারের কথা লিখে গেছেন।",
        "The confluence is mentioned in the Vana Parva of the Mahabharata, and Kalidasa's Raghuvamsha, from the 5th century, refers to the pilgrimage. King Devapala of the Pala dynasty also recorded rites at the site.",
      ),
      source: WIKI_MELA,
    },
    {
      kind: "p",
      text: l(
        "আগের দিনে পথ ছিল বিপদে ভরা: বাঘ, কুমির, জলদস্যুর ভয়। সেখান থেকেই বাংলার সেই প্রবাদ, 'সব তীর্থ বারবার, গঙ্গাসাগর একবার'।",
        "In earlier centuries the journey was dangerous, with tigers, gharials and pirates. That is the background to the Bengali saying that you may visit all tirthas often but Gangasagar only once.",
      ),
      source: WIKI_MELA,
    },
    { kind: "h2", text: l("গঙ্গাসাগর মেলা ২০২৭ কবে", "When is Gangasagar Mela 2027") },
    {
      kind: "p",
      text: l(
        "২০২৭ সালের মেলার তারিখ আমরা কোনও নির্ভরযোগ্য পাতায় পাইনি। মেলার সময় প্রতি বছর আয়োজকেরা জানান। মকর সংক্রান্তির দিন আর ক্ষণ দেখে নাও আমাদের পৌষ সংক্রান্তি ২০২৭ পাতায়।",
        "We found no reliable page that states the 2027 mela dates; the organisers announce them each year. For the Makar Sankranti day and time, see our Poush Sankranti 2027 page.",
      ),
    },
    {
      kind: "p",
      text: l(
        "তুলনার জন্য: ২০২৬ সালের মেলা পর্যটন পাতায় ১০ থেকে ১৭ জানুয়ারি লেখা ছিল, অর্থাৎ মেলা এক সপ্তাহের বেশি চলে।",
        "For comparison, the Incredible India page listed the 2026 fair as 10 to 17 January, so the fair runs over about a week.",
      ),
      source: INCREDIBLE,
    },
    { kind: "h2", text: l("কলকাতা থেকে গঙ্গাসাগর কীভাবে যাবে", "How to reach Gangasagar from Kolkata") },
    {
      kind: "list",
      items: [
        l(
          "কলকাতা থেকে এনএইচ-১২ (ডায়মন্ড হারবার রোড) ধরে প্রায় ৯০ কিলোমিটার দক্ষিণে কাকদ্বীপের কাছে হারউড পয়েন্ট।",
          "From Kolkata, NH-12 (Diamond Harbour Road) runs about 90 km south to Harwood Point, near Kakdwip.",
        ),
        l(
          "হারউড পয়েন্ট বা লট নম্বর ৮ ঘাট থেকে ভেসেল বা লঞ্চে মুড়িগঙ্গা পেরিয়ে কচুবেড়িয়া, দূরত্ব প্রায় সাড়ে তিন কিলোমিটার।",
          "From Harwood Point, also called Lot No. 8, a ferry crosses the Muriganga about 3.5 km to Kachuberia on the island.",
        ),
        l(
          "কচুবেড়িয়া থেকে গঙ্গাসাগর তীর্থ প্রায় ৩২ কিলোমিটার; বাস বা গাড়িতে যেতে হয়।",
          "From Kachuberia it is about 32 km by bus or car to the pilgrimage site.",
        ),
      ],
      source: WIKI_SAGAR,
    },
    {
      kind: "p",
      text: l(
        "ট্রেনে গেলে শিয়ালদা থেকে কাকদ্বীপ বা নামখানা পৌঁছনো যায়, আর মেলার সময় পূর্ব রেল বিশেষ ট্রেন চালায়। এসপ্ল্যানেড থেকে হারউড পয়েন্ট পর্যন্ত সরাসরি সরকারি বাসও আছে, সময় লাগে প্রায় তিন ঘণ্টা।",
        "By train, Kakdwip and Namkhana can be reached from Sealdah, and Eastern Railway adds special trains for the mela. A direct state bus also runs from Esplanade to Harwood Point and takes close to three hours.",
      ),
      source: VOYAGE,
    },
    {
      kind: "p",
      text: l(
        "মেলার সময় কলকাতায় তীর্থযাত্রীদের জন্য ট্রানজিট ক্যাম্প বসে। মুড়িগঙ্গা জোয়ার ছাড়া চলাচলের উপযুক্ত থাকে না, তাই প্রতি বছর নদী খোঁড়া হয়।",
        "Transit camps for pilgrims are set up in Kolkata during the mela. The Muriganga is not navigable without the tide, so the channel is dredged every year.",
      ),
      source: WIKI_MELA,
    },
    {
      kind: "tip",
      text: l(
        "মকর সংক্রান্তির সময় ভিড় বিশাল হয়। ভাটার কারণে ভোর ৪টে থেকে ৯টা আর বিকেল ৪টে থেকে রাত ৮টা পর্যন্ত ভেসেল বন্ধ থাকতে পারে, তাই লাইনে দাঁড়ানোর আগে জেনে নাও চলছে কি না। ঘাটে চার ঘণ্টা বা তার বেশি অপেক্ষা হতে পারে। টর্চ রেখো, আর রাতে অন্ধকারে চলাফেরা এড়িয়ো।",
        "Crowds are huge around Makar Sankranti. Because of low tide, ferries may pause from 4 to 9 in the morning and 4 to 8 in the evening, so check that they are running before you join a queue. Waits at the jetty can reach four hours or more. Carry a torch and avoid moving about in the dark.",
      ),
    },
  ],
  faq: [
    {
      q: l("গঙ্গাসাগর মেলা কোথায় হয়", "Where is Gangasagar Mela held?"),
      a: l(
        "পশ্চিমবঙ্গের দক্ষিণ ২৪ পরগনার সাগরদ্বীপে, যেখানে গঙ্গা বঙ্গোপসাগরে মিশেছে।",
        "On Sagar Island in South 24 Parganas, West Bengal, where the Ganga meets the Bay of Bengal.",
      ),
    },
    {
      q: l("গঙ্গাসাগর মেলা ২০২৭ তারিখ", "Gangasagar Mela 2027 date"),
      a: l(
        "২০২৭ সালের মেলার তারিখ আমরা নির্ভরযোগ্য সূত্রে পাইনি; আয়োজকেরা প্রতি বছর জানান। মকর সংক্রান্তির দিন দেখো আমাদের পৌষ সংক্রান্তি ২০২৭ পাতায়।",
        "We found no reliable source for the 2027 dates, and the organisers announce them each year. The Makar Sankranti day is on our Poush Sankranti 2027 page.",
      ),
    },
    {
      q: l("গঙ্গাসাগর মেলা কবে থেকে শুরু হয়", "When does Gangasagar Mela start?"),
      a: l(
        "মেলা মকর সংক্রান্তিকে ঘিরে জানুয়ারিতে হয়। ২০২৬ সালে পর্যটন পাতায় ১০ থেকে ১৭ জানুয়ারি লেখা ছিল।",
        "It is held in January around Makar Sankranti. The 2026 fair was listed as 10 to 17 January.",
      ),
    },
    {
      q: l("গঙ্গাসাগর মেলার ইতিহাস", "Gangasagar Mela history"),
      a: l(
        "মহাভারতের বনপর্বে এই সঙ্গমের উল্লেখ আছে, আর কালিদাসের রঘুবংশেও এই তীর্থের কথা পাওয়া যায়। এখনকার স্থায়ী মন্দির ১৯৬৪ থেকে ১৯৭৪ সালের মধ্যে গড়ে ওঠে।",
        "The Mahabharata's Vana Parva mentions the confluence and Kalidasa's Raghuvamsha refers to the pilgrimage. The present temple took shape between 1964 and 1974.",
      ),
    },
    {
      q: l("গঙ্গাসাগর মেলায় কীভাবে যাব", "How to reach Gangasagar Mela?"),
      a: l(
        "কলকাতা থেকে হারউড পয়েন্ট (লট ৮) পর্যন্ত বাস বা ট্রেনে গিয়ে ভেসেলে কচুবেড়িয়া, তারপর বাস বা গাড়িতে তীর্থ।",
        "Go from Kolkata to Harwood Point (Lot 8) by bus or train, take the ferry to Kachuberia, then a bus or car to the shrine.",
      ),
    },
  ],
  related: [
    { href: "/poush-sankranti-2027", label: l("পৌষ সংক্রান্তি ২০২৭", "Poush Sankranti 2027") },
    { href: "/sankranti-2027", label: l("সংক্রান্তি ২০২৭", "Sankranti 2027") },
    { href: "/blog/poush-parbon-pithe-puli", label: l("পৌষ পার্বণ আর পিঠে", "Poush Parbon and pithe") },
  ],
  sources: [WIKI_MELA, WIKI_SAGAR, VOYAGE, INCREDIBLE],
};
