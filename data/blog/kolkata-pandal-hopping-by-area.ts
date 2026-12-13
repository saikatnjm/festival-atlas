// Blog: Kolkata pandal hopping by area. Every pandal, area and theme is copied from our own directory
// (data/pandals/entries.json, each entry's own sources, last verified Oct 2026); the north/south/central/east
// grouping is the one the route maker uses (data/local/routes.ts STOP_META). Durga Puja 2027 days from
// data/festivals/durga-2027.ts (Drik Panchang, fetched 31 Oct 2026). AGENTS.md rule 1.

import type { Article } from "./types";
import type { L } from "@/lib/i18n";

const l = (bn: string, en: string): L => ({ bn, en });

const DRIK = {
  title: "Drik Panchang, Durga Puja 2027 calendar (Kolkata)",
  url: "https://www.drikpanchang.com/navratri/durga-puja/durga-puja-calendar.html?year=2027&geoname-id=1275004",
};
const FED26 = {
  title: "The Federal, Kolkata Durga Puja 2026 top 10 theme pandals (7 Oct 2026)",
  url: "https://thefederal.com/category/features/top-10-theme-pandals-kolkata-durga-puja-2026-258758",
};
const FED25 = {
  title: "The Federal, Kolkata Durga Puja 2025 top 10 theme pandals (15 Sep 2025)",
  url: "https://thefederal.com/category/features/kolkata-durga-puja-top-10-theme-pandals-2025-must-visit-206759",
};
const FED25_PHOTOS = {
  title: "The Federal, 10 best Kolkata Durga Puja 2025 theme pandals in photos (29 Sep 2025)",
  url: "https://thefederal.com/category/features/theyyam-op-sindoor-sholay-10-best-kolkata-durga-puja-2025-theme-pandals-in-photos-209077",
};
const CURLY = {
  title: "Curly Tales, Durga Puja 2025 unique pandals in Kolkata",
  url: "https://curlytales.com/india/experiences/durga-puja-unique-pandals-in-kolkata-with-themes-that-will-make-you-think/amp/",
};
const HOMEGROWN = {
  title: "Homegrown, the ultimate Durga Pujo 2025 guide to Kolkata",
  url: "https://homegrown.co.in/homegrown-explore/the-ultimate-durga-pujo-2025-guide-to-kolkata-best-pandals-street-food-festive-hangouts",
};
const T2_HATIBAGAN = {
  title: "The Telegraph T2, Puja Premier League 2025 at Hatibagan Sarbojanin",
  url: "https://t2online.in/events/events-1/sauraseni-maitra-visits-hatibagan-sarbojanin-durgotsav-for-the-telegraph-puja-premier-league-2025/2001327",
};
const ANI_BEHALA = {
  title: "The Daily Guardian (ANI), Behala Nutan Dal recreates Shibani Dham (2025)",
  url: "https://thedailyguardian.com/glamorama/bollywood/durga-puja-2025-behala-nutan-dal-recreates-shibani-dham-theme20250927174630-666368/",
};
const ASIANET = {
  title: "Asianet Newsable, Durga Puja 2025: 10 famous Kolkata pandals (27 Sep 2025)",
  url: "https://newsable.asianetnews.com/gallery/lifestyle/durga-puja-2025-check-out-10-kolkata-famous-puja-pandals-pdwm8e3",
};

export const KOLKATA_PANDAL_HOPPING: Article = {
  slug: "kolkata-pandal-hopping-by-area",
  published: "2026-12-13",
  updated: "2026-12-13",
  title: l("কলকাতায় প্যান্ডেল হপিং: উত্তর, দক্ষিণ, মধ্য কলকাতা", "Kolkata Pandal Hopping by Area: North, South, Central"),
  description: l(
    "কলকাতার নামী দুর্গাপুজো প্যান্ডেল এলাকা ধরে: উত্তর, দক্ষিণ, মধ্য আর পূর্ব কলকাতা, প্রতিটার সাম্প্রতিক থিম, সূত্রসহ, আর এক সন্ধ্যায় ঘোরার টিপস।",
    "Kolkata's best-known Durga Puja pandals grouped by area (north, south, central, east), with each one's latest sourced theme and tips for one evening at a time.",
  ),
  h1: l("কলকাতায় প্যান্ডেল হপিং: এলাকা ধরে গাইড", "Kolkata pandal hopping: a guide by area"),
  lead: l(
    "এক রাতে পুরো কলকাতা হয় না। তাই আমাদের প্যান্ডেল ডিরেক্টরি থেকে নামী পুজোগুলো এলাকা ধরে সাজানো হলো, যাতে প্রতি সন্ধ্যায় একটা অঞ্চল ধরে ঘুরতে পারো।",
    "You can't do all of Kolkata in one night. So here are the well-known pujas from our pandal directory, grouped by area, so each evening can cover one part of the city.",
  ),
  icon: "🗺️",
  body: [
    { kind: "h2", text: l("দুর্গাপুজো ২০২৭ কবে", "When is Durga Puja 2027") },
    {
      kind: "p",
      text: l(
        "দ্রিক পঞ্চাঙ্গ অনুযায়ী ২০২৭-এ ষষ্ঠী মঙ্গলবার ৫ অক্টোবর, সপ্তমী ৬, অষ্টমী ৭, নবমী ৯ আর বিজয়া দশমী রবিবার ১০ অক্টোবর। মহালয়া বুধবার ২৯ সেপ্টেম্বর।",
        "By Drik Panchang, Shashthi in 2027 falls on Tuesday 5 October, Saptami on the 6th, Ashtami on the 7th, Navami on the 9th and Vijaya Dashami on Sunday 10 October. Mahalaya is Wednesday 29 September.",
      ),
      source: DRIK,
    },
    {
      kind: "tip",
      text: l(
        "নিচের থিমগুলো ২০২৫ বা ২০২৬-এর, যেটা খবরে পাওয়া গেছে। প্রতি বছর থিম বদলায়; ২০২৭-এর থিম কোনো তারিখসহ খবরে বেরোলে প্রতিটা প্যান্ডেলের পাতায় যোগ হবে।",
        "The themes below are from 2025 or 2026, whichever a report named. Themes change every year; 2027 themes go on each pandal's page once a dated report names them.",
      ),
    },
    { kind: "h2", text: l("উত্তর কলকাতা: কুমোরটুলি থেকে দমদম", "North Kolkata: Kumartuli to Dum Dum") },
    {
      kind: "p",
      text: l(
        "উত্তরে পুরোনো পাড়ার পুজো আর থিম-পুজো পাশাপাশি। ২০২৬-এ দ্য ফেডারেলের সেরা দশ থিম-প্যান্ডেলের তালিকায় উত্তরের চারটে ছিল:",
        "The north mixes old neighbourhood pujas with theme pandals. Four northern pujas were on The Federal's 2026 top-ten theme list:",
      ),
      source: FED26,
    },
    {
      kind: "list",
      items: [
        l("কুমোরটুলি পার্ক সর্বজনীন: গঙ্গার যাত্রা, গঙ্গোত্রী থেকে সাগর", "Kumartuli Park Sarbojanin: the Ganga's journey from Gangotri to the sea"),
        l("জগৎ মুখার্জি পার্ক (শোভাবাজার): উদয়শঙ্করকে শ্রদ্ধা", "Jagat Mukherjee Park (Sovabazar): a tribute to Uday Shankar"),
        l("চোরবাগান সর্বজনীন: অকালবোধন", "Chorebagan Sarbojanin: Akal Bodhon"),
        l("চালতাবাগান লোহাপট্টি (মানিকতলা): নিশান, রামনামী সমাজ", "Chaltabagan Lohapatty (Manicktala): Nishan, on the Ramnami Samaj"),
      ],
      source: FED26,
    },
    {
      kind: "list",
      items: [
        l("চালতাবাগান সর্বজনীন (মেছুয়াবাজার): বাংলা ভাষা ও মাতৃভাষা", "Chaltabagan Sarbojanin (Machuabazar): Bengali language and mother tongues"),
        l("টালা প্রত্যয়: বীজ অঙ্গন, কৃষি আর প্রকৃতি", "Tala Prattoy: Beej Angan, on agriculture and nature"),
        l("দমদম পার্ক তরুণ সংঘ: ব্যোমকেশ বক্সীর কমিক স্ট্রিপ", "Dum Dum Park Tarun Sangha: a Byomkesh Bakshi comic strip"),
        l("কাশী বোস লেন (দর্জিপাড়া): Pakhdondi", "Kashi Bose Lane (Darjipara): Pakhdondi"),
        l("দক্ষিণদাঁড়ি ইয়ুথ (দক্ষিণ দমদম): দহন", "Dakshindari Youth (South Dum Dum): Dahan"),
      ],
      source: CURLY,
    },
    {
      kind: "p",
      text: l(
        "২০২৫-এ হাতিবাগান সর্বজনীনের থিম ছিল 'Atho Ghat Kotha'।",
        "In 2025 Hatibagan Sarbojanin's theme was 'Atho Ghat Kotha'.",
      ),
      source: T2_HATIBAGAN,
    },
    {
      kind: "p",
      text: l(
        "লালাবাগান নবাঙ্কুর ২০২৫-এ 'কারাগার' থিমে দ্য ফেডারেলের সেরা দশ থিম-প্যান্ডেলে ছিল।",
        "Lalabagan Nabankur made The Federal's 2025 top-ten theme list with 'Karagar' (jail).",
      ),
      source: FED25,
    },
    {
      kind: "p",
      text: l(
        "সিমলা স্পোর্টিং ক্লাব ২০২৫-এ 'শোলে'-র পঞ্চাশ বছর নিয়ে প্যান্ডেল করেছিল।",
        "Simla Sporting Club built its 2025 pandal around fifty years of the film Sholay.",
      ),
      source: FED25_PHOTOS,
    },
    { kind: "h2", text: l("মধ্য কলকাতা: কলেজ স্কোয়্যার থেকে বউবাজার", "Central Kolkata: College Square to Bowbazar") },
    {
      kind: "list",
      items: [
        l("সন্তোষ মিত্র স্কোয়্যার (বউবাজার, লেবুতলা পার্ক), ২০২৬: 'বন্দে মাতরম'-এর ১৫০ বছর", "Santosh Mitra Square (Bowbazar, Lebutala Park), 2026: 150 years of 'Vande Mataram'"),
      ],
      source: FED26,
    },
    {
      kind: "list",
      items: [l("কলেজ স্কোয়্যার সর্বজনীন, ২০২৫: আঙ্কোর ভাট", "College Square Sarbojanin, 2025: Angkor Wat")],
      source: FED25,
    },
    {
      kind: "list",
      items: [l("মহম্মদ আলি পার্ক, ২০২৫: শক্তি সাগর", "Mohammad Ali Park, 2025: Shakti Sagar")],
      source: FED25_PHOTOS,
    },
    {
      kind: "tip",
      text: l(
        "মধ্য কলকাতার এই তিনটে পুজো উত্তর বা দক্ষিণ, যেকোনো দিকের রাতের সঙ্গে জুড়ে নেওয়া যায়।",
        "These three central pujas can be added to either a north or a south night.",
      ),
    },
    { kind: "h2", text: l("দক্ষিণ কলকাতা: বালিগঞ্জ, কালীঘাট, বেহালা", "South Kolkata: Ballygunge, Kalighat, Behala") },
    {
      kind: "list",
      items: [
        l("একডালিয়া এভারগ্রিন (বালিগঞ্জ): সোমনাথ মন্দির", "Ekdalia Evergreen (Ballygunge): Somnath Temple"),
        l("বালিগঞ্জ সমাজ সেবী সংঘ: মহাপুজোয় মহানায়ক, উত্তমকুমারের জন্মশতবর্ষ", "Ballygunge Samaj Sebi Sangha: Mahapujay Mahanayak, for Uttam Kumar's centenary"),
        l("শিবমন্দির সর্বজনীন (রবীন্দ্র সরোবরের কাছে): পরব, রাজস্থানের গণগৌর", "Shibmandir Sarbojanin (near Rabindra Sarobar): Porob, Rajasthan's Gangaur festival"),
        l("আলিপুর সর্বজনীন: রামায়ণ, অ্যান এপিক ওভেন ইন টাইম", "Alipore Sarbojanin: Ramayana, An Epic Woven in Time"),
      ],
      source: FED26,
    },
    {
      kind: "list",
      items: [
        l("সমাজসেবী সংঘ (লেক টেরেস, কালীঘাট): পথের পাঁচালী", "Samajsebi Sangha (Lake Terrace, Kalighat): Pather Panchali"),
        l("সুরুচি সংঘ (নিউ আলিপুর): আহুতি", "Suruchi Sangha (New Alipore): Ahuti"),
        l("হরিদেবপুর ৪১ পল্লি: সোপান", "Haridevpur 41 Pally: Sopan"),
      ],
      source: CURLY,
    },
    {
      kind: "list",
      items: [
        l("হিন্দুস্থান পার্ক (ঢাকুরিয়া): লোকজ, গ্রামবাংলা আর লোকঐতিহ্য", "Hindusthan Park (Dhakuria): Lokoj, rural Bengal and folk traditions"),
        l("বড়িশা ক্লাব (সখের বাজার): শূন্য পৃথিবী", "Barisha Club (Sakher Bazar): Shunno Prithibi"),
      ],
      source: HOMEGROWN,
    },
    {
      kind: "p",
      text: l(
        "২০২৫-এ ৬৬ পল্লির থিম ছিল কেরলের থেয়্যাম নিয়ে 'শক্তিরূপা'; আর ৬৪ পল্লি (রাসবিহারী মোড়ের কাছে) বানিয়েছিল মহীশূরের চামুণ্ডেশ্বরী মন্দির।",
        "In 2025, 66 Pally's theme was 'Shaktirupa', on Kerala's Theyyam, and 64 Pally (near Rashbehari crossing) recreated Mysuru's Chamundeshwari temple.",
      ),
      source: FED25_PHOTOS,
    },
    {
      kind: "p",
      text: l(
        "বেহালা নূতন দল ২০২৫-এ 'শিবানী ধাম' থিমে প্যান্ডেল করেছিল।",
        "Behala Nutan Dal built a 'Shibani Dham' pandal in 2025.",
      ),
      source: ANI_BEHALA,
    },
    {
      kind: "p",
      text: l(
        "এশিয়ানেট নিউজেবলের ২০২৫-এর কলকাতার নামী পুজোর তালিকায় দক্ষিণের এই তিনটে ছিল:",
        "Asianet Newsable's 2025 list of Kolkata's famous pujas included these three in the south:",
      ),
      source: ASIANET,
    },
    {
      kind: "list",
      items: [
        l("দেশপ্রিয় পার্ক (রাসবিহারী অ্যাভিনিউ)", "Deshapriya Park (Rashbehari Avenue)"),
        l("সিংঘি পার্ক (বালিগঞ্জ)", "Singhi Park (Ballygunge)"),
        l("ত্রিধারা সম্মিলনী (কালীঘাট)", "Tridhara Sammilani (Kalighat)"),
      ],
      source: ASIANET,
    },
    { kind: "h2", text: l("পূর্ব দিক: লেক টাউন আর বেলেঘাটা", "The east: Lake Town and Beleghata") },
    {
      kind: "list",
      items: [l("শ্রীভূমি স্পোর্টিং ক্লাব (লেক টাউন), ২০২৬: জয়পুরের হাওয়া মহল", "Sreebhumi Sporting Club (Lake Town), 2026: Jaipur's Hawa Mahal")],
      source: FED26,
    },
    {
      kind: "list",
      items: [
        l("বেলেঘাটা ৩৩ পল্লি, ২০২৫: অন্ন, বস্ত্র ও বাসস্থান", "Beliaghata 33 Palli, 2025: food, clothing and shelter"),
        l("রাজডাঙা নব উদয় সংঘ (ইস্ট কলকাতা টাউনশিপ), ২০২৫: প্রশ্ন", "Rajdanga Naba Uday Sangha (East Kolkata Township), 2025: Proshno"),
      ],
      source: CURLY,
    },
    { kind: "h2", text: l("এক সন্ধ্যায় এক অঞ্চল: কীভাবে সাজাবে", "One area per evening: how to plan") },
    {
      kind: "list",
      items: [
        l("এক রাতে উত্তর আর দক্ষিণ দুটোই ধরতে গেলে বেশির ভাগ সময় রাস্তায় যায়। এক সন্ধ্যায় একটা অঞ্চল বেছে নাও।", "Trying to do north and south in one night means most of it goes on the road. Pick one area per evening."),
        l("কাছাকাছি পুজোগুলো পরপর রাখো, আর মাঝে খাওয়ার বিরতি।", "Keep nearby pujas next to each other, with a food break in between."),
        l("প্রতিটা প্যান্ডেলের পাতায় ম্যাপ আর 'পথ দেখাও' বোতাম আছে; লোকেশন এলাকা-স্তরের, তাই শেষটুকু স্থানীয়দের জিজ্ঞেস করে নিও।", "Each pandal's page has a map and a 'Get directions' button; pins are area-level, so ask locally for the last stretch."),
        l("আমাদের রুট মেকারে শুরুর পাড়া, মেজাজ আর সময় বেছে দিলে একটা ক্রমিক রুট বানিয়ে দেয়।", "Our route maker builds an ordered route from your starting neighbourhood, mood and time of night."),
      ],
    },
  ],
  faq: [
    {
      q: l("দুর্গাপুজো ২০২৭ কবে?", "When is Durga Puja 2027?"),
      a: l(
        "দ্রিক পঞ্চাঙ্গ অনুযায়ী ষষ্ঠী মঙ্গলবার ৫ অক্টোবর থেকে বিজয়া দশমী রবিবার ১০ অক্টোবর ২০২৭। মহালয়া বুধবার ২৯ সেপ্টেম্বর।",
        "By Drik Panchang, from Shashthi on Tuesday 5 October to Vijaya Dashami on Sunday 10 October 2027. Mahalaya is Wednesday 29 September.",
      ),
    },
    {
      q: l("এক রাতে উত্তর আর দক্ষিণ কলকাতা দুটোই দেখা যায়?", "Can I see north and south Kolkata in one night?"),
      a: l(
        "যায়, তবে বেশির ভাগ সময় যাতায়াতে যাবে। এক সন্ধ্যায় একটা অঞ্চল ধরলে বেশি প্যান্ডেল দেখা হয়; মধ্য কলকাতার পুজোগুলো যেকোনো রাতের সঙ্গে জুড়ে নিতে পারো।",
        "You can, but most of the night goes on travel. One area per evening shows you more pandals; the central pujas fit into either night.",
      ),
    },
    {
      q: l("২০২৭-এর থিম কি বেরিয়েছে?", "Are the 2027 themes out?"),
      a: l(
        "এখনও না (ডিসেম্বর ২০২৬)। এই লেখার থিমগুলো ২০২৫ বা ২০২৬-এর। কোনো তারিখসহ খবরে ২০২৭-এর থিম বেরোলে প্যান্ডেলের পাতায় যোগ হবে।",
        "Not yet (December 2026). The themes here are from 2025 or 2026. When a dated report names a 2027 theme, it goes on that pandal's page.",
      ),
    },
    {
      q: l("ম্যাপের লোকেশন কতটা ঠিক?", "How exact are the map pins?"),
      a: l(
        "বেশির ভাগ পিন এলাকা-স্তরের, মানে পাড়াটা ঠিক, দরজাটা নয়। প্যান্ডেলের পাতায় প্রতিটা পিনের সূত্র লেখা আছে।",
        "Most pins are area-level: the neighbourhood is right, not the exact gate. Each pandal's page names the source of its pin.",
      ),
    },
  ],
  related: [
    { href: "/puja/kolkata", label: l("কলকাতার সব প্যান্ডেল, ম্যাপে", "All Kolkata pandals on a map") },
    { href: "/local", label: l("রুট মেকার: নিজের প্যান্ডেল-রুট বানাও", "Route maker: build your pandal route") },
    { href: "/durga-puja-2027", label: l("দুর্গাপুজো ২০২৭: কবে কোন দিন", "Durga Puja 2027: which day is which") },
    { href: "/puja/kumartuli-park", label: l("কুমোরটুলি পার্ক সর্বজনীন", "Kumartuli Park Sarbojanin") },
    { href: "/blog/kumartuli-idol-makers-kolkata", label: l("কুমোরটুলি: প্রতিমার পাড়া", "Kumartuli: the idol-makers' quarter") },
  ],
  sources: [DRIK, FED26, FED25, FED25_PHOTOS, CURLY, HOMEGROWN, T2_HATIBAGAN, ANI_BEHALA, ASIANET],
};
