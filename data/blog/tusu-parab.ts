// Blog: Tusu Parab, the Poush harvest festival of the Rarh / Chhota Nagpur belt and the Sylhet tea gardens.
// Sources fetched 14 Dec 2026: Sahapedia "Festival of Tusu: An Introduction" and "Tusu: A Harvest Festival of
// Chhota Nagpur", Wikipedia "Tusu Festival", Bankura District "Culture & Heritage", The Financial Express
// (Bangladesh, 27 Jan 2024), Drik Panchang Makar Sankranti 2027 (Kolkata, Dhaka; matches
// data/festivals/poush-sankranti-2027.ts). Dropped: the FE article's unsourced "1912 language movement" claim,
// the Jharkhand CM site (TLS failure, not read). AGENTS.md rule 1.

import type { Article } from "./types";
import type { L } from "@/lib/i18n";

const l = (bn: string, en: string): L => ({ bn, en });

const SAHA_INTRO = { title: "Sahapedia, Festival of Tusu: An Introduction", url: "https://www.sahapedia.org/festival-of-tusu-introduction" };
const SAHA_CN = { title: "Sahapedia, Tusu: A Harvest Festival of Chhota Nagpur", url: "https://www.sahapedia.org/tusu-harvest-festival-chhota-nagpur" };
const WIKI = { title: "Wikipedia, Tusu Festival", url: "https://en.wikipedia.org/wiki/Tusu_Festival" };
const BANKURA = { title: "Bankura District (Govt of West Bengal), Culture & Heritage", url: "https://bankura.gov.in/culture-heritage/" };
const FE = {
  title: "The Financial Express (Bangladesh), Tusu Festival: A fading tradition of the Sylheti tea farmer community (27 Jan 2024)",
  url: "https://thefinancialexpress.com.bd/bangla/lifestyle/culture/tusu-festival-a-fading-tradition-of-the-sylheti-tea-farmer-community",
};
const DRIK_KOL = {
  title: "Drik Panchang, Makar Sankranti 2027 (Kolkata)",
  url: "https://www.drikpanchang.com/sankranti/makar-sankranti-date-time.html?geoname-id=1275004&year=2027",
};
const DRIK_DHAKA = {
  title: "Drik Panchang, Makar Sankranti 2027 (Dhaka)",
  url: "https://www.drikpanchang.com/sankranti/makar-sankranti-date-time.html?geoname-id=1185241&year=2027",
};

export const TUSU_PARAB: Article = {
  slug: "tusu-parab-festival",
  published: "2026-12-14",
  updated: "2026-12-14",
  title: l("টুসু পরব: পৌষের ফসলের উৎসব, গান আর চৌডল", "Tusu Parab: Bengal's Poush Harvest Festival Explained"),
  description: l(
    "টুসু পরব কী, কারা করে, কবে শুরু আর পৌষ সংক্রান্তিতে কীভাবে চৌডল ভাসানো হয়: পুরুলিয়া, বাঁকুড়া থেকে সিলেটের চা বাগান, সূত্রসহ।",
    "What Tusu Parab is, who keeps it, how the month of songs ends with the chaudal immersion on Poush Sankranti: Purulia, Bankura and Sylhet's tea gardens.",
  ),
  h1: l("টুসু পরব: পৌষ মাস জুড়ে ফসলের উৎসব", "Tusu Parab: the month-long harvest festival of Poush"),
  lead: l(
    "ধান কাটা শেষ হলে রাঢ় বাংলার গ্রামে মেয়েরা ঘরে টুসু পাতে, পুরো পৌষ মাস রাতে গান গায়, আর সংক্রান্তির দিন চৌডল নিয়ে জলে ভাসাতে যায়। টুসু কী, কীভাবে হয়, কোথায় দেখবে, এক জায়গায়।",
    "Once the paddy is cut, girls in the villages of western Bengal set up Tusu at home, sing to her through the nights of Poush and carry her to the water on Sankranti day. What Tusu is, how it's kept and where to see it, in one place.",
  ),
  icon: "🌾",
  body: [
    { kind: "h2", text: l("টুসু কী", "What Tusu is") },
    {
      kind: "p",
      text: l(
        "টুসু একটা ফসল তোলার উৎসব। কুর্মি সমাজের তিনটে বড় পরবের একটা, বাকি দুটো করম আর বাঁদনা; পশ্চিমবঙ্গের রাঢ় অঞ্চল, ঝাড়খণ্ড আর ওড়িশার কিছু অংশে হয়। তবে শুধু কুর্মিরা নয়, পুরুলিয়ায় নানা জাত আর ধর্মের মানুষ টুসুতে যোগ দেন।",
        "Tusu is a harvest festival, one of the three big festivals of the Kurmi community along with Karam and Bandna, kept in the Rarh region of West Bengal, in Jharkhand and in parts of Odisha. It isn't the Kurmis' alone: in Purulia people of many castes and faiths join in.",
      ),
      source: SAHA_INTRO,
    },
    {
      kind: "p",
      text: l(
        "মূলত দক্ষিণ-পশ্চিম পশ্চিমবঙ্গ, দক্ষিণ-পূর্ব ঝাড়খণ্ড, উত্তর-পূর্ব ওড়িশা আর আসামের চা বাগানে টুসু হয়। পরবটা নদীকেন্দ্রিক, আর মকর সংক্রান্তির সঙ্গে জড়িয়ে।",
        "It is kept mostly in south-west West Bengal, south-east Jharkhand, north-east Odisha and the tea gardens of Assam. It is a river-centred festival, tied to Makar Sankranti.",
      ),
      source: WIKI,
    },
    {
      kind: "p",
      text: l(
        "বাংলাদেশেও টুসু আছে: বৃহত্তর সিলেটের চা বাগানের শ্রমিক পরিবারে। সেখানে টুসু দেবীর পুজো করে অবিবাহিত মেয়েরা, চাল, গোবর, ঘাস আর ফুল দিয়ে। পুজো এখনও হয়, কিন্তু চর্চার অভাবে টুসু গান কমে আসছে।",
        "Bangladesh has Tusu too, in the tea-worker families of greater Sylhet. There, unmarried girls worship Tusu Debi with rice, cow dung, grass and flowers. The worship still goes on, but the Tusu songs are fading for lack of practice.",
      ),
      source: FE,
    },
    { kind: "h2", text: l("কবে: অগ্রহায়ণের শেষ দিন থেকে পৌষ সংক্রান্তি", "When: from the last day of Agrahayan to Poush Sankranti") },
    {
      kind: "p",
      text: l(
        "টুসু শুরু হয় অগ্রহায়ণ মাসের শেষ দিনে, চলে পুরো পৌষ মাস, শেষ হয় পৌষ সংক্রান্তিতে, অর্থাৎ মকর সংক্রান্তির দিন জলে ভাসানো দিয়ে।",
        "Tusu begins on the last day of Agrahayan, runs through the month of Poush and ends on Poush Sankranti, Makar Sankranti day, with the immersion.",
      ),
      source: SAHA_INTRO,
    },
    {
      kind: "p",
      text: l(
        "দ্রিক পঞ্চাঙ্গ কলকাতার জন্য মকর সংক্রান্তি ২০২৭ দেখাচ্ছে শুক্রবার ১৫ জানুয়ারি; সংক্রান্তির মুহূর্ত আগের রাতে, বৃহস্পতিবার ১৪ জানুয়ারি রাত ৯:১৪, পুণ্যকাল ১৫ জানুয়ারি সকাল ৬:১৯ থেকে বিকেল ৫:১৩।",
        "For Kolkata, Drik Panchang puts Makar Sankranti 2027 on Friday 15 January; the Sankranti moment is the night before, Thursday 14 January at 9:14 pm, and the punya kaal runs 6:19 am to 5:13 pm on the 15th.",
      ),
      source: DRIK_KOL,
    },
    {
      kind: "p",
      text: l(
        "ঢাকার জন্যও দ্রিক দিন দেখাচ্ছে শুক্রবার ১৫ জানুয়ারি ২০২৭; সংক্রান্তির মুহূর্ত ১৪ জানুয়ারি রাত ৯:৪৪।",
        "For Dhaka, Drik also shows Friday 15 January 2027; the Sankranti moment is 9:44 pm on 14 January.",
      ),
      source: DRIK_DHAKA,
    },
    {
      kind: "tip",
      text: l(
        "পঞ্জিকা ভেদে আর পশ্চিমবঙ্গ-বাংলাদেশের ক্যালেন্ডারে পৌষের শেষ দিন আলাদা হতে পারে, আর গ্রামে ভাসানের দিন ঠিক হয় স্থানীয় রীতিতে। যাওয়ার আগে ওই গ্রাম বা মেলা কমিটির কাছে জেনে নাও।",
        "The last day of Poush can differ between panjikas and between the West Bengal and Bangladesh calendars, and villages set the immersion by local custom. Ask the village or the fair committee before you go.",
      ),
    },
    { kind: "h2", text: l("ঘরে টুসু পাতা: ডিনিমাই থেকে কুলুঙ্গি", "Setting up Tusu at home: from dinimai to the wall niche") },
    {
      kind: "p",
      text: l(
        "ধান কাটার পর মাঠে শেষ যে আঁটিটা পড়ে থাকে, তাকে বলে ডিনিমাই, আর সেটাই টুসু। বাড়ির কর্তা সেটা ঘরে আনেন, সেদিনই মেয়েরা টুসু পাতে। টুসুর কোনো নির্দিষ্ট কাঠামো নেই: দেওয়ালের কুলুঙ্গিতে তুষ, চাল আর ফুল রেখে, চারপাশে আলপনা দিয়ে মাসভর পুজো হয়।",
        "The last sheaf left standing in the field after the harvest is called dinimai, and that is Tusu. The head of the family brings it home, and the same day the girls set up Tusu. She has no fixed form: rice husk, rice and flowers go into a niche in the wall, decorated with alpona, and the girls worship there all month.",
      ),
      source: SAHA_INTRO,
    },
    {
      kind: "list",
      items: [
        l("মাটির পাত্র (ঢাকন)", "An earthen pot (dhakon)"),
        l("চাল (আলোচাল)", "Rice (alochal)"),
        l("দূর্বা ঘাস", "Durva grass"),
        l("শাল গাছের ফুল", "Flowers from the sal tree"),
        l("একটা গোবরের ডেলা", "A ball of cow dung"),
      ],
      source: SAHA_INTRO,
    },
    {
      kind: "p",
      text: l(
        "নতুন ফসলকে ধন্যবাদ জানানোই আসল কথা। মাসভর ঘরে মিষ্টি বানানো হয়, দরজায় চালগুঁড়ো আর জলের আলপনা পড়ে, প্রদীপ জ্বলে, আর প্রার্থনা হয় গানে, ধামসা-মাদলের তালে।",
        "The point is to thank the new harvest. Through the month sweets are made at home, the doorstep gets an alpona of rice flour and water, lamps are lit, and the prayers are sung, to the beat of the dhamsa and madal drums.",
      ),
      source: SAHA_CN,
    },
    {
      kind: "p",
      text: l(
        "পুজো করে অবিবাহিত মেয়েরা; প্রথা অনুযায়ী বিবাহিত মেয়েরা টুসুর পুজো করেন না। প্রসাদ বলতে মুড়ি বা চিঁড়ে।",
        "The worship is done by unmarried girls; by custom, married women don't worship Tusu. The prasad is puffed or flattened rice.",
      ),
      source: SAHA_INTRO,
    },
    { kind: "h2", text: l("টুসু গান", "Tusu songs") },
    {
      kind: "p",
      text: l(
        "টুসুর প্রাণ তার গান। পৌষের রাতে মেয়েরা দুই লাইনের ছোট ছোট গান গায়। এখনকার টুসু গানে পুরাণের গল্প, রাজনীতি আর এলাকার সমস্যাও উঠে আসে; ভাদু আর ঝুমুরের পাশাপাশি এই গান পুরুলিয়ার সংস্কৃতির বড় উৎস।",
        "Tusu lives in its songs. Through the nights of Poush the girls sing short two-line verses. Newer Tusu songs take in myths, politics and local troubles too; with Bhadu and Jhumur, they are among the major sources of Purulia's culture.",
      ),
      source: SAHA_INTRO,
    },
    {
      kind: "p",
      text: l(
        "সিলেটের চা বাগানে মেয়েরা মুখে মুখে গান বাঁধত, প্রকৃতি থেকে সমাজ-রাজনীতি সবই তার বিষয়। দল বেঁধে বাড়ি বাড়ি গাইত, সঙ্গে ছেলেরা ঢোল আর হারমোনিয়াম বাজাত, দলে দলে পাল্লাও হতো।",
        "In Sylhet's tea gardens the girls made up songs on the spot, about nature as much as society and politics. They went door to door in groups, with young men on dhol and harmonium, and the groups competed.",
      ),
      source: FE,
    },
    { kind: "h2", text: l("চৌডল আর ভাসান", "The chaudal and the immersion") },
    {
      kind: "p",
      text: l(
        "চৌডল হলো সাজানো হালকা বাঁশের কাঠামো, অনেকটা রথের মতো, তবে চাকা নেই, ভেতরে মূর্তিও নেই। পরব যত এগোয়, সাপ্তাহিক হাটে চৌডল বিক্রি হয়; বাহকেরা হাতে বা কাঁধে বয়ে নিয়ে যায়।",
        "The chaudal is a light, decorated bamboo frame, rather like a Rath Yatra chariot but with no wheels and no idol inside. As the festival peaks, chaudals are sold at the weekly haats; bearers carry them by hand or on their shoulders.",
      ),
      source: SAHA_CN,
    },
    {
      kind: "p",
      text: l(
        "মকর সংক্রান্তির দিন মেয়েরা চৌডলে টুসুকে নিয়ে নদী বা বড় জলাশয়ে যায়। এই বিদায়কে দেখা হয় মেয়ের শ্বশুরবাড়ি যাওয়ার মতো করে, আর এতেই ফসলের মরসুম শেষ। ভাসানের পর সবাই নদীতে স্নান করে সূর্যকে প্রণাম জানায়।",
        "On Makar Sankranti the girls carry Tusu on the chaudal to a river or another large water body. The farewell is seen as a daughter leaving for her husband's home, and it closes the harvest season. After the immersion people bathe in the river and pray to the Sun.",
      ),
      source: SAHA_CN,
    },
    {
      kind: "p",
      text: l(
        "জলে ধানও দেওয়া হয়, কারণ চাষের জন্য জল সবচেয়ে দরকারি। সূর্যেরও পুজো হয়; টুসুকে মকর পরবও বলা হয়, আর মকর সূর্যেরই আরেক নাম।",
        "Rice grain is offered to the water too, since farming depends on water. The Sun is worshipped as well; Tusu is also called the Makar festival, Makar being another name for the Sun.",
      ),
      source: SAHA_INTRO,
    },
    { kind: "h2", text: l("নদীর ধারে মেলা", "Fairs on the riverbank") },
    {
      kind: "p",
      text: l(
        "নদীর পাড়ে মেলা বসে: ব্যবসায়ীরা স্থানীয় জিনিস আর হাতের কাজ বেচেন, মোরগ লড়াই হয়, মরণকূপের খেলাও বসে। এখন সবচেয়ে ভালো চৌডলের জন্য নগদ পুরস্কারের প্রতিযোগিতা হয়, তাই চৌডল আরও বড়, আরও ঝলমলে হয়েছে।",
        "Riverbanks become fairgrounds: traders sell local goods and crafts, there are cockfights and a well-of-death show. Now there are contests with cash prizes for the best chaudal, so they have grown bigger and brighter.",
      ),
      source: SAHA_CN,
    },
    {
      kind: "p",
      text: l(
        "বাঁকুড়ার মুকুটমণিপুরে পৌষের শেষ দিনে টুসু হয়; সাঁওতাল আর কুর্মিদের সুর শোনার মতো, গ্রামের লোক মোরগ লড়াইও করেন। একই সময় সাঁওতালরা পালন করেন মকর পরব, আর জানুয়ারিতে সেখানে বসে মুকুটমণিপুর লোকসংস্কৃতি মেলা।",
        "At Mukutmanipur in Bankura, Tusu is kept on the last day of Poush; the Santhal and Kurmi melodies are worth hearing, and villagers hold cockfights. The Santhals keep Makar Parab at the same time, and in January Mukutmanipur hosts its Loksanskriti (folk culture) Mela.",
      ),
      source: BANKURA,
    },
    { kind: "h2", text: l("নামের পেছনের গল্প", "The stories behind the name") },
    {
      kind: "p",
      text: l(
        "টুসুমণি নামে এক মেয়েকে নিয়ে কয়েকটা লোককথা চালু আছে। একটায় তিনি কুমোরের মেয়ে, রাজপুত্রকে বিয়ে করেন, স্বামীর মৃত্যুর পর মকর সংক্রান্তির দিন চিতায় প্রাণ দেন। আরেকটায় রাজার সঙ্গে বিয়ের পর অল্প বয়সে তাঁর মৃত্যু হয়, আর শোকাহত রাজার পাশে গ্রামের লোক তাঁর মূর্তি বসায়, সেখান থেকে পুজো শুরু। তবে প্রবন্ধের লেখকের মতে নামটা খুব সম্ভবত ‘তুষ’ থেকেই এসেছে।",
        "Several folk tales tell of a girl called Tusumani. In one, a potter's daughter marries a prince and, when he dies, gives her life on his pyre on Makar Sankranti. In another she marries a king and dies young, and villagers set her image beside the grieving king, which is how the worship began. The essay's author thinks the name most likely comes from tush, rice husk.",
      ),
      source: SAHA_CN,
    },
    {
      kind: "p",
      text: l(
        "নামের মানে নিয়ে মত অনেক, আর ঠিক করে বলা কঠিন। কেউ বলেন তুষ থেকে আদরের ‘টুসু’; কেউ ফুল বা কুঁড়ির সঙ্গে সম্পর্কিত কোল ভাষার শব্দ থেকে; কেউ কুড়মালি শব্দ থেকে।",
        "There are many views on what the name means, and it's hard to settle. Some trace it to tush with an affectionate ending; some to a Kol word possibly to do with flowers or buds; some to Kurmali words.",
      ),
      source: SAHA_INTRO,
    },
    { kind: "h2", text: l("যা বদলাচ্ছে", "What is changing") },
    {
      kind: "p",
      text: l(
        "পুরোনো অনেক আচার আর মানা হয় না, মাসভর পালন এখন বিরল, আর শুধু ছোট মেয়েরাই অংশ নেবে, এমন বাঁধনও নেই। টুসুর কবিতা আর গানের জায়গা নিচ্ছে বাণিজ্যিক নাচগান।",
        "Many older rites are no longer kept, a full month of observance is now rare, and taking part is no longer limited to young girls. Commercial song and dance is taking the place of Tusu's own verses.",
      ),
      source: SAHA_CN,
    },
    {
      kind: "tip",
      text: l(
        "ভাসান দেখতে গেলে গানের সময় ভিডিও তোলার আগে জিজ্ঞেস করে নিও; এটা গ্রামের মেয়েদের নিজেদের পুজো, দর্শকের অনুষ্ঠান নয়।",
        "If you go to watch an immersion, ask before filming the singing: this is the village girls' own worship, not a show for visitors.",
      ),
    },
  ],
  faq: [
    {
      q: l("টুসু পরব কী?", "What is Tusu Parab?"),
      a: l(
        "পৌষ মাসের ফসল তোলার উৎসব: অগ্রহায়ণের শেষ দিন থেকে পৌষ সংক্রান্তি পর্যন্ত অবিবাহিত মেয়েরা ঘরে টুসুর পুজো করে, রাতে গান গায়, আর সংক্রান্তিতে চৌডলে করে টুসুকে জলে ভাসায়।",
        "A harvest festival of Poush: from the last day of Agrahayan to Poush Sankranti, unmarried girls worship Tusu at home, sing to her at night and on Sankranti carry her on a chaudal to the water.",
      ),
    },
    {
      q: l("২০২৭-এ টুসু ভাসান কবে?", "When is the Tusu immersion in 2027?"),
      a: l(
        "ভাসান হয় মকর বা পৌষ সংক্রান্তিতে। দ্রিক পঞ্চাঙ্গ কলকাতা আর ঢাকা দুই জায়গার জন্যই মকর সংক্রান্তি ২০২৭ দেখাচ্ছে শুক্রবার ১৫ জানুয়ারি। গ্রামে দিন ঠিক হয় স্থানীয় পঞ্জিকা আর রীতিতে, তাই আগে জেনে নাও।",
        "The immersion is on Makar (Poush) Sankranti. Drik Panchang shows Makar Sankranti 2027 on Friday 15 January for both Kolkata and Dhaka. Villages go by their own panjika and custom, so check first.",
      ),
    },
    {
      q: l("চৌডল কী?", "What is a chaudal?"),
      a: l(
        "সাজানো হালকা বাঁশের কাঠামো, চাকাহীন রথের মতো, যাতে করে সংক্রান্তির দিন টুসুকে নদী বা বড় জলাশয়ে নিয়ে যাওয়া হয়। হাটে কেনা যায়, এখন সেরা চৌডলের প্রতিযোগিতাও হয়।",
        "A light, decorated bamboo frame, like a chariot without wheels, on which Tusu is carried to a river or other large water body on Sankranti. They are sold at the haats, and there are now contests for the best one.",
      ),
    },
    {
      q: l("বাংলাদেশে কি টুসু হয়?", "Is Tusu celebrated in Bangladesh?"),
      a: l(
        "হ্যাঁ, বৃহত্তর সিলেটের চা বাগানে। সেখানে অবিবাহিত মেয়েরা টুসু দেবীর পুজো করে; পুজো টিকে আছে, তবে টুসু গান কমে আসছে।",
        "Yes, in the tea gardens of greater Sylhet, where unmarried girls worship Tusu Debi. The worship survives, but the songs are fading.",
      ),
    },
    {
      q: l("টুসুর কি নির্দিষ্ট কাঠামো আছে?", "Does Tusu have a fixed form?"),
      a: l(
        "না। টুসু পাতা হয় মাঠের শেষ ধানের আঁটি থেকে, আর দেওয়ালের কুলুঙ্গিতে থাকে তুষ, চাল আর ফুল। ভাসানের চৌডলের ভেতরেও মূর্তি থাকে না।",
        "No. Tusu is set up from the last sheaf in the field, with rice husk, rice and flowers in a wall niche. There is no idol inside the chaudal that carries her to the water either.",
      ),
    },
  ],
  related: [
    { href: "/poush-sankranti-2027", label: l("পৌষ সংক্রান্তি ২০২৭: কবে, কখন", "Poush Sankranti 2027: when and what time") },
    { href: "/blog/poush-parbon-pithe-puli", label: l("পৌষ পার্বণ আর পিঠে", "Poush Parbon and pithe") },
    { href: "/blog/shakrain-old-dhaka-kite-festival", label: l("সাকরাইন: পুরান ঢাকার ঘুড়ি উৎসব", "Shakrain: the Old Dhaka kite festival") },
    { href: "/blog/gangasagar-mela-2027", label: l("গঙ্গাসাগর মেলা ২০২৭", "Gangasagar Mela 2027") },
    { href: "/blog/joydev-kenduli-mela", label: l("জয়দেব কেঁদুলির মেলা", "Joydev Kenduli Mela") },
  ],
  sources: [SAHA_INTRO, SAHA_CN, WIKI, BANKURA, FE, DRIK_KOL, DRIK_DHAKA],
};
