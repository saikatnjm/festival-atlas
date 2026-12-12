// Blog: Shankhari Bazar, Old Dhaka. Facts from Wikipedia, Banglapedia, The Daily Star, BSS, Prothom Alo and Joy Kali Temple pages, fetched 12 Dec 2026 (AGENTS.md rule 1).

import type { Article } from "./types";
import type { L } from "@/lib/i18n";

const l = (bn: string, en: string): L => ({ bn, en });

const WIKI = { title: "Wikipedia, Shankhari Bazaar", url: "https://en.wikipedia.org/wiki/Shankhari_Bazaar" };
const WIKI_1971 = { title: "Wikipedia, Shankharipara massacre", url: "https://en.wikipedia.org/wiki/Shankharipara_massacre" };
const BP_SHANKHARI = { title: "Banglapedia, Shankhari", url: "https://en.banglapedia.org/index.php/Shankhari" };
const BP_CONCH = { title: "Banglapedia, Conch Crafts", url: "https://en.banglapedia.org/index.php/Conch_Crafts" };
const DS_2014 = { title: "The Daily Star, The art of the shakhari (2014)", url: "https://www.thedailystar.net/the-art-of-the-shakhari-24385" };
const DS_2024 = {
  title: "The Daily Star, Shankhari Bazar: the street that transforms for Durga Puja (2024)",
  url: "https://www.thedailystar.net/life-living/news/shankhari-bazar-the-street-transforms-durga-puja-3710471",
};
const BSS = { title: "BSS, Gorgeous Kali Puja celebration in Old Dhaka for second day (2023)", url: "https://www.bssnews.net/news/158117/print" };
const PA = { title: "Prothom Alo, শাঁখারীবাজারে পূজার বাজারে যা পাওয়া যাচ্ছে (2025)", url: "https://www.prothomalo.com/lifestyle/shopping/jp2nkywmop" };
const WIKI_JOY = { title: "Wikipedia, Joy Kali Temple", url: "https://en.wikipedia.org/wiki/Joy_Kali_Temple" };
const BP_JAYKALI = { title: "Banglapedia, Jaykali Temple", url: "https://en.banglapedia.org/index.php?title=Jaykali_Temple" };

export const SHANKHARI_BAZAR: Article = {
  slug: "shankhari-bazar-dhaka",
  published: "2026-12-12",
  updated: "2026-12-12",
  title: l("শাঁখারী বাজার, ঢাকা: শাঁখা, কালীপুজো ও দুর্গাপুজো", "Shankhari Bazar, Dhaka: Conch Shells, Kali and Durga Puja"),
  description: l(
    "শাঁখারী বাজার কোথায়, কী কী পাওয়া যায়, শাঁখার ইতিহাস, কালীপুজো ও দুর্গাপুজোর গলি আর ঘুরতে যাওয়ার টিপ।",
    "Shankhari Bazar in Old Dhaka: where it is, its conch-shell craft, what you can buy, Kali Puja and Durga Puja in its lanes, and visiting tips.",
  ),
  h1: l("শাঁখারী বাজার, পুরান ঢাকা", "Shankhari Bazar, Old Dhaka"),
  lead: l(
    "ঢাকার সবচেয়ে চেনা শাঁখা-গলি। শাঁখার কাজ, গলিজোড়া মণ্ডপ আর কালীপুজোর রাত, সবই এখানে।",
    "Dhaka's best-known conch-shell lane: the craft, the lane-wide pandals and the Kali Puja nights all happen here.",
  ),
  icon: "🐚",
  body: [
    { kind: "h2", text: l("শাঁখারী বাজার কোথায়", "Where is Shankhari Bazar") },
    {
      kind: "p",
      text: l(
        "শাঁখারী বাজার, আরেক নাম শাঁখারী পট্টি, পুরান ঢাকায়। ইসলামপুর রোড আর নবাবপুর রোডের মোড়ের কাছে, বুড়িগঙ্গা নদী থেকে এক ব্লক উত্তরে। জায়গাটা লম্বা আর খুব সরু একটা রাস্তা।",
        "Shankhari Bazar, also called Shankhari Potti, is in Old Dhaka, near where Islampur Road meets Nawabpur Road and one block north of the Buriganga river. It is a long, very narrow street.",
      ),
      source: WIKI,
    },
    {
      kind: "p",
      text: l(
        "এলাকার বেশির ভাগ বাসিন্দা বাঙালি হিন্দু, ধরো প্রতি দশজনে সাত-আটজন। বাকিরা মুসলমান।",
        "Roughly 70 to 80 percent of residents are Bengali Hindus, and the rest are Muslims.",
      ),
      source: WIKI,
    },
    { kind: "h2", text: l("ইতিহাস: মোগল আমলের শাঁখারিরা", "History: the Mughal-era shankharis") },
    {
      kind: "p",
      text: l(
        "নামটা এসেছে শাঁখারি সম্প্রদায় থেকে, যাঁরা শঙ্খ কেটে চুড়ি-আংটি বানান। উইকিপিডিয়া অনুযায়ী সতেরো শতকে মোগল সম্রাট এই কারিগরদের ঢাকায় এনে এই অঞ্চলে বসান।",
        "The name comes from the shankhari community, who cut conch shell into bangles and rings. According to Wikipedia, in the 17th century the Mughal emperor brought these artisans to Dhaka and settled them in this area.",
      ),
      source: WIKI,
    },
    {
      kind: "p",
      text: l(
        "বাংলাপিডিয়া বলছে, শাঁখারিরা আগে বিক্রমপুরে ছিলেন, মোগল আমলে সতেরো শতকে তাঁদের ঢাকায় আনা হয় এবং তাঁরা শাঁখারীবাজারে বসতি গড়েন। ঢাকা ছিল ভারতের শঙ্খশিল্পের প্রধান কেন্দ্র, আর শাঁখারীবাজার এখনও প্রধান বেচাকেনার জায়গা। ঐতিহাসিকদের মধ্যে শিল্পের উৎস নিয়ে মতভেদ আছে।",
        "Banglapedia says the community first settled in Vikrampur and was moved to Dhaka under Mughal rule in the 17th century, settling in Shankhari Bazar. Dhaka became India's main conch-craft centre and Shankhari Bazar is still its main trading hub. Historians disagree about where the craft began.",
      ),
      source: BP_CONCH,
    },
    {
      kind: "p",
      text: l(
        "পুরোনো বয়স নিয়ে সব লেখা একমত নয়। ডেইলি স্টারের একটি লেখায় পাড়াটাকে প্রায় চারশো বছরের পুরোনো বলা হয়েছে। তাই 'ঠিক কবে' জানতে চাইলে এক উৎসের ওপর ভরসা না করাই ভালো।",
        "Sources do not agree on the exact age. One Daily Star feature calls the neighbourhood roughly 400 years old, so treat any single exact date with care.",
      ),
      source: DS_2014,
    },
    { kind: "h2", text: l("শাঁখা আর শঙ্খের কাজ", "Shankha and shell work") },
    {
      kind: "p",
      text: l(
        "শাঁখা হিন্দু বিবাহিত নারীর চিহ্ন। বাংলাপিডিয়া জানায়, কাজের কাঁচামাল সামুদ্রিক শঙ্খ, মূলত শ্রীলঙ্কার জাফনা আর মাদ্রাজের তিতপুর থেকে আসে। করাত, হাতুড়ি, ড্রিল, ছেনি আর উকো দিয়ে শঙ্খ কেটে মসৃণ করা হয়, ভেতরটা ঘষা হয় বালি, ধুনো আর সরষের তেলের মিশ্রণ দিয়ে। একটা সাধারণ শঙ্খ থেকে সর্বোচ্চ চারটি মোটা বা অন্তত দশটি সরু চুড়ি হয়।",
        "The shankha bangle marks a married Hindu woman. Banglapedia says the raw material is sea conch, mainly from Jaffna in Sri Lanka and Titpur in Madras. Artisans cut and smooth it with saws, hammers, drills, chisels and files, and polish the inside of bangles with a mix of sand, resin, incense and mustard oil. One standard conch gives at most four thick or at least ten thin bangles.",
      ),
      source: BP_CONCH,
    },
    {
      kind: "p",
      text: l(
        "নকশার কাজ হয় সরু ধাতব উকো দিয়ে। ডেইলি স্টারের প্রতিবেদনে ফুল, পাতা, ময়ূর আর হাতির নকশার কথা আছে, কোনও কোনও শাঁখায় রামায়ণ ও গীতার দৃশ্যও থাকে। কারিগরেরা বলছেন, কাজ জানা লোক এখন কমে গেছে, কারণ শঙ্খের আমদানিতে বেশ কর যায়, আর ভারত থেকে আসা সস্তা চুড়ি শুল্কমুক্ত।",
        "Designs are carved with a thin metal file. The Daily Star reported motifs of flowers, leaves, peacocks and elephants, and some shankhas carry scenes from the Ramayana and the Geeta. Artisans told the paper that skilled hands are now few, because imported shells attract a heavy tax while cheaper bangles from India come in duty-free.",
      ),
      source: DS_2014,
    },
    { kind: "h2", text: l("শাঁখারী বাজারে কী কী পাওয়া যায়", "What you can buy in Shankhari Bazar") },
    {
      kind: "list",
      items: [
        l("শাঁখা, সাদা বা নকশা করা, কোনওটায় সোনার পাত", "Conch-shell bangles, plain or decorated, some with gold trim"),
        l("ফুল, ধূপ, আলতা, সিঁদুর, প্রদীপ আর গয়না", "Flowers, incense, alta, sindoor, ornaments and clay lamps"),
        l("পিতল-কাঁসার থালা, গ্লাস, বাটি, কলসি আর প্রদীপদান", "Brass and bronze plates, glasses, bowls, pots and lamp holders"),
        l("শোলা, কাগজ আর সুতোর তৈরি পুজোর সাজ, মূর্তির পোশাক, টিপের পাতা", "Puja decorations of shola, paper and thread, idol clothing and bindi sheets"),
      ],
      source: PA,
    },
    {
      kind: "p",
      text: l(
        "প্রথম আলোর ২০২৫ সালের এক প্রতিবেদনে শাঁখার জোড়া প্রায় ৩০০ টাকা থেকে শুরু করে ৫ থেকে ৬ হাজার টাকা পর্যন্ত লেখা আছে। টিপের পাতা প্রায় ১০ থেকে ৫০ টাকা, মাটির প্রদীপ ১০ টাকা থেকে। দাম বদলায়, তাই এগুলো আন্দাজ হিসেবে নাও।",
        "A 2025 Prothom Alo report listed conch bangles from about 300 taka a pair up to 5,000 to 6,000 taka, bindi sheets at about 10 to 50 taka and clay lamps from about 10 taka. Prices change, so treat these as a rough guide.",
      ),
      source: PA,
    },
    { kind: "h2", text: l("দুর্গাপুজো: গলিজোড়া মণ্ডপ", "Durga Puja in the lanes") },
    {
      kind: "p",
      text: l(
        "দুর্গাপুজো এখানকার সবচেয়ে বড় উৎসব। ডেইলি স্টারের বর্ণনায় রাস্তায় বেশ কয়েকটি ছোট মণ্ডপ, প্রতিটি আলাদা পাড়ার কমিউনিটির। ধূপ, ঢাক, ভাজাভুজি আর লুচির গন্ধে গলিটা জমে ওঠে। উৎসবের শেষে সিঁদুর খেলায় রাস্তা লাল হয়, আর বিজয়া দশমীতে প্রতিমা বুড়িগঙ্গায় যায়।",
        "Durga Puja is the main festival here. The Daily Star describes several small pandals along the street, each run by a different local community, with incense, drums, fried snacks and luchi in the air. The festival ends with sindur khela that turns the street red, and on Bijoya Dashami the idols go to the Buriganga.",
      ),
      source: DS_2024,
    },
    {
      kind: "p",
      text: l(
        "সাজানো ফেস্টুন আর ব্যানারের নিচে অস্থায়ী খাবারের দোকানও বসে। শহরের নানা প্রান্ত থেকে মানুষ পুজো দেখতে আসেন, কিছু মুসলমানও আসেন।",
        "During the Puja the street is hung with festoons and banners, and small temporary food stalls open. People come from across the city to see it, and a few Muslims visit too.",
      ),
      source: WIKI,
    },
    { kind: "h2", text: l("কালীপুজো আর শাঁখারী বাজার কালী মন্দির", "Kali Puja and the Shankhari Bazar Kali mandir") },
    {
      kind: "p",
      text: l(
        "বিএসএস-এর ২০২৩ সালের প্রতিবেদন অনুযায়ী শাঁখারী বাজার আর তাঁতী বাজারে কালীপুজোয় প্রায় ১০০টি মণ্ডপ সাজানো হয়। মণ্ডপগুলো গলির ওপরে বানানো, তাই দর্শক নিচ দিয়ে হেঁটে দেবী কালীকে দেখেন। মণ্ডপ পাঁচ-ছয় দিন থাকে, আর বিসর্জনের শোভাযাত্রা দুই দিনে, প্রতি বাজারের জন্য একদিন করে, ঢাকঢোলসহ বুড়িগঙ্গায় যায়।",
        "BSS reported in 2023 that around 100 pandals were set up for Kali Puja in Shakhari Bazar and Tanti Bazar. Mandaps are built over the narrow lanes, so visitors walk beneath them to see the goddess Kali. They stay up for five to six days, and immersion processions go to the Buriganga with drums over two days, one for each bazar.",
      ),
      source: BSS,
    },
    {
      kind: "p",
      text: l(
        "'শাঁখারী বাজার কালী মন্দির' লিখে যাঁরা খোঁজেন, তাঁদের জন্য সোজা কথা: আমরা এমন কোনও সূত্র পাইনি যেখানে শাঁখারী বাজারের ভেতরে একটি নির্দিষ্ট কালী মন্দিরের নাম আছে। যা পেয়েছি তা কালীপুজোর গলিজোড়া মণ্ডপ। উইকিপিডিয়ায় এলাকার ছোট ছোট মন্দিরে দুর্গা, গণেশ আর শিবের মূর্তির কথা আছে।",
        "For anyone searching for a Shankhari Bazar Kali mandir, here is the plain answer: we found no source that names one specific Kali temple inside Shankhari Bazar. What the sources do describe is the lane-wide Kali Puja pandals. Wikipedia mentions small temples in the area with statues of Durga, Ganesha and Shiva.",
      ),
      source: WIKI,
    },
    {
      kind: "p",
      text: l(
        "পুরান ঢাকার আরেকটি পুরোনো কালী মন্দির জয়কালী মন্দির। উইকিপিডিয়া একে ঠাটারী বাজার আর ওয়ারীর মাঝে বলছে, আর ওই লেখায় শাঁখারী বাজারের নাম নেই। এটি শাঁখারী বাজারের মন্দির, তা আমরা বলছি না।",
        "A separate old Kali temple in Old Dhaka is Joy Kali Temple. Wikipedia places it between Thathari Bazar and Wari and does not mention Shankhari Bazar, so we are not saying it is the Shankhari Bazar temple.",
      ),
      source: WIKI_JOY,
    },
    {
      kind: "p",
      text: l(
        "বাংলাপিডিয়াও জয়কালী মন্দিরের জায়গা ঠাটারীবাজার বলছে। ওটি পঞ্চরত্ন রীতির, আর কালীমূর্তি গর্ভগৃহের বদলে মণ্ডপে বসানো, যা অস্বাভাবিক।",
        "Banglapedia also places Jaykali Temple at Thataribazar. It is a Pancharatna-style temple and, unusually, its Kali image sits in the mandap rather than the sanctum.",
      ),
      source: BP_JAYKALI,
    },
    {
      kind: "p",
      text: l(
        "কালীপুজো কার্তিক মাসের অমাবস্যায় হয়। কাজেই পুজোর দিন ক্যালেন্ডার দেখে নেওয়াই ঠিক। এ বছরের বা সামনের বছরের তারিখ আমরা কোনও সূত্রে পাইনি, আয়োজকেরা প্রতি বছর ঘোষণা করেন। আমাদের ঢাকার পুজো পাতায় তথ্য দেখো।",
        "Kali Puja falls on the new moon of the Bangla month Kartik. We have no fetched source for the 2026 or 2027 dates here, and organisers announce them each year, so check our Dhaka puja page.",
      ),
      source: BSS,
    },
    { kind: "h2", text: l("সরু গলির স্থাপত্য", "Narrow-lane architecture") },
    {
      kind: "p",
      text: l(
        "রাস্তার দুধারে পুরোনো ইটের বাড়ি, বেশ সাজানো গড়ন। উইকিপিডিয়া অনুযায়ী বাড়ির চওড়া প্রায় ১২ ফুট আর গভীরতা ৭০ থেকে ১০০ ফুট, বেশির ভাগ দুই-তিনতলা, উঁচুগুলো চারতলা। বাড়িগুলোকে ধরা হয় মোগল শেষ বা ঔপনিবেশিক আমলের। আগে নাকি প্রতিটি বাড়িতে একটা করে ঠাকুরঘর থাকত।",
        "The street is lined with old, richly decorated brick buildings. Wikipedia gives their width as about 12 feet and depth as 70 to 100 feet, mostly two to three storeys and up to four. It dates them to the late Mughal or colonial period, and says every house historically had a temple room.",
      ),
      source: WIKI,
    },
    { kind: "h2", text: l("১৯৭১ সাল, সংক্ষেপে", "1971, briefly") },
    {
      kind: "p",
      text: l(
        "উইকিপিডিয়া অনুযায়ী ১৯৭১ সালের ২৬ মার্চ পাকিস্তানি সেনারা শাঁখারীবাজারে হামলা চালায়, বাড়িতে আগুন দেয় আর বহু মানুষকে হত্যা করে। হতাহতের সংখ্যা নিয়ে বিভিন্ন বিবরণে ভিন্ন ভিন্ন হিসাব আছে। ওই ঘটনার পর অনেক শাঁখারি পরিবার এলাকা ছেড়ে চলে যায়, আর শিল্পের প্রধান কেন্দ্র এখন কলকাতা বলে লেখা আছে।",
        "Wikipedia records that on 26 March 1971 the Pakistan Army attacked Shankharibazar, set houses on fire and killed many residents. Accounts give different casualty figures. The page also says the attack greatly reduced Dhaka's shankhari population and that the industry's main centre is now Kolkata.",
      ),
      source: WIKI_1971,
    },
    { kind: "h2", text: l("ঘুরতে যাওয়ার আগে", "Before you visit") },
    {
      kind: "p",
      text: l(
        "প্রথম আলোর প্রতিবেদনে দোকান খোলে সকাল সাড়ে দশটা নাগাদ, এগারোটা নাগাদ পুরোদমে চলে, আর রাত বারোটা-একটা পর্যন্ত বিক্রি চলে। এটি পুজোর সময়ের বর্ণনা, অন্য সময়ে ভিন্ন হতে পারে।",
        "Prothom Alo's report says shops open around 10:30 am, are in full swing by 11 am and keep selling until about midnight or 1 am. That describes the Puja season and may differ on other days.",
      ),
      source: PA,
    },
    {
      kind: "p",
      text: l(
        "সাধারণ দিনে গলিতে রিকশা আর মোটরসাইকেল চলে। কাছাকাছি আছে নবাবপুর রোড, ইসলামপুর রোড আর বুড়িগঙ্গা।",
        "On ordinary days rickshaws and motorcycles pass through the lane. Nearby are Nawabpur Road, Islampur Road and the Buriganga.",
      ),
      source: DS_2024,
    },
    {
      kind: "tip",
      text: l(
        "পুজোর সময় গলি ভিড়ে ঠাসা থাকে, তাই হালকা ব্যাগ আর আরামের জুতো নিয়ে যাও, আর টাকাপয়সা সামলে রেখো। শাঁখা কেনার আগে দু-তিনটি দোকানে দাম আর কাজ মিলিয়ে দেখো। আমরা কোনও সরকারি সূত্রে যাতায়াতের নির্দেশ বা প্রবেশমূল্য পাইনি, তাই রাস্তা বা সময় নিয়ে স্থানীয়দের জিজ্ঞেস করে নিয়ো।",
        "Expect dense crowds in Puja season, so carry a light bag, wear comfortable shoes and mind your money. Compare price and workmanship in two or three shops before buying shankha. We found no official source for directions or entry rules, so ask locals about routes and timings.",
      ),
    },
  ],
  faq: [
    {
      q: l("শাঁখারী বাজার কোথায়", "Where is Shankhari Bazar?"),
      a: l(
        "পুরান ঢাকায়, ইসলামপুর রোড আর নবাবপুর রোডের মোড়ের কাছে, বুড়িগঙ্গা থেকে এক ব্লক উত্তরে।",
        "In Old Dhaka, near the junction of Islampur Road and Nawabpur Road, one block north of the Buriganga.",
      ),
    },
    {
      q: l("শাঁখারী বাজারে কি কি পাওয়া যায়", "What can you buy in Shankhari Bazar?"),
      a: l(
        "শাঁখা, সিঁদুর, আলতা, ধূপ, প্রদীপ, পিতল-কাঁসার বাসন, শোলার সাজ আর মূর্তির পোশাক।",
        "Conch-shell bangles, sindoor, alta, incense, lamps, brass and bronze utensils, shola decorations and idol clothing.",
      ),
    },
    {
      q: l("শাঁখারী বাজার কালী মন্দির", "Shankhari Bazar Kali mandir"),
      a: l(
        "আমরা এই নামে কোনও নির্দিষ্ট মন্দির কোনও সূত্রে পাইনি। কালীপুজোয় এখানকার গলিতে প্রায় ১০০টি মণ্ডপ বসে বলে বিএসএস লিখেছিল।",
        "We found no source for a specific temple by that name. In 2023 BSS reported around 100 Kali Puja pandals in the lanes of Shakhari and Tanti Bazar.",
      ),
    },
    {
      q: l("শাঁখারী বাজার কেন বিখ্যাত", "Why is Shankhari Bazar famous?"),
      a: l(
        "শঙ্খের চুড়ি বানানো আর বেচার জন্য, সঙ্গে দুর্গাপুজো আর কালীপুজোর গলিজোড়া মণ্ডপের জন্য।",
        "For making and selling conch-shell bangles, and for its lane-wide Durga Puja and Kali Puja pandals.",
      ),
    },
    {
      q: l("shakhari bazar kali mandir", "shakhari bazar kali mandir"),
      a: l(
        "পুরান ঢাকার জয়কালী মন্দির আছে ঠাটারী বাজার ও ওয়ারীর মাঝে। উইকিপিডিয়ায় শাঁখারী বাজারের সঙ্গে তার সম্পর্ক লেখা নেই।",
        "Joy Kali Temple lies between Thathari Bazar and Wari in Old Dhaka. Wikipedia does not link it to Shankhari Bazar.",
      ),
    },
  ],
  related: [
    { href: "/puja/dhaka", label: l("ঢাকার পুজো", "Puja in Dhaka") },
    { href: "/blog/ramna-kali-mandir-dhaka", label: l("রমনা কালী মন্দির", "Ramna Kali Mandir") },
    { href: "/blog/shyama-puja-bangladesh", label: l("বাংলাদেশে শ্যামাপুজো", "Shyama Puja in Bangladesh") },
    { href: "/blog/dhakeshwari-temple-dhaka", label: l("ঢাকেশ্বরী জাতীয় মন্দির", "Dhakeshwari National Temple") },
  ],
  sources: [WIKI, WIKI_1971, BP_SHANKHARI, BP_CONCH, DS_2014, DS_2024, BSS, PA, WIKI_JOY, BP_JAYKALI],
};
