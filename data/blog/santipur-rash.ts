// Blog: Santipur Rash Utsav. Facts from Incredible India, Wikipedia (Shantipur, Shakta Rash) and a devotional
// blog (Hindu Blog), fetched 12 Dec 2026 (AGENTS.md rule 1). Bhanga Rash is not described on any fetched page, so it is left out.

import type { Article } from "./types";
import type { L } from "@/lib/i18n";

const l = (bn: string, en: string): L => ({ bn, en });

const INCRED = {
  title: "Incredible India, Santipur and Nabadwip Raas Utsav",
  url: "https://www.incredibleindia.gov.in/en/festivals-and-events/west-bengal/santipur-and-nabadwip-raas-utsav",
};
const WIKI_SHANTIPUR = { title: "Wikipedia, Shantipur", url: "https://en.wikipedia.org/wiki/Shantipur" };
const WIKI_SHAKTA = { title: "Wikipedia, Shakta Rash", url: "https://en.wikipedia.org/wiki/Shakta_Rash" };
const HINDU_BLOG = {
  title: "Hindu Blog, Santipur Rash Yatra",
  url: "https://www.hindu-blog.com/2025/09/santipur-rash-yatra-in-bengal-living.html",
};

export const SANTIPUR_RASH: Article = {
  slug: "santipur-rash-utsav",
  published: "2026-12-12",
  updated: "2026-12-12",
  title: l(
    "শান্তিপুর রাস উৎসব: রাস কবে, কী দেখবে, কীভাবে যাবে",
    "Santipur Rash Utsav: Rash Yatra, Date and How to Reach",
  ),
  description: l(
    "শান্তিপুর রাস উৎসব কী, রাস মেলা, রাই রাজা শোভাযাত্রা, পুরনো মন্দির, তারিখ আর শান্তিপুর যাওয়ার সহজ পথ।",
    "Santipur Rash Utsav explained: Vaishnava Rash Yatra, Rai Raja procession, old temples, date and how to reach Santipur.",
  ),
  h1: l("শান্তিপুর রাস উৎসব", "Santipur Rash Utsav"),
  lead: l(
    "কার্তিক পূর্ণিমায় নদিয়ার শান্তিপুর সাজে রাধাকৃষ্ণের উৎসবে। কী হয়, কোথায় গেলে মজা, জেনে নাও।",
    "On Kartik Purnima, Santipur in Nadia turns to Radha and Krishna. Here is what happens and where to go.",
  ),
  icon: "🪔",
  body: [
    { kind: "h2", text: l("রাস পূর্ণিমা কী", "What is Rash Purnima") },
    {
      kind: "p",
      text: l(
        "রাস যাত্রা বা রাস উৎসব হল কৃষ্ণের সঙ্গে রাধা আর গোপীদের রাসলীলার স্মরণে ধর্মীয় আর সাংস্কৃতিক উৎসব। নদিয়া জেলার নবদ্বীপ আর শান্তিপুরে এটা হয় কার্তিক মাসের পূর্ণিমায়।",
        "Rash Yatra, also called Raas Utsav, is a religious and cultural festival remembering Krishna's Ras Leela with Radha and the gopis. In Nadia district it is held in Nabadwip and Santipur on the full moon of Kartik.",
      ),
      source: INCRED,
    },
    { kind: "h2", text: l("শান্তিপুরের বৈষ্ণব রাস", "Santipur's Vaishnava Rash") },
    {
      kind: "p",
      text: l(
        "শান্তিপুরে উৎসবের চেহারা বেশি বৈষ্ণব ঘরানার: ভক্তিগান, শোভাযাত্রা, আর রাই রাজা, যেখানে ছোট একটি মেয়ে রাধা সেজে শহর ঘোরে।",
        "In Santipur the festival leans Vaishnava: devotional singing, processions and the Rai Raja, in which a young girl dressed as Radha is taken through the town.",
      ),
      source: INCRED,
    },
    {
      kind: "p",
      text: l(
        "শান্তিপুরের রাসযাত্রার সঙ্গে অদ্বৈত আচার্যের বংশের যোগ আছে। অদ্বৈতের প্রপৌত্র মথুরেশ গোস্বামী চৈতন্য মহাপ্রভুর সঙ্গী ছিলেন। শহরের প্রধান বিগ্রহ রাধারমণ, যাঁর সেবা করেন বড় গোস্বামী পরিবার।",
        "Santipur's Rash Yatra is tied to the family of Advaita Acharya. His great-grandson Mathuresh Goswami was an associate of Chaitanya Mahaprabhu. The town's main deity is Radharaman, looked after by the Baro Gosai family.",
      ),
      source: WIKI_SHANTIPUR,
    },
    { kind: "h2", text: l("শোভাযাত্রা আর রাই রাজা", "The procession and Rai Raja") },
    {
      kind: "p",
      text: l(
        "ঢাক আর কীর্তনের সঙ্গে বিগ্রহ নিয়ে শোভাযাত্রা বের হয়। সিংহাসন সাজানো হয় পুরনো বেলজিয়ান কাচের বাতিদান আর ঝাড়বাতিতে, বিদ্যুতের আলোয় নয়। সোনার গয়না পরা রাই রাজার প্রথা প্রায় আড়াইশো বছরের পুরনো বলে বলা হয়।",
        "Deities are carried in procession with drums and kirtan. The thrones are lit by old Belgian glass candleholders and chandeliers instead of electric lights. The Rai Raja custom, with a girl in gold ornaments as Radha, is said to be about 250 years old.",
      ),
      source: WIKI_SHANTIPUR,
    },
    {
      kind: "p",
      text: l(
        "পূজা দুই ধরনের: গোস্বামী পরিবারের পুরনো বাড়িতে গোস্বামী পূজা, আর প্যান্ডেল, আলো আর ভাস্কর্য নিয়ে সবার জন্য বারোয়ারি পূজা। মাঝের এই ভাগটা মাথায় রাখলে ঘোরা সহজ হয়।",
        "Worship comes in two kinds: Goswami Pujas in the families' ancestral homes, and community Baroyari Pujas with pandals, lights and sculptures. Keeping this split in mind makes planning your walk easier.",
      ),
      source: HINDU_BLOG,
    },
    { kind: "h2", text: l("পুরনো মন্দির আর বাড়ি", "Old temples and houses") },
    {
      kind: "list",
      items: [
        l(
          "পাটেশ্বরী কালী মন্দির: শহরের সবচেয়ে পুরনো মন্দিরগুলোর একটি, ষোড়শ শতকের বলে বলা হয়, আঁকা কালীপট।",
          "Pateswari Mandir: one of the oldest temples in town, dated to the 16th century, with a painted image of Kali.",
        ),
        l(
          "মদনগোপাল: বিশ্বাস করা হয় অদ্বৈত আচার্য নিজে এই বিগ্রহের পূজা করতেন; সেবা চলে তাঁর দ্বিতীয় ছেলে কৃষ্ণ মিশ্রের বংশে।",
          "Madan Gopal: believed to have been worshipped by Advaita Acharya himself, now kept in the line of his second son Krishna Mishra.",
        ),
        l(
          "শ্যামচাঁদ মন্দির আর শ্যামরাই জিউ: শহরের আরও দুটি পরিচিত মন্দির।",
          "Shyamchand Mandir and Shyamrai jiu: two more well-known temples in town.",
        ),
      ],
      source: WIKI_SHANTIPUR,
    },
    { kind: "h2", text: l("নবদ্বীপের শাক্ত রাসের সঙ্গে তফাত", "How it differs from Nabadwip's Shakta Rash") },
    {
      kind: "p",
      text: l(
        "নবদ্বীপে রাসের শাক্ত রূপ বেশি চোখে পড়ে, যেখানে দুর্গা, কালী, লক্ষ্মীর মতো দেবীর বিশাল মাটির মূর্তি গড়া হয়। শান্তিপুর তুলনায় বৈষ্ণব ঘরানার। আরও জানতে পড়ো আমাদের নবদ্বীপের শাক্ত রাসের লেখা।",
        "Nabadwip is better known for the Shakta form, with large clay idols of goddesses such as Durga, Kali and Lakshmi, while Santipur leans Vaishnava. Read more in our Nabadwip Shakta Rash article.",
      ),
      source: WIKI_SHAKTA,
    },
    { kind: "h2", text: l("শান্তিপুর রাস কবে", "When is Santipur Rash") },
    {
      kind: "p",
      text: l(
        "রাস পড়ে কার্তিক পূর্ণিমায়, মানে নভেম্বরের দিকে। উৎসবের প্রধান দিনগুলো তিন দিনের, আর রাস মেলা চলে কয়েক সপ্তাহ। ২০২৭ সালের নির্দিষ্ট দিন আমাদের রাস পূর্ণিমা ২০২৭ পাতায় আছে। পঞ্জিকা আর স্থানীয় আয়োজকদের ঘোষণা অনুযায়ী দিন একটু এদিক ওদিক হতে পারে।",
        "Rash falls on Kartik Purnima, in November. The main festivities run three days and the Rash Mela lasts several weeks. For the exact 2027 day, see our Rash Purnima 2027 page; panchangas and local organisers can differ a little.",
      ),
      source: HINDU_BLOG,
    },
    { kind: "h2", text: l("শান্তিপুর যাওয়ার উপায়", "How to reach Santipur") },
    {
      kind: "list",
      items: [
        l(
          "ট্রেন: শিয়ালদা মেইন শাখা থেকে ইএমইউ ট্রেনে শান্তিপুর স্টেশন।",
          "Train: Shantipur station is served by EMU trains from Sealdah (Main section).",
        ),
        l(
          "সড়ক: শহরের ওপর দিয়ে জাতীয় সড়ক ১২ গেছে; রানাঘাট, কৃষ্ণনগর, হাবড়া, কল্যাণী, চাকদহ প্রভৃতি জায়গা থেকে বেসরকারি বাস চলে।",
          "Road: National Highway 12 passes through town, and private buses run from Ranaghat, Krishnanagar, Habra, Kalyani, Chakdah and other towns.",
        ),
        l(
          "বিমান: কাছের বিমানবন্দর কলকাতার নেতাজি সুভাষচন্দ্র বসু আন্তর্জাতিক বিমানবন্দর।",
          "Air: the nearest airport is Netaji Subhas Chandra Bose International Airport, Kolkata.",
        ),
      ],
      source: WIKI_SHANTIPUR,
    },
    {
      kind: "tip",
      text: l(
        "রাসের রাতে সন্ধ্যার পর ভিড় বাড়ে, তাই ফেরার ট্রেনের সময় আগে দেখে নিও। দিনের আলোয় পুরনো মন্দির আর গোস্বামী বাড়ি দেখে নাও, সন্ধ্যায় আলো আর শোভাযাত্রার জন্য থেকে যাও। আয়োজকদের সময়সূচি আগে থেকে জেনে যাওয়াই ভালো।",
        "Crowds grow after dusk on Rash nights, so check your return train in advance. See the old temples and Goswami houses by day and stay on for the lights and procession in the evening. Confirm the organisers' schedule before you travel.",
      ),
    },
  ],
  faq: [
    {
      q: l("শান্তিপুর রাস উৎসব কী?", "What is Santipur Rash Utsav?"),
      a: l(
        "কার্তিক পূর্ণিমায় নদিয়ার শান্তিপুরে রাধাকৃষ্ণের রাসলীলা স্মরণ করে হওয়া উৎসব, যার রং মূলত বৈষ্ণব।",
        "A festival on Kartik Purnima in Santipur, Nadia, remembering Radha and Krishna's Ras Leela, with a mainly Vaishnava character.",
      ),
    },
    {
      q: l("শান্তিপুর রাস কবে?", "Santipur rash yatra date: when is it?"),
      a: l(
        "কার্তিক পূর্ণিমায়। ২০২৭ সালের দিন দেখো আমাদের রাস পূর্ণিমা ২০২৭ পাতায়।",
        "On Kartik Purnima. For the 2027 day, see our Rash Purnima 2027 page.",
      ),
    },
    {
      q: l("শান্তিপুর রাস মেলা কতদিন চলে?", "How long does the Santipur Rash Mela last?"),
      a: l(
        "একটি সূত্র অনুযায়ী প্রধান উৎসব তিন দিনের আর মেলা কয়েক সপ্তাহ চলে।",
        "One source says the main festivities last three days and the mela several weeks.",
      ),
    },
    {
      q: l("শান্তিপুর রাস ২০২৭ কবে?", "Santipur rash 2027: which day?"),
      a: l(
        "রাস পড়ে কার্তিক পূর্ণিমায়। নির্দিষ্ট দিন আর সময়ের জন্য রাস পূর্ণিমা ২০২৭ পাতা দেখো।",
        "Rash falls on Kartik Purnima. See the Rash Purnima 2027 page for the exact day.",
      ),
    },
    {
      q: l("রাই রাজা কী?", "What is the Rai Raja?"),
      a: l(
        "রাধার প্রতীক হিসেবে সোনার গয়নায় সাজানো একটি ছোট মেয়েকে সিংহাসনে করে শহর ঘোরানোর প্রথা।",
        "A custom in which a young girl, dressed in gold as Radha, is carried through town on a throne.",
      ),
    },
  ],
  related: [
    { href: "/rash-purnima-2027", label: l("রাস পূর্ণিমা ২০২৭", "Rash Purnima 2027") },
    { href: "/blog/nabadwip-shakta-rash", label: l("নবদ্বীপের শাক্ত রাস", "Nabadwip Shakta Rash") },
    { href: "/purnima-2027", label: l("পূর্ণিমা ২০২৭", "Purnima 2027") },
  ],
  sources: [INCRED, WIKI_SHANTIPUR, WIKI_SHAKTA, HINDU_BLOG],
};
