// Blog: Shakrain (Sakrain), Old Dhaka's kite festival. Facts from Wikipedia, Goethe-Institut Bangladesh, The Daily Star,
// The Business Standard, Prothom Alo, bdnews24, Bangla Date Today and The Financial Express, fetched 12 Dec 2026 (AGENTS.md rule 1).

import type { Article } from "./types";
import type { L } from "@/lib/i18n";

const l = (bn: string, en: string): L => ({ bn, en });

const WIKI = { title: "Wikipedia, Shakrain", url: "https://en.wikipedia.org/wiki/Shakrain" };
const GOETHE = {
  title: "Goethe-Institut Bangladesh, Shakrain: Kites and tastes of Old Dhaka",
  url: "https://www.goethe.de/ins/bd/en/m/kul/all/odf/shakrain-kites-and-tastes.html",
};
const DS_READIES = {
  title: "The Daily Star, Old Dhaka readies for Sakrain (13 Jan 2026)",
  url: "https://www.thedailystar.net/news/old-dhaka-readies-sakrain-kites-lanterns-memories-return-winter-skies-tomorrow-4079976",
};
const DS_SUBDUED = {
  title: "The Daily Star, A subdued Sakrain (14 Jan 2026)",
  url: "https://www.thedailystar.net/culture/news/subdued-sakrain-4081001",
};
const DS_2023 = {
  title: "The Daily Star, Old Dhaka gears up for Shakrain (Jan 2023)",
  url: "https://www.thedailystar.net/node/3216096",
};
const DS_CELEB = {
  title: "The Daily Star, Shakrain Celebrations: The art, culture and controversies of a kite festival",
  url: "https://images.thedailystar.net/node/3517871",
};
const TBS_2021 = {
  title: "The Business Standard, Old Dhaka shines as century-old kite festival observed (Jan 2021)",
  url: "https://www.tbsnews.net/node/185761",
};
const PA_2025 = {
  title: "Prothom Alo, সাকরাইন উৎসবে ঘুড়িতে রঙিন আকাশ (জানুয়ারি ২০২৫)",
  url: "https://www.prothomalo.com/bangladesh/capital/p042r9y9lz",
};
const BD_CAL = {
  title: "bdnews24, Bangladesh reworks Bangla calendar to match national days with West",
  url: "https://bdnews24.com/lifestyle/bangladesh-reworks-bangla-calendar-to-match-national-days-with-west",
};
const BDT = {
  title: "Bangla Date Today, Pohela Boishakh 1434 date",
  url: "https://www.bangladatetoday.com/blog/pohela-boishakh-1434-date-and-why-april-14",
};
const FE = {
  title: "The Financial Express, Hazards of Shakrain kite fighting (14 Jan 2024)",
  url: "https://today.thefinancialexpress.com.bd/print/hazards-of-shakrain-kite-fighting-1705159730",
};

export const SHAKRAIN: Article = {
  slug: "shakrain-old-dhaka-kite-festival",
  published: "2026-12-12",
  updated: "2026-12-12",
  title: l("সাকরাইন উৎসব কি? পুরান ঢাকার ঘুড়ি উৎসব", "Shakrain Festival: Old Dhaka's Kite Day at Poush Sankranti"),
  description: l(
    "সাকরাইন উৎসব কি, কত তারিখে হয়, কারা পালন করে: পুরান ঢাকার ঘুড়ি, আতশবাজি, পিঠে আর ইতিহাসের সহজ পরিচয়।",
    "What Shakrain is, which day it falls on, who celebrates and what to expect: kites, lights, pithe and history in Old Dhaka.",
  ),
  h1: l("সাকরাইন উৎসব কি", "Shakrain: the Old Dhaka kite festival"),
  lead: l(
    "পৌষের শেষ দিনে পুরান ঢাকার ছাদ ভরে ওঠে ঘুড়িতে, আর রাতে আকাশে আলো। সাকরাইনের গল্পটা এখানে সোজা করে বলা হল।",
    "On the last day of Poush, Old Dhaka's rooftops fill with kites and, after dark, lights. Here is Shakrain in plain words.",
  ),
  icon: "🪁",
  body: [
    { kind: "h2", text: l("সাকরাইন উৎসব কি", "What is Shakrain?") },
    {
      kind: "p",
      text: l(
        "সাকরাইন ঢাকার একটা বার্ষিক ঘুড়ি ওড়ানোর উৎসব, যার আরেক নাম ঘুড়ি উৎসব। মূলত পুরান ঢাকার ঢাকাইয়া সম্প্রদায় এটা পালন করে।",
        "Shakrain is an annual kite-flying festival in Dhaka, also called Ghuri Utsob. It is mainly observed by the Dhakaiya community of Old Dhaka.",
      ),
      source: WIKI,
    },
    { kind: "h2", text: l("সাকরাইন কাকে বলে: নামের মানে", "What does Shakrain mean?") },
    {
      kind: "p",
      text: l(
        "নামটা এসেছে বাংলা সংক্রান্তি শব্দ থেকে, যার শিকড় সংস্কৃত সংক্রান্তিতে; মানে চলা বা পেরিয়ে যাওয়া। পৌষ সংক্রান্তিতে সূর্য ধনু রাশি ছেড়ে মকর রাশিতে ঢোকে, আর তা উত্তরায়ণের সঙ্গে মেলে।",
        "The name comes from the Bengali word Shonkranti, from Sanskrit Sankranti, meaning movement or passing. At Poush Sankranti the sun moves from Sagittarius (dhanu) to Capricorn (makara), which coincides with its northward turn, Uttarayana.",
      ),
      source: WIKI,
    },
    { kind: "h2", text: l("সাকরাইন উৎসব কত তারিখ", "Which day is Shakrain?") },
    {
      kind: "p",
      text: l(
        "সাকরাইন পড়ে বাংলা পৌষ মাসের শেষ দিনে, অর্থাৎ পৌষ সংক্রান্তির দিন। ২০২৬ সালে এটা ছিল ১৪ জানুয়ারি, বুধবার।",
        "Shakrain falls on the last day of the Bengali month of Poush, which is Poush Sankranti. In 2026 that was Wednesday, 14 January.",
      ),
      source: DS_READIES,
    },
    {
      kind: "p",
      text: l(
        "বাংলাদেশের সংশোধিত বাংলা পঞ্জিকায় ১৬ ডিসেম্বর সব সময় পৌষের ১ তারিখ, আর পৌষ মাস ৩০ দিনের। তাই এই পঞ্জিকা ধরলে পৌষের শেষ দিন ১৪ জানুয়ারিতে পড়ে।",
        "In Bangladesh's revised Bangla calendar, 16 December is always 1 Poush, and Poush has 30 days. Counting on from that, the last day of Poush lands on 14 January.",
      ),
      source: BDT,
    },
    {
      kind: "p",
      text: l(
        "বাংলা একাডেমির বিশেষ কমিটির পরামর্শে সরকার ২০১৯ সালে পঞ্জিকা সংশোধন করে; সেখানে বিজয় দিবস, ১৬ ডিসেম্বর, পৌষের ১ তারিখ ধরা হয়েছে।",
        "The government revised the calendar in 2019 on the advice of a Bangla Academy committee, fixing Victory Day, 16 December, as 1 Poush.",
      ),
      source: BD_CAL,
    },
    {
      kind: "p",
      text: l(
        "২০২৭ সালের সাকরাইনের দিনক্ষণ আর কার্যক্রম প্রতি বছর আয়োজকেরা ঘোষণা করেন। সংক্রান্তির তারিখ আর সময় দেখতে আমাদের পৌষ সংক্রান্তি ২০২৭ পাতা খুলে নাও।",
        "Organisers announce each year's programme for Shakrain, so check for 2027 news closer to the day. Our Poush Sankranti 2027 page has the Sankranti date and time.",
      ),
    },
    { kind: "h2", text: l("সাকরাইন কাদের উৎসব", "Who celebrates Shakrain?") },
    {
      kind: "p",
      text: l(
        "গোড়ায় এটা হিন্দু সম্প্রদায়ের আচার ছিল। এখন পুরান ঢাকার পুরো সম্প্রদায় এতে যোগ দেয় বলে একজন স্থানীয় ইতিহাসবিদ জানিয়েছেন।",
        "It began as a ritual of the Hindu community. A local historian says it is now observed by the whole community of Old Dhaka.",
      ),
      source: GOETHE,
    },
    {
      kind: "p",
      text: l(
        "সূত্রাপুরের এক বাসিন্দা বলেছেন, আগে যা শুধু প্রথাগত ধর্মের অনুসারীদের মধ্যে সীমিত ছিল, এখন তা পুরান ঢাকায় সবার উৎসব। ",
        "A Sutrapur resident told The Business Standard that the festival, once limited to followers of traditional religions, is now a festival for all in Old Dhaka.",
      ),
      source: TBS_2021,
    },
    {
      kind: "p",
      text: l(
        "দ্য ডেইলি স্টারের ২০২৩ সালের প্রতিবেদনে এক বাসিন্দা সাকরাইনকে আমাদের আরেক ঈদ বলেছেন, আর পুরান ঢাকার বাইরেও এটা এখন ঢাকাজুড়ে জনপ্রিয়।",
        "In The Daily Star's 2023 report a resident called Shakrain like another Eid for us, and it is now popular across Dhaka.",
      ),
      source: DS_2023,
    },
    { kind: "h2", text: l("ঘুড়ি আর ছাদ", "Kites and rooftops") },
    {
      kind: "p",
      text: l(
        "দিনের বেলা ছাদে ছাদে ঘুড়ি ওড়ে, অনেক সময় তা ঘুড়ির লড়াইয়ে গড়ায়, যেখানে একজন আরেকজনের ঘুড়ি কেটে দিতে চায়। বেশির ভাগ ঘুড়ি ওড়ে ঢাকার দক্ষিণ অংশে, বিকেলের দিকে।",
        "Kites are flown from rooftops by day and often turn into kite fights, where players try to snag or cut down each other's kites. Most of the flying is in southern Dhaka, in the afternoon.",
      ),
      source: WIKI,
    },
    {
      kind: "list",
      items: [
        l("দোকানে চোখদার, রক্তদার, গরুড়দার আর চশমাদার নকশার ঘুড়ি পাওয়া যায়, সঙ্গে বক্স ঘুড়ি।", "Shops sell local designs such as chokhdar, rokdar, gorudar and chashmadar, plus box kites."),
        l("সাধারণ ঘুড়ির দাম ৫ থেকে ২৫ টাকা, বিশেষ নকশার ঘুড়ি ১০০ থেকে ৩০০ টাকা (২০২৬ সালের হিসাব)।", "Ordinary kites cost Tk 5 to Tk 25 and special designs Tk 100 to Tk 300 (2026 prices)."),
      ],
      source: DS_READIES,
    },
    {
      kind: "p",
      text: l(
        "ঘুড়ি বানাতে সিলেট আর কাপ্তাই থেকে আসা বাঁশ লাগে, আর রঙিন কাগজ আসে চীন বা ভারত থেকে। ঘুড়ি ওড়ানোর মৌসুম নভেম্বর থেকে জানুয়ারি।",
        "Kites are built with bamboo from Sylhet and Kaptai and coloured paper imported from China or India. The kite season runs from November to January.",
      ),
      source: DS_CELEB,
    },
    { kind: "h2", text: l("রাতের আলো আর আতশবাজি", "Evening lights and fireworks") },
    {
      kind: "p",
      text: l(
        "সন্ধ্যা থেকে মাঝরাত পর্যন্ত বুড়িগঙ্গার পাড়ের এলাকায় আতশবাজি আর ফানুস ওড়ে।",
        "From evening to midnight the Buriganga riverbank areas glow with fireworks and flying lanterns.",
      ),
      source: DS_READIES,
    },
    {
      kind: "p",
      text: l(
        "রাতে আতশবাজি ছাড়াও ছাদে আগুন নিয়ে খেলা দেখানো শিল্পীরা থাকেন, আর গান-নাচ চলে সারা রাত।",
        "At night the sky lights up with fireworks, flame-eaters perform fire tricks on rooftops, and music and dancing carry on.",
      ),
      source: WIKI,
    },
    {
      kind: "p",
      text: l(
        "২০২৬ সালে পুলিশ বলেছিল, ঘুড়ি ওড়ানো চলবে, তবে রাতের আতশবাজি আর ডিজে পার্টি ঠেকাতে তারা পদক্ষেপ নিয়েছে।",
        "In 2026 police said kite flying was allowed but they took steps to curb night-time fireworks and DJ parties.",
      ),
      source: DS_SUBDUED,
    },
    { kind: "h2", text: l("সাকরাইনের খাবার", "Food on Shakrain") },
    {
      kind: "p",
      text: l(
        "নতুন চালের পিঠে এখানে বহুকালের রেওয়াজ। মিহি চাল, গুড় আর খেজুরের রসে বানানো পিঠে, চিতই পিঠে আর বড়া ছাড়াও বিফ তেহারি আর হাঁস বা শিকারের মাংসের কথা জানা যায়।",
        "Pitha made with new rice is an age-old tradition. Accounts mention pitha from fine rice, jaggery and date palm juice, chitoi pitha and fritters, plus beef tehari and duck or game meat.",
      ),
      source: GOETHE,
    },
    {
      kind: "p",
      text: l(
        "পিঠের নানা ধরন আর কোনটা কেমন, তার জন্য পৌষ পার্বণ আর পিঠে লেখাটা দেখে নিতে পারো।",
        "For what each kind of pitha is, see our Poush Parbon and pithe article.",
      ),
    },
    { kind: "h2", text: l("পুরান ঢাকার কোথায়", "Where in Old Dhaka") },
    {
      kind: "p",
      text: l(
        "সংবাদমাধ্যমে সূত্রাপুর, নবাবপুর, ধুপখোলা, শ্যামবাজার, শাঁখারী বাজার, তাঁতীবাজার, লক্ষ্মীবাজার, সদরঘাট, গেন্ডারিয়া, লালবাগ আর চকবাজারের নাম এসেছে। নারিন্দাও উৎসবের একটা জমজমাট এলাকা।",
        "Coverage names Sutrapur, Nawabpur, Dhupkhola, Shyambazar, Shankhari Bazar, Tantibazar, Lakshmibazar, Sadarghat, Gandaria, Lalbagh and Chawk Bazar. Narinda is another hotspot.",
      ),
      source: DS_READIES,
    },
    { kind: "h2", text: l("সাকরাইনের ইতিহাস", "History of Shakrain") },
    {
      kind: "p",
      text: l(
        "নথিপত্র বলছে, মুঘল আমলে নায়েব-ই-নাজিম নওয়াজেশ মোহাম্মদ খানের সময়ে, আনুমানিক ১৭৪০ সালে, পুরান ঢাকায় সাকরাইনের শুরু।",
        "Records suggest Sakrain began in Old Dhaka around 1740 under Naib-e-Nazim Nawajesh Mohammad Khan, in the Mughal period.",
      ),
      source: DS_READIES,
    },
    {
      kind: "p",
      text: l(
        "২০২৩ সালে ঢাকা দক্ষিণ সিটি করপোরেশনের ক্রীড়া ও সংস্কৃতি বিষয়ক স্থায়ী কমিটি দ্বিতীয়বারের মতো সব ওয়ার্ডে উৎসবের আয়োজন করেছিল।",
        "In 2023 the Dhaka South City Corporation's sports and culture committee organised it across all wards for the second time.",
      ),
      source: DS_2023,
    },
    {
      kind: "tip",
      text: l(
        "ছাদে উঠলে কিনারা থেকে দূরে থেকো, আর ঘুড়ির পেছনে ছুটো না। কাচের গুঁড়ো মাখানো মাঞ্জা পাখি আর মানুষ দুজনের জন্যই ধারালো বিপদ, তাই এমন সুতা এড়িয়ে চলো। পুরান ঢাকার গায়ে গায়ে লাগানো বাড়িতে আতশবাজি জ্বালানোও ঝুঁকির, তাই সেটাও এড়িয়ে চলো।",
        "Stay well back from the rooftop edge and never run after a falling kite. Glass-coated manja string can cut birds and people alike, so avoid it. Fireworks are risky too, because Old Dhaka's buildings stand so close together; skip them.",
      ),
    },
    {
      kind: "p",
      text: l(
        "একটা প্রতিবেদনে বলা হয়েছে, কাচের গুঁড়ো মাখানো মাঞ্জা ছুরির মতো কাটতে পারে আর পাখি ও মানুষ দুজনের জন্যই বিপদ।",
        "One report says manja, glass-powder string, can cut like a knife and threatens birds and humans.",
      ),
      source: FE,
    },
    {
      kind: "p",
      text: l(
        "দ্য ডেইলি স্টারের আরেক লেখায় আছে, কাচ মাখানো সুতা এখন আর চলে না, তার জায়গায় আমদানি করা নতুন সুতা বিক্রি হয়; তবে পুরান ঢাকার গায়ে গায়ে লাগানো বাড়িতে আতশবাজি ছোড়া একটা স্থায়ী সমস্যা।",
        "Another Daily Star piece says glass-coated string is no longer used and newer imported strings are sold instead, but fireworks remain a persistent problem because buildings in Old Dhaka stand close together.",
      ),
      source: DS_CELEB,
    },
  ],
  faq: [
    {
      q: l("সাকরাইন উৎসব কি?", "What is the Shakrain festival?"),
      a: l(
        "পুরান ঢাকার ঘুড়ি ওড়ানোর বার্ষিক উৎসব, যা পৌষের শেষ দিনে পৌষ সংক্রান্তিতে পালিত হয়।",
        "Old Dhaka's annual kite-flying festival, held on Poush Sankranti, the last day of Poush.",
      ),
    },
    {
      q: l("সাকরাইন কাকে বলে?", "What does Shakrain mean?"),
      a: l(
        "বাংলা সংক্রান্তি শব্দ থেকে নাম; সংস্কৃত সংক্রান্তির মানে চলা বা পেরিয়ে যাওয়া, যা সূর্যের রাশি বদলকে বোঝায়।",
        "The name comes from the Bengali Shonkranti, from Sanskrit Sankranti, meaning movement or passing, here the sun changing sign.",
      ),
    },
    {
      q: l("সাকরাইন উৎসব কত তারিখ?", "Which date is the Shakrain festival?"),
      a: l(
        "পৌষের শেষ দিন; ২০২৬ সালে ছিল ১৪ জানুয়ারি। ২০২৭ সালের কার্যক্রম আয়োজকেরা ঘোষণা করবেন, সংক্রান্তির দিন দেখো আমাদের পৌষ সংক্রান্তি ২০২৭ পাতায়।",
        "The last day of Poush; in 2026 it was 14 January. Organisers announce the 2027 programme; see our Poush Sankranti 2027 page for the Sankranti date.",
      ),
    },
    {
      q: l("সাকরাইন কাদের উৎসব?", "Whose festival is Shakrain?"),
      a: l(
        "শুরুটা হিন্দু সম্প্রদায়ের আচার হিসেবে, এখন পুরান ঢাকার পুরো সম্প্রদায় এটা পালন করে।",
        "It began as a Hindu community ritual and is now observed by the whole community of Old Dhaka.",
      ),
    },
    {
      q: l("সাকরাইন ২০২৬ কবে ছিল?", "When was Shakrain 2026?"),
      a: l(
        "বুধবার, ১৪ জানুয়ারি ২০২৬।",
        "Wednesday, 14 January 2026.",
      ),
    },
  ],
  related: [
    { href: "/poush-sankranti-2027", label: l("পৌষ সংক্রান্তি ২০২৭", "Poush Sankranti 2027") },
    { href: "/blog/poush-parbon-pithe-puli", label: l("পৌষ পার্বণ আর পিঠে", "Poush Parbon and pithe") },
    { href: "/puja/dhaka", label: l("ঢাকার পূজা", "Puja in Dhaka") },
  ],
  sources: [WIKI, GOETHE, DS_READIES, DS_SUBDUED, DS_2023, DS_CELEB, TBS_2021, BD_CAL, BDT, FE],
};
