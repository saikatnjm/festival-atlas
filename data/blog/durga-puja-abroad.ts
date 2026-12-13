// Blog: Durga Puja abroad. Every puja, place, date and fact is copied from our own directory
// (data/pandals/entries.json, the "abroad" collection: each entry's own sources, last verified Oct 2026).
// Weekdays computed from the sourced dates. Durga Puja 2027 days from data/festivals/durga-2027.ts
// (Drik Panchang, fetched 31 Oct 2026). AGENTS.md rule 1.

import type { Article } from "./types";
import type { L } from "@/lib/i18n";

const l = (bn: string, en: string): L => ({ bn, en });

const DRIK = {
  title: "Drik Panchang, Durga Puja 2027 calendar (Kolkata)",
  url: "https://www.drikpanchang.com/navratri/durga-puja/durga-puja-calendar.html?year=2027&geoname-id=1275004",
};
const HAMPSTEAD = {
  title: "Global Indian, 60th anniversary of London's oldest Durga Puja (2023)",
  url: "https://globalindian.com/story/global-indian-exclusive/from-1963-to-2023-the-60th-anniversary-of-londons-oldest-durga-puja",
};
const HOUNSLOW = { title: "Accrue, Durga Puja in London, Hounslow (event listing)", url: "https://accrue.com/events/durga-puja-in-london-hounslow-8fBaanmCj7bGANcpdc" };
const BCSC = {
  title: "Accrue, London Durga Puja 2025 by Bengali Cultural & Social Club (event listing)",
  url: "https://www.accrue.com/events/london-durga-puja-2025-by-bengali-cultural-social-club-F5bGcKXz4aqBTvpcYs",
};
const EDINBURGH = { title: "edinburgh.org, Edinburgh Durgotsav", url: "https://edinburgh.org/event/edinburgh-durgotsav/" };
const STOCKHOLM = {
  title: "The Designer, Bangiya Sanatan Samaj Stockholm: 37 years of Nordic's oldest Durga Puja",
  url: "https://thedesigner.se/bangiya-sanatan-samaj-stockholm-celebrating-37-glorious-years-of-nordics-oldest-durga-puja/",
};
const LUX = {
  title: "Chronicle.lu, Luxembourg Durgotsav Association to celebrate Durga Puja",
  url: "https://www.chronicle.lu/category/clubs-associations/56889-luxembourg-durgotsav-association-to-celebrate-durga-puja",
};
const BERLIN = {
  title: "Tribune India, Germany erupts in Navratri colours with Durga Puja celebration",
  url: "https://www.tribuneindia.com/news/world/germany-erupts-in-navratri-colours-with-durga-puja-celebration-through-plays-songs/amp",
};
const TORONTO = { title: "Toronto Kalibari, Durga Puja", url: "https://kalibaritoronto.com/durga-puja-2/" };
const SANHOTI = { title: "Yapsody, Sanhoti Durgotsav", url: "https://sanhoti.yapsody.com/event/index/851273/Sanhoti-Durgotsav-2025" };
const TIMES_SQ = {
  title: "Global Indian, Durga Puja 2025 at Times Square",
  url: "https://www.globalindian.com/didyouknow/durga-puja-2025-will-take-place-at-times-square-in-new-york-this-is-the-festivals-second-year-at-the-venue-following-2024s-turnout-of-over-120000-attendees/",
};
const PROTHOMA = { title: "Sulekha, Prothoma Durga Puja (Hayward)", url: "https://events.sulekha.com/prothoma-durga-puja_event-in_hayward-ca_387730" };
const HOUSTON = { title: "Vedanta Society of Greater Houston, Durga Puja 2025", url: "https://www.houstonvedanta.org/event-details/durga-puja-2025" };
const ATLANTA = { title: "Sulekha, Durga Puja 2025 Alpharetta", url: "https://events.sulekha.com/durga-puja-2025_event-in_alpharetta-ga_389684" };
const MINNESOTA = { title: "East Prairie Local News, BAM Durga Puja 2025", url: "https://www.eplocalnews.org/?p=119238" };
const MELBOURNE = { title: "Eventbrite, West Melbourne Durga Utsav 2025", url: "https://www.eventbrite.com.au/e/west-melbourne-durga-utsav-2025-registration-1391144473569" };
const SINGAPORE = { title: "Tabla, Durga Puja culture and community spirit", url: "https://www.tabla.com.sg/community/events/durga-puja-culture-and-community-spirit" };

export const DURGA_PUJA_ABROAD: Article = {
  slug: "durga-puja-abroad",
  published: "2026-12-13",
  updated: "2026-12-13",
  title: l("বিদেশে দুর্গাপুজো: লন্ডন, ইউরোপ, আমেরিকা, অস্ট্রেলিয়া", "Durga Puja Abroad: UK, Europe, USA, Australia, Asia"),
  description: l(
    "লন্ডন, এডিনবরা, স্টকহলম, টরন্টো, নিউ ইয়র্ক, মেলবোর্ন, সিঙ্গাপুর: প্রবাসী বাঙালিদের দুর্গাপুজো কোথায় হয়, কারা করে, কবে, সূত্রসহ।",
    "Where Bengalis abroad celebrate Durga Puja: London, Edinburgh, Stockholm, Toronto, New York, Melbourne, Singapore. Who runs each, recent dates, sources.",
  ),
  h1: l("বিদেশে দুর্গাপুজো: কোথায়, কারা, কবে", "Durga Puja abroad: where, who and when"),
  lead: l(
    "কলকাতা বা ঢাকা থেকে দূরে থাকলেও পুজো বাদ যায় না। আমাদের ডিরেক্টরিতে বিদেশের যত পুজো সূত্রসহ আছে, সেগুলো দেশ ধরে এখানে।",
    "Living far from Kolkata or Dhaka doesn't mean missing Puja. Here are the pujas abroad in our directory, with sources, country by country.",
  ),
  icon: "🌍",
  body: [
    { kind: "h2", text: l("যুক্তরাজ্য: লন্ডন আর স্কটল্যান্ড", "United Kingdom: London and Scotland") },
    {
      kind: "p",
      text: l(
        "হ্যাম্পস্টেডের পুজোকে যুক্তরাজ্যের সবচেয়ে পুরোনো দুর্গাপুজো বলা হয়। বাঙালি ছাত্ররা ১৯৬৩-তে শুরু করেন, ১৯৬৬ থেকে হ্যাম্পস্টেড টাউন হলে। ২০২৩-এ এর ষাট বছর পূর্ণ হয়।",
        "Hampstead's puja is described as the oldest Durga Puja in the UK: Bengali students started it in 1963, and it has been at Hampstead Town Hall since 1966. It marked 60 years in 2023.",
      ),
      source: HAMPSTEAD,
    },
    {
      kind: "p",
      text: l(
        "পশ্চিম লন্ডনের হাউন্সলোতে প্রবাসী গোষ্ঠীর বড় পুজোর তালিকা ছিল ২৬–২৯ সেপ্টেম্বর ২০২৫।",
        "In west London, the Prabashi group's large community puja in Hounslow was listed for 26–29 September 2025.",
      ),
      source: HOUNSLOW,
    },
    {
      kind: "p",
      text: l(
        "বেঙ্গলি কালচারাল অ্যান্ড সোশ্যাল ক্লাবের লন্ডন দুর্গাপুজো ২০২৫-এ ২৭ সেপ্টেম্বর থেকে ১ অক্টোবর হয়েছিল।",
        "The Bengali Cultural & Social Club's London Durga Puja ran from 27 September to 1 October 2025.",
      ),
      source: BCSC,
    },
    {
      kind: "p",
      text: l(
        "এডিনবরার সাবাশ-এর দুর্গোৎসব পাঁচ দিনের, বিনা টিকিটে। কুমারী পুজো, সিঁদুর খেলা, গান-নাচ-নাটক আর বাঙালি খাবার, সব থাকে। ২০২৫-এ হয়েছিল ২৭ সেপ্টেম্বর থেকে ১ অক্টোবর।",
        "SABASH's Edinburgh Durgotsav is a free five-day festival with Kumari Puja, Sindoor Khela, music, dance, drama and Bengali food. In 2025 it ran from 27 September to 1 October.",
      ),
      source: EDINBURGH,
    },
    { kind: "h2", text: l("ইউরোপ: স্টকহলম, লুক্সেমবুর্গ, বার্লিন", "Europe: Stockholm, Luxembourg, Berlin") },
    {
      kind: "p",
      text: l(
        "স্টকহলমের বঙ্গীয় সনাতন সমাজের পুজো ২০২৫-এ সাঁইত্রিশ বছরে পড়ল; একে নর্ডিক অঞ্চলের সবচেয়ে পুরোনো দুর্গাপুজো বলা হয়। বাঙালি আর নর্ডিক সংস্কৃতির মিশেল এর বিশেষত্ব। ২০২৫-এ হয়েছিল ৩–৫ অক্টোবর, টেনস্টায়।",
        "Stockholm's Bangiya Sanatan Samaj puja reached its 37th year in 2025 and is billed as the oldest Durga Puja in the Nordic region, known for mixing Bengali and Nordic culture. In 2025 it ran 3–5 October in Tensta.",
      ),
      source: STOCKHOLM,
    },
    {
      kind: "p",
      text: l(
        "লুক্সেমবুর্গের লাক্সউৎসব স্বেচ্ছাসেবকদের চালানো ছ'দিনের পুজো; ২০২৫-এ ছিল সপ্তম বছর, ২৭ সেপ্টেম্বর থেকে ২ অক্টোবর। পুজোর সঙ্গে খাবার, নাচ-গান আর ছোটদের ওয়ার্কশপ।",
        "Luxembourg's LuxUtsav is a six-day, volunteer-run puja; 2025 was its seventh year, from 27 September to 2 October, with rituals, food, dance and music, and children's workshops.",
      ),
      source: LUX,
    },
    {
      kind: "p",
      text: l(
        "বার্লিনে বেঙ্গলি সমাজের পুজোয় ২৭ সেপ্টেম্বর ২০২৫ ছোট-বড় সবাই মিলে মহিষাসুরমর্দিনীর গল্প নাটক আর গানে বলেছিল।",
        "In Berlin, the Bengali Samaj's puja on 27 September 2025 had children and adults retell Durga's victory over Mahishasura in plays and songs.",
      ),
      source: BERLIN,
    },
    { kind: "h2", text: l("উত্তর আমেরিকা: টরন্টো থেকে ক্যালিফোর্নিয়া", "North America: Toronto to California") },
    {
      kind: "p",
      text: l(
        "টরন্টো কালীবাড়ির নিজের পাতায় ২০২৬-এর পাঁচ দিনের দুর্গা ও লক্ষ্মীপুজো ছিল ১৬–২০ অক্টোবর, মিসিসাগায়।",
        "Toronto Kalibari's own page listed a five-day Durga and Lakshmi Puja for 16–20 October 2026, in Mississauga.",
      ),
      source: TORONTO,
    },
    {
      kind: "p",
      text: l(
        "ক্যালিফোর্নিয়ার অরেঞ্জ কাউন্টিতে সংহতির দুর্গোৎসব ২০২৬-এ ৯–১১ অক্টোবর, অরেঞ্জ কোস্ট কলেজে, সঙ্গে লাইভ কনসার্ট।",
        "In Orange County, California, Sanhoti's Durgotsav ran 9–11 October 2026 at Orange Coast College, with live concerts.",
      ),
      source: SANHOTI,
    },
    {
      kind: "p",
      text: l(
        "নিউ ইয়র্কের টাইমস স্কোয়্যারে ২০২৫-এ দুর্গাপুজো হওয়ার কথা খবরে বেরিয়েছিল, ওই জায়গায় দ্বিতীয় বছর। আমরা এটা 'অপেক্ষমাণ' রেখেছি, কারণ হয়ে যাওয়ার খবর এখনও পাইনি।",
        "A report said Durga Puja would be held at New York's Times Square in 2025, its second year there. We keep it as 'pending' because we haven't found a report that it took place.",
      ),
      source: TIMES_SQ,
    },
    {
      kind: "list",
      items: [
        l("বে এরিয়া (হেওয়ার্ড): প্রথমা, ২৬ সেপ্টেম্বর ২০২৫ সন্ধ্যা; ১০৮টা পদ্মে সন্ধিপুজো", "Bay Area (Hayward): Prothoma, evening of 26 September 2025; Sandhi Puja with 108 lotuses"),
      ],
      source: PROTHOMA,
    },
    {
      kind: "list",
      items: [l("হিউস্টন: বেদান্ত সোসাইটি, ২০ সেপ্টেম্বর ২০২৫, তাঁবুর নিচে খোলা জায়গায়", "Houston: Vedanta Society, 20 September 2025, outdoors under a tent")],
      source: HOUSTON,
    },
    {
      kind: "list",
      items: [l("আটলান্টা (আলফারেটা): নন্দন, ৩–৫ অক্টোবর ২০২৫, শুক্র থেকে রবি", "Atlanta (Alpharetta): Nandan, 3–5 October 2025, Friday to Sunday")],
      source: ATLANTA,
    },
    {
      kind: "list",
      items: [l("মিনেসোটা (ইডেন প্রেইরি): বেঙ্গলি অ্যাসোসিয়েশন অফ মিনেসোটা, ২৬ সেপ্টেম্বর ২০২৫ সন্ধ্যা", "Minnesota (Eden Prairie): Bengali Association of Minnesota, evening of 26 September 2025")],
      source: MINNESOTA,
    },
    { kind: "h2", text: l("অস্ট্রেলিয়া আর এশিয়া", "Australia and Asia") },
    {
      kind: "p",
      text: l(
        "মেলবোর্নের পশ্চিমে বঙ্গসাথীর দু'দিনের দুর্গা উৎসব হয়েছিল ২০–২১ সেপ্টেম্বর ২০২৫ (শনি-রবি), একটা ইনডোর স্পোর্টস কমপ্লেক্সে।",
        "In Melbourne's west, Bongosathi's two-day Durga Utsav ran 20–21 September 2025 (Saturday and Sunday) at an indoor sports complex.",
      ),
      source: MELBOURNE,
    },
    {
      kind: "p",
      text: l(
        "সিঙ্গাপুরে বেঙ্গলি অ্যাসোসিয়েশনের ছ'দিনের পুজো ২৭ সেপ্টেম্বর থেকে ২ অক্টোবর ২০২৫, ফারার পার্কের কাছে বিশেষ করে বানানো প্যান্ডেলে।",
        "In Singapore, the Bengali Association's six-day puja ran 27 September to 2 October 2025 in a purpose-built marquee near Farrer Park.",
      ),
      source: SINGAPORE,
    },
    { kind: "h2", text: l("২০২৭-এর জন্য কী মনে রাখবে", "What to keep in mind for 2027") },
    {
      kind: "p",
      text: l(
        "দ্রিক পঞ্চাঙ্গ অনুযায়ী ২০২৭-এ ষষ্ঠী মঙ্গলবার ৫ অক্টোবর, বিজয়া দশমী রবিবার ১০ অক্টোবর। প্রবাসী পুজো কমিটি নিজেদের দিন নিজেরা ঠিক করে, তাই তারিখ ওদের ঘোষণা থেকেই নাও।",
        "By Drik Panchang, Shashthi in 2027 is Tuesday 5 October and Vijaya Dashami Sunday 10 October. Committees abroad set their own days, so take dates from their own announcements.",
      ),
      source: DRIK,
    },
    {
      kind: "list",
      items: [
        l("ওপরের অনেক পুজো সপ্তাহান্তে বা সন্ধ্যায়, তিথির দিনের সঙ্গে না-ও মিলতে পারে।", "Several of the pujas above fell on a weekend or an evening, not necessarily on the tithi days."),
        l("কিছু পুজোয় আগে থেকে রেজিস্ট্রেশন বা টিকিট লাগে (ইভেন্টব্রাইট, ইয়াপসোডির মতো সাইটে লিস্টিং থাকে)।", "Some need registration or a ticket in advance (several are listed on sites like Eventbrite or Yapsody)."),
        l("তোমার শহরের পুজো তালিকায় না থাকলে 'প্যান্ডেল যোগ করো' পাতা থেকে সূত্রসহ পাঠাও।", "If your city's puja is missing, send it with a source from the 'Add a pandal' page."),
      ],
    },
  ],
  faq: [
    {
      q: l("যুক্তরাজ্যের সবচেয়ে পুরোনো দুর্গাপুজো কোনটা?", "What is the oldest Durga Puja in the UK?"),
      a: l(
        "হ্যাম্পস্টেডের পুজোকে সবচেয়ে পুরোনো বলা হয়: ১৯৬৩-তে বাঙালি ছাত্ররা শুরু করেন, ১৯৬৬ থেকে হ্যাম্পস্টেড টাউন হলে।",
        "Hampstead's puja is described as the oldest: Bengali students started it in 1963, and it has been at Hampstead Town Hall since 1966.",
      ),
    },
    {
      q: l("বিদেশের পুজো কি কলকাতার একই দিনে হয়?", "Do pujas abroad happen on the same days as in Kolkata?"),
      a: l(
        "সবসময় নয়। অনেক কমিটি সপ্তাহান্তে বা সন্ধ্যায় পুজো রাখে, যেমন ২০২৫-এ হিউস্টন আর মেলবোর্নের পুজো ২০ সেপ্টেম্বর শনিবার ছিল। নিজের শহরের কমিটির ঘোষণা দেখে নাও।",
        "Not always. Many committees hold theirs on weekends or evenings; in 2025, for example, Houston's and Melbourne's began on Saturday 20 September. Check your local committee's announcement.",
      ),
    },
    {
      q: l("নর্ডিক দেশে সবচেয়ে পুরোনো দুর্গাপুজো কোথায়?", "Where is the oldest Durga Puja in the Nordic countries?"),
      a: l(
        "স্টকহলমের বঙ্গীয় সনাতন সমাজের পুজো, ২০২৫-এ যার সাঁইত্রিশ বছর হলো।",
        "Bangiya Sanatan Samaj in Stockholm, which reached its 37th year in 2025.",
      ),
    },
    {
      q: l("দুর্গাপুজো ২০২৭ কবে?", "When is Durga Puja 2027?"),
      a: l(
        "দ্রিক পঞ্চাঙ্গ অনুযায়ী ষষ্ঠী মঙ্গলবার ৫ অক্টোবর থেকে বিজয়া দশমী রবিবার ১০ অক্টোবর ২০২৭।",
        "By Drik Panchang, Shashthi on Tuesday 5 October to Vijaya Dashami on Sunday 10 October 2027.",
      ),
    },
  ],
  related: [
    { href: "/puja/abroad", label: l("বিদেশের সব পুজো, ম্যাপে", "All pujas abroad on a map") },
    { href: "/durga-puja-2027", label: l("দুর্গাপুজো ২০২৭: কবে কোন দিন", "Durga Puja 2027: which day is which") },
    { href: "/puja/hampstead-london-durga-puja", label: l("হ্যাম্পস্টেড দুর্গাপুজো, লন্ডন", "Hampstead Durga Puja, London") },
    { href: "/add-pandal", label: l("তোমার শহরের পুজো যোগ করো", "Add your city's puja") },
    { href: "/blog/durga-puja-unesco-heritage", label: l("ইউনেস্কোর তালিকায় দুর্গাপুজো", "Durga Puja on the UNESCO list") },
  ],
  sources: [HAMPSTEAD, HOUNSLOW, BCSC, EDINBURGH, STOCKHOLM, LUX, BERLIN, TORONTO, SANHOTI, TIMES_SQ, PROTHOMA, HOUSTON, ATLANTA, MINNESOTA, MELBOURNE, SINGAPORE, DRIK],
};
