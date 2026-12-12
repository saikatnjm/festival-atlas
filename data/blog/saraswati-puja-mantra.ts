// Blog: Saraswati Puja mantras (pranam and pushpanjali). Facts and mantra text come from pages fetched on 12 Dec 2026 (AGENTS.md rule 1).

import type { Article } from "./types";
import type { L } from "@/lib/i18n";

const l = (bn: string, en: string): L => ({ bn, en });

const WIKI_VANDANA = { title: "Wikipedia, Saraswati Vandana Mantra", url: "https://en.wikipedia.org/wiki/Saraswati_Vandana_Mantra" };
const SANSKRIT_DOCS = { title: "Sanskrit Documents, Sri Sarasvati Stuti", url: "https://sanskritdocuments.org/doc_devii/sarasstuti.html" };
const EBL = {
  title: "ebanglalibrary, সরস্বতী স্তুতি",
  url: "https://www.ebanglalibrary.com/lessons/%e0%a6%b8%e0%a6%b0%e0%a6%b8%e0%a7%8d%e0%a6%ac%e0%a6%a4%e0%a7%80-%e0%a6%b8%e0%a7%8d%e0%a6%a4%e0%a7%81%e0%a6%a4%e0%a6%bf/",
};
const DRIK_VIDHI = { title: "Drik Panchang, Saraswati Puja Vidhi", url: "https://www.drikpanchang.com/hindu-goddesses/saraswati/puja-vidhi/shodashopachara/saraswati-puja-vidhi.html" };
const INFINITY = { title: "Infinity Learn, Saraswati Puja Mantra", url: "https://infinitylearn.com/surge/topics/saraswati-puja-mantra/" };
const OUTLOOK_FAQ = { title: "Outlook India, Saraswati Puja 2026 FAQs", url: "https://www.outlookindia.com/brand-studio/saraswati-puja-2026-faqs-date-mantras-rituals-significance" };
const OUTLOOK_BENGAL = { title: "Outlook India, Saraswati Puja in Bihar, Bengal and Jharkhand", url: "https://www.outlookindia.com/brand-studio/saraswati-puja-2026-in-bihar-bengal-jharkhand-traditions-and-rituals" };
const STATESMAN = { title: "The Statesman, Saraswati Puja and the first learning experience", url: "https://www.thestatesman.com/bengal/saraswati-puja-and-the-first-learning-experience-1503545116.html/amp" };

export const SARASWATI_MANTRA: Article = {
  slug: "saraswati-puja-mantra-anjali",
  published: "2026-12-12",
  updated: "2026-12-12",
  title: l("সরস্বতী পূজার মন্ত্র: প্রণাম ও পুষ্পাঞ্জলি", "Saraswati Puja Mantra: Pranam and Pushpanjali"),
  description: l(
    "সরস্বতী পূজার মন্ত্র বাংলা অক্ষরে: যা কুন্দেন্দু প্রণাম মন্ত্র, সরস্বতী মহাভাগে আর পুষ্পাঞ্জলির মন্ত্র, সহজ অর্থসহ।",
    "Saraswati puja mantra in Bangla script: Ya Kundendu, Saraswati Mahabhage and the pushpanjali lines, with a plain English meaning.",
  ),
  h1: l("সরস্বতী পূজার মন্ত্র: প্রণাম, পুষ্পাঞ্জলি আর অর্থ", "Saraswati Puja mantras: pranam, pushpanjali and what they mean"),
  lead: l(
    "অঞ্জলির লাইনে দাঁড়ানোর আগে মন্ত্রগুলো একবার চোখ বুলিয়ে নাও। বাংলা অক্ষরে মন্ত্র, সঙ্গে সহজ অর্থ।",
    "Before you join the anjali queue, read the mantras once. Bangla script text with a plain English meaning.",
  ),
  icon: "🪷",
  body: [
    { kind: "h2", text: l("সরস্বতী পূজার প্রণাম মন্ত্র কোনটা", "Which is the Saraswati pranam mantra") },
    {
      kind: "p",
      text: l(
        "সবচেয়ে চেনা প্রণাম-স্তুতিটা শুরু হয় \"যা কুন্দেন্দু\" দিয়ে। উইকিপিডিয়ার পাতায় এটা সরস্বতী বন্দনা মন্ত্র নামে আছে, আর সেখানে ডেভিড কিনসলির লেখা হিন্দু দেবীদের বই উৎস হিসেবে দেওয়া। এটা সংস্কৃত শ্লোক, অনেক পুরোনো শাস্ত্রীয় স্তুতি।",
        "The best-known pranam verse starts with \"Ya Kundendu\". Wikipedia lists it as the Saraswati Vandana Mantra and cites David Kinsley's book on Hindu goddesses. It is an ancient Sanskrit verse of praise.",
      ),
      source: WIKI_VANDANA,
    },
    {
      kind: "list",
      items: [
        l("যা কুন্দেন্দুতুষারহারধবলা যা শুভ্রবস্ত্রাবৃতা", "Ya kundendu-tushara-hara-dhavala ya shubhra-vastravrita"),
        l("যা বীণাবরদণ্ডমণ্ডিতকরা যা শ্বেতপদ্মাসনা।", "Ya veena-vara-danda-mandita-kara ya shweta-padmasana."),
      ],
      source: WIKI_VANDANA,
    },
    {
      kind: "p",
      text: l(
        "সোজা অর্থ: যিনি জুঁইফুল, চাঁদ, বরফ আর মুক্তোর মালার মতো সাদা, যিনি সাদা কাপড়ে ঢাকা, যাঁর হাতে বীণা আর বরদানের দণ্ড, যিনি সাদা পদ্মের আসনে বসে আছেন। স্তুতির পরের অংশে ব্রহ্মা, বিষ্ণু আর শিব তাঁকে পুজো করেন বলা হয়েছে, আর ভক্ত চান তিনি অজ্ঞতা দূর করে রক্ষা করুন। শ্লোকটার প্রথম লাইনের বাংলা অক্ষরের রূপ ইবাংলা লাইব্রেরির পাতাতেও আছে।",
        "Plain meaning: she who is white like jasmine, the moon, snow and a pearl garland, wrapped in white cloth, holding a veena and a boon-giving staff, seated on a white lotus. Later lines say Brahma, Vishnu and Shiva worship her, and the devotee asks her to protect them and remove ignorance. The Bangla-script form of the first line is also on the ebanglalibrary page.",
      ),
      source: EBL,
    },
    { kind: "h2", text: l("সরস্বতী মহাভাগে মন্ত্র", "The Saraswati Mahabhage mantra") },
    {
      kind: "p",
      text: l(
        "অনেকে প্রণামের সময় বিদ্যা চেয়ে যে শ্লোকটা বলে, সেটা সংস্কৃত ডকুমেন্টস সাইটের শ্রীসরস্বতীস্তুতির ১৫ নম্বর শ্লোক। বাংলা অক্ষরে:",
        "The verse many people say while bowing and asking for learning is verse 15 of the Sri Sarasvati Stuti on Sanskrit Documents. In Bangla script:",
      ),
      source: SANSKRIT_DOCS,
    },
    {
      kind: "list",
      items: [
        l("সরস্বতি মহাভাগে বিদ্যে কমললোচনে।", "Sarasvati mahabhage vidye kamalalochane."),
        l("বিদ্যারূপে বিশালাক্ষি বিদ্যাং দেহি নমোঽস্তু তে॥", "Vidyarupe vishalakshi vidyam dehi namo 'stu te."),
      ],
      source: SANSKRIT_DOCS,
    },
    {
      kind: "p",
      text: l(
        "অর্থ: হে সরস্বতী, মহাভাগ্যবতী, পদ্মের মতো চোখওয়ালি, বিদ্যার রূপ, বিশালনয়না, আমাকে বিদ্যা দাও, তোমাকে প্রণাম। মুখে মুখে অনেকে \"সরস্বতী\" বলে, পাতায় বানান \"সরস্বতি\"। দুটোই একই ডাক।",
        "Meaning: O Saraswati, greatly blessed, lotus-eyed, embodiment of knowledge, wide-eyed, give me knowledge; I bow to you. Many say \"Saraswati\" aloud while the page spells it \"Sarasvati\". It is the same address.",
      ),
      source: SANSKRIT_DOCS,
    },
    { kind: "h2", text: l("সরস্বতী পুষ্পাঞ্জলি মন্ত্র", "The Saraswati pushpanjali mantra") },
    {
      kind: "p",
      text: l(
        "দৃক পঞ্চাঙ্গের পুজোবিধিতে পুষ্পাঞ্জলি মানে দুই হাত জোড় করে ফুল নিয়ে মন্ত্র পড়তে পড়তে দেবীকে ফুল দেওয়া। সেখানে মন্ত্রের দুটো অংশ পাওয়া যায়, বাংলা অক্ষরে এইরকম:",
        "In the Drik Panchang puja vidhi, pushpanjali means offering flowers held in joined palms while chanting. The page gives two parts of the mantra, in Bangla script like this:",
      ),
      source: DRIK_VIDHI,
    },
    {
      kind: "list",
      items: [
        l("নানাসুগন্ধপুষ্পৈশ্চ যথাকালোদ্ভবৈরপি", "Nanasugandha-pushpaishcha yathakalodbhavairapi"),
        l("পুষ্পাঞ্জলির্ময়াদত্তং গৃহাণ পরমেশ্বরি", "Pushpanjalir mayadattam grihana parameshwari"),
      ],
      source: DRIK_VIDHI,
    },
    {
      kind: "p",
      text: l(
        "সহজ অর্থ: নানা সুগন্ধি ফুল, ঋতুতে যা ফোটে, তা দিয়ে আমি এই অঞ্জলি দিলাম; হে পরমেশ্বরী, নাও। অন্য একটা পাতা বলছে অঞ্জলির সময় \"ওঁ সরস্বত্যৈ নমঃ\" বলা হয়, যার মানে সরস্বতীকে প্রণাম। ওই পাতা একে ভক্তি আর নিবেদনের প্রকাশ বলেছে।",
        "Simple meaning: with many fragrant flowers that bloom in their season, I give this handful of flowers; accept it, supreme goddess. Another page says \"Om Saraswatyai Namah\", a salutation to Saraswati, is chanted while offering flowers, and calls it an expression of devotion and surrender.",
      ),
      source: INFINITY,
    },
    {
      kind: "tip",
      text: l(
        "মন্ত্রের ঠিক শব্দ আর ক্রম পুরোহিত, পরিবার আর পুঁথিভেদে একটু আলাদা হয়, তাই ওপরের লাইনগুলো ধরে নাও দুটো সূত্র থেকে নেওয়া নমুনা। অঞ্জলির সময় পুরোহিত যা বলান, তাঁর সঙ্গে সঙ্গে বলাই সবচেয়ে নিরাপদ। সংস্কৃত উচ্চারণ না বুঝলে আগে থেকে ছোট করে পড়ে নিও, আর ফুল হাতে নিয়ে অর্থটা মনে রেখো।",
        "The exact words and order vary by priest, family and manuscript, so treat the lines above as samples from two sources. Repeating after the priest during anjali is the safest. If Sanskrit sounds are new to you, read them aloud once beforehand and keep the meaning in mind while you hold the flowers.",
      ),
    },
    { kind: "h2", text: l("অঞ্জলি কীভাবে দেওয়া হয়", "How anjali is given") },
    {
      kind: "p",
      text: l(
        "অঞ্জলির ফুলের কথা: তালিকায় ফুল, ফল, মিষ্টি আর ঐতিহ্যবাহী খাবার নিবেদনের মধ্যে ধরা হয়। বেলপাতা নিয়ে আমরা কোনো ভরসাযোগ্য সূত্র পাইনি, তাই সেটা এখানে লিখলাম না; বাড়ির পুজোয় কী লাগবে পুরোহিতকে জিজ্ঞেস করে নিও।",
        "On flowers: offerings listed include flowers, fruits, sweets and traditional dishes. We found no reliable source on bel leaves, so we leave that out; ask the priest what your home puja needs.",
      ),
      source: OUTLOOK_FAQ,
    },
    { kind: "h2", text: l("হাতেখড়ি আর ছাত্রছাত্রীদের রীতি", "Hatekhori and students' customs") },
    {
      kind: "p",
      text: l(
        "হাতেখড়ি মানে কলম বা চক হাতে নিয়ে প্রথমবার লেখা। ছোটদের কপালে চন্দনের ফোঁটা দেওয়া হয়, আর শেখানো হয় \"ওঁ\", \"শ্রী\" বা \"ওঁ সরস্বত্যৈ নমঃ\" লেখা। বিশ্বাস, দেবীর আশীর্বাদ ছাড়া শেখা সম্পূর্ণ হয় না, তাই এই দিনটা বাছা হয়।",
        "Hatekhori means holding a pen or chalk and writing for the first time. Small children get a sandalwood paste mark on the forehead and learn to write \"Om\", \"Shri\" or \"Om Saraswatyai Namah\". The belief is that learning is incomplete without her blessings, which is why this day is chosen.",
      ),
      source: STATESMAN,
    },
    {
      kind: "p",
      text: l(
        "পড়ুয়ারা বই আর শেখার জিনিস দেবীর কাছে রাখে, আর ওই দিন পড়াশোনা করে না। এটাকে জ্ঞান দেবীর হাতে সঁপে দেওয়া ধরা হয়। বইয়ের সঙ্গে কলম, বাদ্যযন্ত্র আর শিল্পের সরঞ্জামও পুজোর সামনে রাখা হয়।",
        "Students place books and learning tools near the goddess and do not study that day, a way of handing knowledge over to her. Pens, musical instruments and art tools are also kept before the puja.",
      ),
      source: OUTLOOK_BENGAL,
    },
    {
      kind: "p",
      text: l(
        "পড়ুয়াদের জন্য ছোট একটা মন্ত্রও একটা পাতায় আছে, যার শুরু \"সরস্বতী নমস্তুভ্যং বরদে কামরূপিণি\"। অঞ্জলির পরে চাইলে এটা মনে মনে বলতে পারো।",
        "One page also lists a short student mantra starting \"Saraswati Namasthubhyam Varade Kamarupini\". You can say it quietly after anjali if you like.",
      ),
      source: OUTLOOK_FAQ,
    },
    {
      kind: "tip",
      text: l(
        "খালি পেটে লাইনে দাঁড়ালে দেরি হলে মাথা ঘুরতে পারে। ছোটদের আর বয়স্কদের জন্য সঙ্গে জল রেখো, আর স্কুল বা পাড়ার অঞ্জলির সময় আগে থেকে জেনে নাও। পুজোর দিনের নিয়মকানুন আলাদা পাতায় আছে।",
        "Standing in a long anjali queue on an empty stomach can make you dizzy. Carry water for children and elders, and check the school or neighbourhood anjali time beforehand. The day's wider customs are on a separate page.",
      ),
    },
    { kind: "h2", text: l("সরস্বতী পুজো কবে", "When is Saraswati Puja") },
    {
      kind: "p",
      text: l(
        "এই পাতায় আমরা তারিখ লিখছি না, কারণ এখানে ব্যবহার করা কোনো সূত্রে ২০২৭ সালের তারিখ ছিল না। তিথি আর সময় আমাদের সরস্বতী পুজো ২০২৭ পাতায় দেখে নাও, আর পাড়া বা স্কুলের অঞ্জলির সময় আয়োজকদের কাছ থেকে জেনে নিও।",
        "We do not state a date here because none of the sources used on this page gave a 2027 date. Check the tithi and timings on our Saraswati Puja 2027 page, and ask the organisers for the local anjali time.",
      ),
    },
  ],
  faq: [
    {
      q: l("সরস্বতী পূজার মন্ত্র কোনটা?", "What is the Saraswati puja mantra?"),
      a: l(
        "সবচেয়ে চেনা স্তুতি \"যা কুন্দেন্দুতুষারহারধবলা\" দিয়ে শুরু হয়, আর বিদ্যা চাওয়ার শ্লোকটা \"সরস্বতি মহাভাগে\" দিয়ে।",
        "The best-known verse begins \"Ya Kundendu-tushara-hara-dhavala\", and the verse asking for knowledge begins \"Sarasvati mahabhage\".",
      ),
    },
    {
      q: l("সরস্বতী পুষ্পাঞ্জলি মন্ত্র কী?", "What is the Saraswati pushpanjali mantra?"),
      a: l(
        "দৃক পঞ্চাঙ্গ অনুযায়ী ফুল নিবেদনের মন্ত্র \"নানাসুগন্ধপুষ্পৈশ্চ\" দিয়ে শুরু হয়। অঞ্জলিতে \"ওঁ সরস্বত্যৈ নমঃ\"ও বলা হয়। পুরোহিতের মন্ত্র ধরেই বলো।",
        "Per Drik Panchang the flower-offering mantra begins \"Nanasugandha-pushpaishcha\", and \"Om Saraswatyai Namah\" is also chanted. Follow your priest's wording.",
      ),
    },
    {
      q: l("সরস্বতী প্রণাম মন্ত্র বাংলায় অর্থ কী?", "What does the Saraswati pranam mantra mean?"),
      a: l(
        "প্রণাম-স্তুতিতে দেবীকে সাদা পোশাকের, বীণাধারী, শ্বেতপদ্মাসনা বলা হয়েছে আর অজ্ঞতা দূর করে রক্ষা করতে বলা হয়েছে। \"সরস্বতি মহাভাগে\" শ্লোকের অর্থ, আমাকে বিদ্যা দাও, তোমাকে প্রণাম।",
        "The pranam verse describes the goddess in white, holding a veena, on a white lotus, and asks her to protect and remove ignorance. \"Sarasvati mahabhage\" means: give me knowledge, I bow to you.",
      ),
    },
    {
      q: l("saraswati puja mantra in bengali কোথায় পাব?", "Where can I find the Saraswati puja mantra in Bengali?"),
      a: l(
        "এই পাতায় মূল মন্ত্র বাংলা অক্ষরে আছে। \"সরস্বতী স্তুতি\" নামে ইবাংলা লাইব্রেরিতেও বাংলা অক্ষরে স্তুতি আছে।",
        "The main mantras are on this page in Bangla script. The ebanglalibrary Saraswati Stuti page also has the verses in Bangla script.",
      ),
    },
    {
      q: l("অঞ্জলির আগে কি না খেয়ে থাকতে হয়?", "Do you have to fast before anjali?"),
      a: l(
        "এর নিয়ম পরিবার আর অঞ্চলভেদে আলাদা, তাই আমরা একটা নিয়ম বলে দিচ্ছি না। বাড়ির বড়দের বা পুরোহিতকে জিজ্ঞেস করে নাও।",
        "The custom differs by family and region, so we do not state one rule. Ask the elders at home or the priest.",
      ),
    },
  ],
  related: [
    { href: "/saraswati-puja-2027", label: l("সরস্বতী পুজো ২০২৭", "Saraswati Puja 2027") },
    { href: "/blog/saraswati-puja-rituals", label: l("সরস্বতী পুজোর নিয়ম আর রীতি", "Saraswati Puja rituals") },
    { href: "/greetings", label: l("শুভেচ্ছা কার্ড", "Greeting cards") },
  ],
  sources: [WIKI_VANDANA, SANSKRIT_DOCS, EBL, DRIK_VIDHI, INFINITY, OUTLOOK_FAQ, OUTLOOK_BENGAL, STATESMAN]
};
