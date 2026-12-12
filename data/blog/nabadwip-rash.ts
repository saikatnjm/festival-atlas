// Blog: Nabadwip Rash Purnima (Shakta Rash). Facts from Wikipedia "Shakta Rash", Wikipedia "Nabadwip" (Wikiwand copy) and Incredible India, fetched 12 Dec 2026 (AGENTS.md rule 1).

import type { Article } from "./types";
import type { L } from "@/lib/i18n";

const l = (bn: string, en: string): L => ({ bn, en });

const WIKI_SHAKTA = { title: "Wikipedia, Shakta Rash", url: "https://en.wikipedia.org/wiki/Shakta_Rash" };
const WIKI_NABADWIP = { title: "Wikipedia (via Wikiwand), Nabadwip", url: "https://www.wikiwand.com/en/articles/Nabadwip" };
const INCREDIBLE = {
  title: "Incredible India, Santipur and Nabadwip Raas Utsav",
  url: "https://www.incredibleindia.gov.in/en/festivals-and-events/west-bengal/santipur-and-nabadwip-raas-utsav",
};

export const NABADWIP_RASH: Article = {
  slug: "nabadwip-shakta-rash",
  published: "2026-12-12",
  updated: "2026-12-12",
  title: l("নবদ্বীপ রাস পূর্ণিমা: শাক্ত রাস আর বিশাল প্রতিমা", "Nabadwip Rash Purnima: Shakta Rash and Giant Idols"),
  description: l(
    "নবদ্বীপ রাস পূর্ণিমায় কেন কৃষ্ণের বদলে দেবীর বিশাল মাটির প্রতিমা পুজো হয়, কবে হয় আর কীভাবে যাবে, সহজ ভাষায়।",
    "Nabadwip Rash Purnima explained: why huge clay goddess idols are worshipped, how it began, when it falls and how to reach Nabadwip.",
  ),
  h1: l("নবদ্বীপ রাস পূর্ণিমা", "Nabadwip Rash Purnima"),
  lead: l(
    "নবদ্বীপের রাস মানে শুধু কৃষ্ণলীলা নয়; এখানে কার্তিক পূর্ণিমায় দেবীর বিশাল মাটির প্রতিমা পুজো হয়। একে বলে শাক্ত রাস।",
    "Rash in Nabadwip is not only about Krishna. On Kartik Purnima the town worships large clay idols of the goddess, a tradition called Shakta Rash.",
  ),
  icon: "🪔",
  body: [
    { kind: "h2", text: l("শাক্ত রাস কী", "What is Shakta Rash") },
    {
      kind: "p",
      text: l(
        "শাক্ত রাস বা রাস কালী পুজো বছরে একবার হওয়া বাঙালি হিন্দু উৎসব, যেখানে শক্তির আরাধনা হয়। দুর্গাপুজো আর কালীপুজোর পরে শাক্ত ঐতিহ্যের ধারাবাহিকতা হিসেবে একে ধরা হয়। নবদ্বীপ আর শান্তিপুরে এটা বিশেষভাবে পালিত হয়।",
        "Shakta Rash, also called Rash Kali Puja, is a yearly Bengali Hindu festival devoted to Shakti. It is seen as a continuation of the Shakta traditions of Durga Puja and Kali Puja, and it is celebrated in a distinctive way in Nabadwip and Santipur.",
      ),
      source: WIKI_SHAKTA,
    },
    { kind: "h2", text: l("নবদ্বীপের রাস কেন আলাদা", "Why Nabadwip's Rash is different") },
    {
      kind: "p",
      text: l(
        "শুরুর দিকের রাস ছিল বৈষ্ণব উৎসব; নবদ্বীপে চৈতন্য মহাপ্রভু কৃষ্ণের লীলা স্মরণে এটা শুরু করেছিলেন বলে বলা হয়। তখন পুজো হতো পট বা আঁকা পটচিত্রকে ঘিরে, তাই শাক্তদের মধ্যে নাম হয় পট পূর্ণিমা। পরে নবদ্বীপে কুমোররা বসতি গড়লে আর মহারাজা কৃষ্ণচন্দ্রের পৃষ্ঠপোষকতা পেলে মাটির প্রতিমা পুজোর চল শিকড় গাড়ে।",
        "Early Rash was a Vaishnava festival, said to have been started in Nabadwip by Chaitanya Mahaprabhu to recall Krishna's divine play. Worship then centred on painted scrolls (pot), which is why Shaktas call it Pot Purnima. Later, potters settled in Nabadwip with the backing of Maharaja Krishnachandra, and clay idol worship took root.",
      ),
      source: WIKI_SHAKTA,
    },
    {
      kind: "p",
      text: l(
        "ইনক্রেডিবল ইন্ডিয়ার বর্ণনায় নবদ্বীপের এই রূপের নাম শাক্ত রাস। কৃষ্ণভক্তির পাশাপাশি এখানে দুর্গা, কালী আর লক্ষ্মীর মতো দেবীর মাটির প্রতিমা পুজো হয়, আর শহরে কয়েকশো শিল্পসম্মত প্রতিমা ও প্যান্ডেল থাকে। ওই পাতা অনুযায়ী এতে বৈষ্ণব আর শাক্ত দুই ধারার মিশেল দেখা যায়।",
        "Incredible India calls Nabadwip's form Shakta Ras. Alongside Krishna devotion, clay idols of goddesses such as Durga, Kali and Lakshmi are worshipped, and the town has hundreds of artistic idols and pandals. The page says it blends Vaishnavite and Shakta traditions.",
      ),
      source: INCREDIBLE,
    },
    { kind: "h2", text: l("বিশাল প্রতিমা আর দেবীর নানা রূপ", "Giant idols and the many forms of the goddess") },
    {
      kind: "p",
      text: l(
        "এই উৎসবের মূল আকর্ষণ শক্তির নানা রূপের বড় মাটির প্রতিমা বানানো। প্রতিমা বিশাল হলেও হালকা, আর তার অনুপাত, ভারসাম্য আর সূক্ষ্ম কাজের জন্য প্রশংসা আছে। কুমোরদের দক্ষতাকে বংশপরম্পরায় পাওয়া ঐতিহ্য বলা হয়েছে। প্রতিমার কোনো নির্দিষ্ট উচ্চতার মাপ আমরা কোনো উৎসে পাইনি, তাই সংখ্যা দিচ্ছি না।",
        "The core of the festival is making large clay idols of Shakti's forms. The idols are huge yet light, and are praised for their proportion, balance and fine detail. The potters' skill is described as an inherited family tradition. We found no sourced height figure, so we give no numbers.",
      ),
      source: WIKI_SHAKTA,
    },
    {
      kind: "p",
      text: l(
        "উনিশ শতকের বিবরণে দুর্গা, বিন্ধ্যবাসিনী, কালী, জগদ্ধাত্রী আর অন্নপূর্ণা বিশেষ জনপ্রিয় প্রতিমা হিসেবে এসেছে। কালী প্রতিমা এতটাই প্রধান যে উৎসবকে লোকে রাস কালী পুজোও বলে।",
        "Nineteenth-century accounts name Durga, Bindhyabasini, Kali, Jagadhatri and Annapurna as especially popular idols. Kali idols stand out so much that the festival is also popularly called Ras Kali puja.",
      ),
      source: WIKI_SHAKTA,
    },
    { kind: "h2", text: l("নামকরা প্রতিমা আর পুজো", "Well-known idols and pujas") },
    {
      kind: "list",
      items: [
        l(
          "মহারাজা কৃষ্ণচন্দ্র নবদ্বীপে অন্তত তিনটি কালীপুজো চালু করেন: আলানিয়া কালী, বড় শ্যামা মা আর চারিচড়া পাড়ার ভদ্রকালী।",
          "Maharaja Krishnachandra introduced at least three Kali pujas in Nabadwip: Alaniya Kali, Baro Shyama Mata and Bhadra Kali of Charichara Para.",
        ),
        l(
          "তাঁর নাতি ঈশান চন্দ্র যোগ করেন হরিসভা পাড়ার ভদ্রকালী আর ব্যাদরা পাড়ার নৃত্যকালী।",
          "His grandson Ishan Chandra added Bhadra Kali of Harisabha Para and Nritya Kali of Byadra Para.",
        ),
        l(
          "পুরাঙ্গঞ্জের বিন্ধ্যবাসিনী ১৮৭১ সালে গঙ্গার ভাঙনের পরে শ্রীবাসাঙ্গনে সরে যায়। পরে পুজো কমিটি ভাগ হয়; এক দল বিন্ধ্যবাসিনীর পুজো চালায়, আরেক দল জগন্নাথতলার কাছে গৌরাঙ্গিনীর পুজো শুরু করে।",
          "Purangunge's Bindhyabasini was moved to Sribasangan after the Ganges eroded the area in 1871. The puja committee later split: one group kept worshipping Bindhyabasini and another began Gourangini worship near Jognathtala.",
        ),
      ],
      source: WIKI_SHAKTA,
    },
    {
      kind: "p",
      text: l(
        "এই কালীপুজোগুলো আগে অমাবস্যার রাতে হতো, পরে কার্তিক পূর্ণিমার রাতেও সরে আসে। নদিয়ার মহারাজা সেরা প্রতিমার জন্য পুরস্কার দিতেন, বিচার হতো পোড়ামাতলায়।",
        "These Kali pujas were first held on Amavasya night and later also moved to Kartik Purnima night. The Maharaja of Nadia gave awards for outstanding idols, judged at Poramatala.",
      ),
      source: WIKI_SHAKTA,
    },
    { kind: "h2", text: l("শোভাযাত্রা আর বিসর্জন", "Procession and immersion") },
    {
      kind: "p",
      text: l(
        "উৎসবের অঙ্গ হিসেবে পুজো, শোভাযাত্রা আর প্রতিমা বিসর্জনের কথা আছে। রাস পূর্ণিমা বা কার্তিক পূর্ণিমার পরে বিসর্জনের এই পর্বের নাম আরং। কোন পথে শোভাযাত্রা যায় তার বিস্তারিত তথ্য আমরা কোনো উৎসে পাইনি। ইনক্রেডিবল ইন্ডিয়া যে রাই রাজা শোভাযাত্রার বর্ণনা দিয়েছে, সেটা শান্তিপুরের, নবদ্বীপের নয়।",
        "Puja, processions and immersion of idols are listed as part of the festival. The immersion that follows Rash Purnima or Kartik Purnima is called Arong. We found no sourced detail on procession routes. The Rai Raja procession that Incredible India describes belongs to Santipur, not Nabadwip.",
      ),
      source: WIKI_SHAKTA,
    },
    { kind: "h2", text: l("নবদ্বীপ আর চৈতন্যের কথা", "Nabadwip and Chaitanya") },
    {
      kind: "p",
      text: l(
        "নবদ্বীপ নদিয়া জেলার ঐতিহ্যবাহী শহর, হুগলি নদীর পশ্চিম পাড়ে। বৈষ্ণব সাধক আর ভক্তি আন্দোলনের মুখ চৈতন্য মহাপ্রভু (১৪৮৬–১৫৩৪) এখানে জন্মেছিলেন। শাক্ত রাসকেই শহরের সবচেয়ে বিখ্যাত উৎসব বলা হয়।",
        "Nabadwip is a heritage town in Nadia district, on the western bank of the Hooghly. The Vaishnava saint and Bhakti figure Chaitanya Mahaprabhu (1486 to 1534) was born here. Shakta Rash is described as the town's most celebrated festival.",
      ),
      source: WIKI_NABADWIP,
    },
    { kind: "h2", text: l("কবে হয়: রাস যাত্রার তারিখ", "When it happens: Rash Yatra date") },
    {
      kind: "p",
      text: l(
        "রাস হয় কার্তিক মাসের পূর্ণিমায়, নভেম্বর মাসে পড়ে। নবদ্বীপে এটা দুর্গাপুজোর ৩৫ দিন পরে বা কালীপুজোর ১৫ দিন পরে। বাংলা পঞ্জিকা অনুযায়ী উইকিপিডিয়া ২০২৭ সালের তারিখ দিয়েছে ১৪ নভেম্বর। পঞ্জিকাভেদে তারিখ বদলাতে পারে, তাই আমাদের রাস পূর্ণিমা ২০২৭ পাতা দেখে নিও।",
        "Rash falls on Kartik Purnima, the full moon of the Kartik month, in November. In Nabadwip it comes 35 days after Durga Puja, or 15 days after Kali Puja. Wikipedia lists 14 November 2027, per Bengali calendars. Dates can differ between panjikas, so check our Rash Purnima 2027 page.",
      ),
      source: WIKI_SHAKTA,
    },
    {
      kind: "p",
      text: l(
        "ইনক্রেডিবল ইন্ডিয়ার পাতায় নবদ্বীপ-শান্তিপুর রাস উৎসবের তারিখ ২৪ থেকে ২৭ নভেম্বর ২০২৬ লেখা, অর্থাৎ উৎসব কয়েক দিন ধরে চলে।",
        "Incredible India lists the Nabadwip and Santipur Raas Utsav as 24 to 27 November 2026, so the festival runs over several days.",
      ),
      source: INCREDIBLE,
    },
    { kind: "h2", text: l("কীভাবে যাবে", "How to reach Nabadwip") },
    {
      kind: "list",
      items: [
        l(
          "ট্রেনে: প্রধান স্টেশন নবদ্বীপ ধাম, বান্ডেল-কাটোয়া শাখা লাইনে। হাওড়া থেকে ১০৫ কিমি আর শিয়ালদহ থেকে ১১২ কিমি।",
          "By train: the main station is Nabadwip Dham on the Bandel-Katwa Branch Line, 105 km from Howrah and 112 km from Sealdah.",
        ),
        l(
          "বাসে: বাস স্ট্যান্ড থেকে কৃষ্ণনগর আর শান্তিপুরের মতো কাছের শহরে যাওয়া যায়, আবার বর্ধমান, দুর্গাপুর, আসানসোল আর শিলিগুড়ির মতো দূরের রুটও আছে।",
          "By bus: the bus stand links to nearby towns like Krishnanagar and Shantipur, and to longer routes such as Bardhaman, Durgapur, Asansol and Siliguri.",
        ),
      ],
      source: WIKI_NABADWIP,
    },
    {
      kind: "p",
      text: l(
        "আকাশপথে কাছের বিমানবন্দর কলকাতার নেতাজি সুভাষচন্দ্র বসু আন্তর্জাতিক বিমানবন্দর।",
        "By air, the gateway is Netaji Subhas Chandra Bose International Airport in Kolkata.",
      ),
      source: INCREDIBLE,
    },
    {
      kind: "tip",
      text: l(
        "পূর্ণিমার রাতে ভিড় সবচেয়ে বেশি হওয়ার কথা, তাই আগে থেকে ফেরার ট্রেন বা বাসের খোঁজ নিয়ে রেখো। দলছুট হলে কোথায় দেখা করবে আগেই ঠিক করে নাও, ফোনে চার্জ রেখো আর দামি জিনিস বাড়িতে রেখে যেও।",
        "Expect the biggest crowds on the full-moon night, so check your return train or bus beforehand. Agree on a meeting spot in case you get separated, keep your phone charged and leave valuables at home.",
      ),
    },
  ],
  faq: [
    {
      q: l("নবদ্বীপ রাস পূর্ণিমা কী?", "What is Nabadwip Rash Purnima?"),
      a: l(
        "কার্তিক পূর্ণিমায় নবদ্বীপে শক্তির বিশাল মাটির প্রতিমা পুজোর উৎসব, যার নাম শাক্ত রাস।",
        "A Kartik Purnima festival in Nabadwip where large clay idols of Shakti are worshipped, known as Shakta Rash.",
      ),
    },
    {
      q: l("নবদ্বীপ রাস যাত্রা ২০২৭ কবে?", "Nabadwip Rash Yatra date 2027?"),
      a: l(
        "উইকিপিডিয়া বাংলা পঞ্জিকা ধরে ১৪ নভেম্বর ২০২৭ লিখেছে। আমাদের রাস পূর্ণিমা ২০২৭ পাতায় আপডেট দেখে নিও।",
        "Wikipedia lists 14 November 2027 per Bengali calendars. Check our Rash Purnima 2027 page for updates.",
      ),
    },
    {
      q: l("শাক্ত রাস কী আর বৈষ্ণব রাসের থেকে কীভাবে আলাদা?", "What is Shakta Rash and how is it different from Vaishnava Rash?"),
      a: l(
        "প্রথম দিকের রাস ছিল কৃষ্ণলীলার বৈষ্ণব উৎসব। নবদ্বীপে পরে দেবীর মাটির প্রতিমা পুজো জনপ্রিয় হয়, সেটাই শাক্ত রাস।",
        "Early Rash was a Vaishnava festival of Krishna's play. In Nabadwip, worship of clay goddess idols grew later, and that is Shakta Rash.",
      ),
    },
    {
      q: l("রাস মেলা কোথায় হয়?", "Where is the Rash mela held?"),
      a: l(
        "ইনক্রেডিবল ইন্ডিয়া নবদ্বীপ আর শান্তিপুরের রাস উৎসবে রাস মেলা, সাংস্কৃতিক অনুষ্ঠান আর সমাবেশের কথা বলেছে।",
        "Incredible India mentions a Rash mela, cultural performances and community gatherings at the Nabadwip and Santipur Raas Utsav.",
      ),
    },
    {
      q: l("কলকাতা থেকে নবদ্বীপ কীভাবে যাব?", "How do I get to Nabadwip from Kolkata?"),
      a: l(
        "ট্রেনে নবদ্বীপ ধাম স্টেশন, হাওড়া থেকে ১০৫ কিমি আর শিয়ালদহ থেকে ১১২ কিমি।",
        "By train to Nabadwip Dham, 105 km from Howrah and 112 km from Sealdah.",
      ),
    },
  ],
  related: [
    { href: "/rash-purnima-2027", label: l("রাস পূর্ণিমা ২০২৭", "Rash Purnima 2027") },
    { href: "/blog/santipur-rash-utsav", label: l("শান্তিপুর রাস উৎসব", "Santipur Rash Utsav") },
    { href: "/blog/mayapur-iskcon-chandrodaya-temple", label: l("মায়াপুর ইসকন", "Mayapur ISKCON") },
  ],
  sources: [WIKI_SHAKTA, WIKI_NABADWIP, INCREDIBLE],
};
