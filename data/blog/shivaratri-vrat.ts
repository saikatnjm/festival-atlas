// Blog: Maha Shivaratri vrat rules in Bengali homes. Facts from Wikipedia "Sivaratri", Prothom Alo (15 Feb 2026), Bangalinet, DekhoPanchang,
// eBanglaLibrary (idiom) and Wikipedia "Tarakeswar", fetched 12 Dec 2026 (AGENTS.md rule 1). No date is stated; see /shivratri-2027.

import type { Article } from "./types";
import type { L } from "@/lib/i18n";

const l = (bn: string, en: string): L => ({ bn, en });

const WIKI = { title: "Wikipedia, Sivaratri (Maha Shivaratri)", url: "https://en.wikipedia.org/wiki/Sivaratri" };
const PROTHOM = { title: "Prothom Alo, শিবরাত্রি: অন্তর্জাগরণের এক মহামিলনোৎসব", url: "https://www.prothomalo.com/religion/hindu/duljodgyju" };
const BANGALINET = { title: "Bangalinet, Shivratri", url: "https://bangalinet.com/shivratri.htm" };
const DEKHO = { title: "DekhoPanchang, শিবরাত্রি ব্রত কথা", url: "https://dekhopanchang.com/bn/vrat-katha/shivratri" };
const EBL = {
  title: "eBanglaLibrary, শিবরাত্রির সলতে",
  url: "https://www.ebanglalibrary.com/171362/%e0%a6%b6%e0%a6%bf%e0%a6%ac%e0%a6%b0%e0%a6%be%e0%a6%a4%e0%a7%8d%e0%a6%b0%e0%a6%bf%e0%a6%b0-%e0%a6%b8%e0%a6%b2%e0%a6%a4%e0%a7%87/",
};
const WIKI_TARAK = { title: "Wikipedia, Tarakeswar", url: "https://en.wikipedia.org/wiki/Tarakeswar" };

export const SHIVARATRI_VRAT: Article = {
  slug: "shivaratri-vrat-rules",
  published: "2026-12-12",
  updated: "2026-12-12",
  title: l("শিবরাত্রি ব্রত নিয়ম: উপবাস, পূজা আর পারণ", "Shivratri Vrat Rules: Fasting, Puja and Breaking the Fast"),
  description: l(
    "শিবরাত্রি ব্রত নিয়ম সহজ ভাষায়: উপবাস, রাত জাগা, চার প্রহরের পূজা, শিবলিঙ্গে জল-দুধ-বেলপাতা, পারণ আর সলতের মানে।",
    "Shivratri vrat rules in plain words: fasting, night vigil, four-prahar puja, water, milk and bel leaves, parana, and the idiom shibratrir solte.",
  ),
  h1: l("শিবরাত্রি ব্রতের নিয়ম", "Shivaratri vrat rules"),
  lead: l(
    "বাঙালি বাড়িতে শিবরাত্রি মানে সারাদিন উপবাস, রাত জাগা আর শিবলিঙ্গে জল-দুধ-বেলপাতা। নিয়মগুলো এক জায়গায় সাজিয়ে দিলাম।",
    "In Bengali homes Shivaratri means a day of fasting, a night awake, and water, milk and bel leaves for the linga. Here are the rules in one place.",
  ),
  icon: "🔱",
  body: [
    { kind: "h2", text: l("শিবরাত্রি কী", "What is Shivaratri") },
    {
      kind: "p",
      text: l(
        "শিবরাত্রি পড়ে কৃষ্ণপক্ষের চতুর্দশী তিথিতে, ফেব্রুয়ারি-মার্চের মধ্যে। মাঘ বা ফাল্গুন, কোন মাসের নামে ধরা হবে সেটা পঞ্জিকার হিসাবের ওপর নির্ভর করে।",
        "Shivaratri falls on the fourteenth lunar day of the waning fortnight, between February and March. Whether it is counted in Magha or Phalguna depends on the calendar system.",
      ),
      source: WIKI,
    },
    {
      kind: "p",
      text: l(
        "প্রথম আলোর লেখা অনুযায়ী বাংলার হিন্দুরা ফাল্গুনের কৃষ্ণা ত্রয়োদশী আর চতুর্দশী তিথিকে এই উৎসবের জন্য সবচেয়ে পবিত্র মনে করেন। দুটো কাহিনি চালু আছে: এই দিনে শিব প্রথম লিঙ্গরূপে প্রকাশ পান, আর এই দিনেই শিব-পার্বতীর বিয়ে হয়।",
        "Prothom Alo writes that Bengali Hindus treat the Krishna trayodashi and chaturdashi of Falgun as the most sacred time for this festival. Two stories are told: Shiva first appeared as a linga on this day, and Shiva and Parvati were married on this day.",
      ),
      source: PROTHOM,
    },
    { kind: "h2", text: l("শিবরাত্রি কবে", "When is Shivaratri") },
    {
      kind: "p",
      text: l(
        "পঞ্জিকা আর অঞ্চলভেদে তারিখ আর সময় বদলায়, তাই এখানে আমরা তারিখ লিখছি না। কলকাতা আর ঢাকার জন্য তিথি, নিশিত কাল, চার প্রহর আর পারণের সময় আমাদের শিবরাত্রি ২০২৭ পাতায় আছে।",
        "Dates and times shift with the panjika and the region, so we do not print one here. Our Shivratri 2027 page has the tithi, Nishita kaal, four prahars and parana times for Kolkata and Dhaka.",
      ),
    },
    { kind: "h2", text: l("শিবরাত্রি ব্রত নিয়ম: উপবাস", "Shivratri vrat rules: the fast") },
    {
      kind: "p",
      text: l(
        "পুজো আর নৈবেদ্য দেওয়ার আগে ভক্তরা কিছু খান না। কেউ নির্জলা উপবাস করেন, কেউ মাংস ছেড়ে শুধু ফল আর দুধ খান। বাংলায় সারাদিনের উপবাসই চালু রীতি।",
        "Devotees do not eat until they have worshipped and made offerings. Some keep a waterless fast, others avoid meat and take only fruit and milk. In Bengal the usual practice is to fast through the day.",
      ),
      source: WIKI,
    },
    { kind: "h2", text: l("শিবরাত্রিতে কী খাওয়া যায়", "What can you eat on Shivaratri") },
    {
      kind: "list",
      items: [
        l("ফল আর দুধ", "Fruit and milk"),
        l("সাধারণ নুনের বদলে সৈন্ধব লবণ", "Rock salt (sendha namak) instead of iodised salt"),
        l("দানাশস্য আর ডাল এড়িয়ে চলা ভালো", "Grains and pulses are discouraged"),
        l("পেঁয়াজ, রসুন আর মদ বাদ", "No onion, garlic or alcohol"),
      ],
      source: WIKI,
    },
    {
      kind: "p",
      text: l(
        "কোন ফলাহার ঠিক চলে, তা নিয়ে সব সূত্র একমত নয়। পরিবারের নিয়ম বা পুরোহিতের কথাই শেষ কথা।",
        "Sources do not agree on exactly which fruit foods are fine. Your family's custom or your priest's word settles it.",
      ),
    },
    { kind: "h2", text: l("রাত জাগা আর চার প্রহরের পূজা", "Night vigil and the four-prahar puja") },
    {
      kind: "p",
      text: l(
        "নিষ্ঠাবান ভক্তরা গোটা রাত জেগে থাকেন। মন্দিরে রাতকে চার প্রহরে ভাগ করা হয়, প্রতি প্রহরে আলাদা পূজা আর মন্ত্রগান চলে। কোথাও কীর্তন আর স্তবগান হয়, শিবমন্দিরের চারপাশে মেলা বসে।",
        "Devoted worshippers stay awake all night. Temples split the night into four prahars, each with its own worship and chanting. In some places there is kirtan and hymn-singing, and fairs gather around Shiva temples.",
      ),
      source: WIKI,
    },
    {
      kind: "p",
      text: l(
        "একটি পঞ্জিকা-সাইট অনুযায়ী চার প্রহরে পর পর দুধ, দই, ঘি আর মধু দিয়ে অভিষেক হয়। সারা রাত বেলপাতা, সাদা ফুল, ভস্ম আর ধুতুরা দেওয়া হয় আর \"ওঁ নমঃ শিবায়\" জপ চলে।",
        "One panchang site says the four prahars take an abhishek of milk, curd, ghee and honey in turn, with bel leaves, white flowers, ash and dhatura offered through the night and Om Namah Shivaya chanted.",
      ),
      source: DEKHO,
    },
    { kind: "h2", text: l("শিবলিঙ্গে জল, দুধ আর বেলপাতা", "Water, milk and bel leaves on the linga") },
    {
      kind: "p",
      text: l(
        "সন্ধ্যার পর ভক্তরা \"ওঁ নমঃ শিবায়\" বলতে বলতে শিবলিঙ্গে জল, দুধ আর বেলপাতা দেন। গৌরীপট্ট আর লিঙ্গে ঢেলে দেওয়া হয় জল বা দুধ।",
        "After sunset devotees offer water, milk and bel leaves to the linga while chanting Om Namah Shivaya. Water or milk is poured over the base and the linga.",
      ),
      source: PROTHOM,
    },
    {
      kind: "p",
      text: l(
        "অভিষেকে দই, মধু আর ঘিও লাগে। নারকেলের জল সাধারণত এড়ানো হয়। বেলপাতাই সবচেয়ে চেনা পাতা।",
        "Yogurt, honey and ghee are also used for the abhisheka. Coconut water is generally avoided. Bel is the most common leaf offered.",
      ),
      source: WIKI,
    },
    { kind: "h2", text: l("অবিবাহিত মেয়েদের শিবরাত্রি", "Unmarried girls and Shivaratri") },
    {
      kind: "p",
      text: l(
        "প্রথম আলোর লেখায় আছে, অবিবাহিত মেয়েরা শিবলিঙ্গে জল বা দুধ ঢেলে শিবের মতো স্বামী চেয়ে প্রার্থনা করে। বাংলানেটের পাতাও বলছে, বিবাহিতা আর অবিবাহিতা দুই দলই পূজা করেন, কারণ পার্বতী সুখী দাম্পত্যের দাত্রী।",
        "Prothom Alo says unmarried girls pour water or milk on the linga and pray for a husband like Shiva. Bangalinet likewise says both married women and unmarried girls worship, since Parvati is seen as the giver of a happy married life.",
      ),
      source: PROTHOM,
    },
    { kind: "h2", text: l("শিবরাত্রির সলতে অর্থ", "What does shibratrir solte mean") },
    {
      kind: "p",
      text: l(
        "বাংলা বাগধারায় \"শিবরাত্রির সলতে\" মানে একমাত্র সন্তান বা বংশের শেষ বংশধর। যে পাতা থেকে অর্থটা নিয়েছি, তাতে বাগধারাটার উৎস লেখা নেই, তাই কেন এই নাম, সে নিয়ে আমরা কিছু বলছি না।",
        "In Bengali the idiom \"shibratrir solte\" means an only child or the last surviving heir of a family. The page we used does not give its origin, so we do not guess why it is called that.",
      ),
      source: EBL,
    },
    { kind: "h2", text: l("তারকেশ্বর তীর্থ", "Tarakeswar pilgrimage") },
    {
      kind: "p",
      text: l(
        "হুগলির তারকেশ্বর কলকাতা থেকে প্রায় ৫৮ কিলোমিটার দূরে; সেখানকার তারকনাথ মন্দির শিবের, আর স্বয়ম্ভু লিঙ্গ রয়েছে বলে ধরা হয়। মন্দিরের শিবরাত্রির অনুষ্ঠান নিয়ে আমরা কোনও সূত্র পাইনি।",
        "Tarakeswar in Hooghly is about 58 km from Kolkata, and its Taraknath temple is a Shiva shrine with a swayambhu linga. We found no source on the temple's Shivaratri programme.",
      ),
      source: WIKI_TARAK,
    },
    { kind: "h2", text: l("পারণ: উপবাস ভাঙা", "Parana: breaking the fast") },
    {
      kind: "p",
      text: l(
        "উইকিপিডিয়া বলছে, পরের দিন (চতুর্দশীতে) স্নান সেরে উপবাস ভাঙা হয়। একটি পঞ্জিকা-সাইটের মতে সূর্যোদয়ের পর পূজা করে তবেই পারণ। বাংলানেট বলছে, পূজার পর বাড়ি ফিরে ফল খেয়ে উপবাস ভাঙা হয়।",
        "Wikipedia says the fast is broken the next day (chaturdashi) after a bath. One panchang site says to worship after sunrise and then break it. Bangalinet says devotees return home after puja and break the fast with fruit.",
      ),
      source: WIKI,
    },
    {
      kind: "tip",
      text: l(
        "সারাদিন উপবাসের পর পারণে হালকা কিছু দিয়ে শুরু করো, যেমন ফল বা দুধ। শরীরের সমস্যা থাকলে নির্জলা উপবাস না করে চিকিৎসকের পরামর্শ নাও। পারণের ঠিক সময়ের জন্য আমাদের শিবরাত্রি ২০২৭ পাতা দেখো।",
        "After a full day without food, start the parana lightly, with fruit or milk. If you have a health condition, skip the waterless fast and ask your doctor. For exact parana timing, see our Shivratri 2027 page.",
      ),
    },
  ],
  faq: [
    {
      q: l("শিবরাত্রি ব্রত নিয়ম কী?", "What are the Shivratri vrat rules?"),
      a: l(
        "সারাদিন উপবাস, রাত জাগা, শিবলিঙ্গে জল-দুধ-বেলপাতা, তারপর পরের দিন স্নান আর পুজোর পর পারণ।",
        "Fast through the day, stay awake at night, offer water, milk and bel leaves to the linga, then break the fast the next day after a bath and puja.",
      ),
    },
    {
      q: l("শিবরাত্রি কবে?", "When is Shivaratri?"),
      a: l(
        "তারিখ আর সময় পঞ্জিকা ভেদে বদলায়। কলকাতা আর ঢাকার হিসাব আমাদের শিবরাত্রি ২০২৭ পাতায়।",
        "The date and times vary by panjika. Our Shivratri 2027 page has the Kolkata and Dhaka timings.",
      ),
    },
    {
      q: l("শিবরাত্রির সলতে অর্থ কী?", "What does shibratrir solte mean?"),
      a: l("একমাত্র সন্তান বা বংশের শেষ বংশধর।", "An only child or the last surviving heir of a family."),
    },
    {
      q: l("শিবরাত্রি পূজার নিয়ম কী?", "What is the Shivaratri puja procedure?"),
      a: l(
        "রাতকে চার প্রহরে ভাগ করে প্রতি প্রহরে পূজা আর অভিষেক হয়, সঙ্গে বেলপাতা আর \"ওঁ নমঃ শিবায়\" জপ।",
        "The night is split into four prahars, each with puja and abhishek, along with bel leaves and chanting Om Namah Shivaya.",
      ),
    },
    {
      q: l("শিবরাত্রিতে কী খাওয়া যায়?", "What can you eat on Shivratri?"),
      a: l(
        "ফল আর দুধ; নুন লাগলে সৈন্ধব লবণ। দানাশস্য, ডাল, পেঁয়াজ, রসুন আর মদ বাদ। নিয়ম পরিবারভেদে আলাদা।",
        "Fruit and milk, with rock salt if needed. Skip grains, pulses, onion, garlic and alcohol. Customs differ between families.",
      ),
    },
  ],
  related: [
    { href: "/shivratri-2027", label: l("শিবরাত্রি ২০২৭", "Shivratri 2027") },
    { href: "/blog/tarakeswar-temple-shiva", label: l("তারকেশ্বর মন্দির", "Tarakeswar temple") },
    { href: "/blog/chandranath-temple-sitakunda", label: l("চন্দ্রনাথ মন্দির", "Chandranath temple") },
  ],
  sources: [WIKI, PROTHOM, BANGALINET, DEKHO, EBL, WIKI_TARAK],
};
