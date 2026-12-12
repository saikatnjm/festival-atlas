// Blog: Saraswati Puja wishes in Bengali. The wishes are our own writing; factual lines come from pages fetched on 12 Dec 2026 (AGENTS.md rule 1).

import type { Article } from "./types";
import type { L } from "@/lib/i18n";

const l = (bn: string, en: string): L => ({ bn, en });

const WIKI_PUJA = { title: "Wikipedia, Saraswati Puja", url: "https://en.wikipedia.org/wiki/Saraswati_Puja" };
const WIKIWAND_VP = { title: "Wikiwand, Vasant Panchami", url: "https://www.wikiwand.com/en/Vasant_Panchami" };
const KOL_FEAST = {
  title: "My Kolkata, Khichuri, Kuler Chutney, Jora Ilish and Gota Seddho: Saraswati Puja feast (14 Feb 2024)",
  url: "https://obeta.ttef.in/my-kolkata/food/khichuri-kuler-chutney-jora-ilish-and-gota-seddho-the-dishes-that-make-up-the-bengali-saraswati-puja-feast/cid/2000487",
};
const SLURRP_BER = {
  title: "Slurrp, Why Bengalis refrain from eating ber before Vasant Panchami",
  url: "https://www.slurrp.com/article/heres-why-bengalis-refrain-from-eating-ber-fruit-on-vasant-panchami-1643298390679",
};

export const SARASWATI_WISHES: Article = {
  slug: "saraswati-puja-wishes-bengali",
  published: "2026-12-12",
  updated: "2026-12-12",
  title: l("সরস্বতী পূজার শুভেচ্ছা বার্তা: শুভ বসন্ত পঞ্চমী", "Saraswati Puja Wishes in Bengali: Subho Basant Panchami"),
  description: l(
    "সরস্বতী পূজার শুভেচ্ছা বার্তা: বন্ধু, বড়দের, পড়ুয়াদের জন্য আর মজার ক্যাপশন। কপি করে পাঠাও, শুভ বসন্ত পঞ্চমী।",
    "Saraswati Puja wishes in Bengali for friends, elders and students, plus funny lines and photo captions. Copy, send, and say subho Basant Panchami.",
  ),
  h1: l("সরস্বতী পূজার শুভেচ্ছা বার্তা", "Saraswati Puja wishes in Bengali"),
  lead: l(
    "বন্ধু, বড়, পড়ুয়া আর খিচুড়ি-প্রেমীদের জন্য কুড়িটা নিজের হাতে লেখা বার্তা। পছন্দেরটা কপি করে পাঠিয়ে দাও।",
    "Twenty wishes written from scratch for friends, elders, students and khichuri lovers. Copy the one you like and send it.",
  ),
  icon: "💛",
  body: [
    { kind: "h2", text: l("শুভ বসন্ত পঞ্চমী মানে কী", "What Subho Basant Panchami means") },
    {
      kind: "p",
      text: l(
        "বসন্ত পঞ্চমী বসন্তের প্রস্তুতির শুরু। দিনটা পড়ে মাঘ মাসের শুক্লপক্ষের পঞ্চমীতে, আর এটা মূলত জ্ঞান, সংগীত আর কলার দেবী সরস্বতীর পুজো।",
        "Vasant Panchami marks the start of preparations for spring. It falls on the fifth day of the bright half of Magha and is largely devoted to Saraswati, goddess of knowledge, music and the arts.",
      ),
      source: WIKIWAND_VP,
    },
    {
      kind: "p",
      text: l(
        "পশ্চিমবঙ্গের বেশির ভাগ স্কুলে নিজেদের চত্বরে সরস্বতী পুজো হয়, আর বাংলাদেশে অনেক স্কুল-বিশ্ববিদ্যালয় ছুটি আর বিশেষ পুজোর মধ্যে দিয়ে দিনটা পালন করে। তাই শুভেচ্ছা পাঠানোর চল স্কুলের বন্ধুদের থেকেই শুরু হয়।",
        "Most schools in West Bengal hold a Saraswati puja on their grounds, and in Bangladesh many schools and universities observe the day with a holiday and a special puja. That is why wishes usually start flowing among school friends.",
      ),
      source: WIKI_PUJA,
    },
    {
      kind: "p",
      text: l(
        "হলুদ রঙটা এই দিনের পরিচয়। সরষে ফুলের হলুদ আর দেবীর প্রিয় রঙের সঙ্গে মিলিয়ে লোকে হলুদ পোশাক পরে, হলুদ খাবার খায়।",
        "Yellow is the colour of the day. People wear yellow and eat yellow foods, linked to the mustard flowers of the season and to the goddess's favourite colour.",
      ),
      source: WIKI_PUJA,
    },
    { kind: "h2", text: l("বন্ধুদের জন্য শুভেচ্ছা", "Wishes for friends") },
    {
      kind: "list",
      items: [
        l(
          "শুভ সরস্বতী পূজা! আজ হলুদ পরে বেরোও, আর অন্তত একবার পুরোনো ক্লাসরুমের গল্প মনে কোরো।",
          "Shubho Saraswati Puja! Wear yellow today and remember at least one old classroom story.",
        ),
        l(
          "বসন্ত এসে গেছে, তোমার জীবনেও আসুক নতুন রঙ আর নতুন সুর। শুভ বসন্ত পঞ্চমী।",
          "Spring is here; may new colours and new tunes come into your life too. Subho Basant Panchami.",
        ),
        l(
          "স্কুলের সেই পুজোর সকালগুলো আর ফেরে না, কিন্তু বন্ধুত্বটা ঠিক আগের মতোই আছে। শুভ সরস্বতী পূজা।",
          "Those school puja mornings do not come back, but our friendship is exactly as it was. Shubho Saraswati Puja.",
        ),
        l(
          "মা সরস্বতী তোমার মাথায় বুদ্ধি আর মনে শান্তি দিন। আর আমার জন্য একটু বাড়তি বুদ্ধি রেখো।",
          "May Maa Saraswati give you wisdom and a calm mind. And keep a little extra wisdom aside for me.",
        ),
      ],
    },
    { kind: "h2", text: l("পরিবার আর বড়দের জন্য", "For family and elders") },
    {
      kind: "list",
      items: [
        l(
          "প্রণাম নিও। মা সরস্বতীর আশীর্বাদে আমাদের সবার ঘরে শান্তি আর আলো থাকুক। শুভ বসন্ত পঞ্চমী।",
          "Pranam. By Maa Saraswati's blessings, may peace and light stay in every home of ours. Subho Basant Panchami.",
        ),
        l(
          "তোমার আশীর্বাদ আর মায়ের কৃপা, এই দুটো থাকলে আমার আর কিছু লাগে না। শুভ সরস্বতী পূজা।",
          "Your blessings and the goddess's grace are all I need. Shubho Saraswati Puja.",
        ),
        l(
          "আজ অঞ্জলির পর একসঙ্গে বসে ভোগ খাব, এই অপেক্ষাটাই সবচেয়ে মিষ্টি। শুভ সরস্বতী পূজা।",
          "I am looking forward to sitting down together for bhog after anjali, and that wait is the sweetest part. Shubho Saraswati Puja.",
        ),
        l(
          "আজ তোমাদের সবার আশীর্বাদ নিয়ে দিন শুরু করলাম। মা সরস্বতী সবাইকে ভালো রাখুন।",
          "I started the day with all of your blessings. May Maa Saraswati keep everyone well.",
        ),
        l(
          "ছোটবেলার মতো আজও তোমার হাত ধরে পুজোর ফুল তুলতে ইচ্ছে করছে। ভালো থেকো, শুভ বসন্ত পঞ্চমী।",
          "I still wish I could pick puja flowers holding your hand, like when I was little. Stay well, subho Basant Panchami.",
        ),
      ],
    },
    { kind: "h2", text: l("পড়ুয়াদের জন্য", "For students") },
    {
      kind: "list",
      items: [
        l(
          "মা সরস্বতী তোমার কলমে জোর দিন আর খাতায় আত্মবিশ্বাস। পরীক্ষার জন্য অনেক শুভকামনা।",
          "May Maa Saraswati give strength to your pen and confidence to your answer sheet. Best wishes for your exams.",
        ),
        l(
          "আজ বই বিশ্রামে, কাল থেকে আবার নতুন উদ্যমে। শুভ সরস্বতী পূজা, মন দিয়ে পড়ো।",
          "Books rest today, and from tomorrow you start again with fresh energy. Shubho Saraswati Puja, study well.",
        ),
        l(
          "বড় হওয়ার পথে প্রতিটা প্রশ্নের উত্তর মিলুক, আর না মিললেও সাহস না হারাক। শুভ বসন্ত পঞ্চমী।",
          "May every question on your way to growing up find an answer, and may you keep your courage even when it does not. Subho Basant Panchami.",
        ),
      ],
    },
    { kind: "h2", text: l("মজার শুভেচ্ছা: খিচুড়ি, কুল আর পরীক্ষার ভয়", "Funny wishes: khichuri, kul and exam nerves") },
    {
      kind: "p",
      text: l(
        "মজার বার্তাগুলো দুটো চালু রীতি নিয়ে। প্রথমটা কুল: বাঙালিরা অনেকে পুজোর আগে কুল খায় না, কারণ ফলটা আগে দেবীকে নিবেদন করা হয়। একটা গল্প আছে যে আগে খেলে নাকি নম্বর কমে যায়, যদিও এটা আসলে বাচ্চাদের আগেভাগে কুল খাওয়া আটকানোর কৌশল বলেই মনে করা হয়।",
        "The funny lines play on two familiar customs. The first is kul: many Bengalis avoid eating it before the puja because the fruit is first offered to the goddess. One story says eating it early lowers your marks, though it is thought to have been a way to stop children snacking early.",
      ),
      source: SLURRP_BER,
    },
    {
      kind: "p",
      text: l(
        "দ্বিতীয়টা খিচুড়ি। ভোগের খিচুড়িকে সরস্বতী পুজোর ভোজের মূল আকর্ষণ বলা হয়েছে, সঙ্গে সাধারণত বেগুনি আর কুলের চাটনি থাকে।",
        "The second is khichuri: bhoger khichuri is described as the highlight of the festival feast, usually served with beguni and kul chutney.",
      ),
      source: KOL_FEAST,
    },
    {
      kind: "list",
      items: [
        l(
          "কুল এখনও মুখে তুলিনি, মা সরস্বতী সাক্ষী। এবার অন্তত খিচুড়িতে একটা বাড়তি হাতা পাওয়া উচিত। শুভ সরস্বতী পূজা!",
          "I have not touched a single kul yet, Maa Saraswati is my witness. I deserve an extra ladle of khichuri for it. Shubho Saraswati Puja!",
        ),
        l(
          "অঞ্জলির আগে কুল খেয়ে ফেলার লোভ আর পরীক্ষার আগের রাতে সিলেবাস শেষ করার প্রতিজ্ঞা, দুটোই আজ পরীক্ষায় পড়বে। সাবধানে থেকো!",
          "The temptation to eat kul before anjali and the vow to finish the syllabus the night before the exam get tested today. Stay strong!",
        ),
        l(
          "আজ মা সরস্বতীর কাছে একটাই প্রার্থনা: পরীক্ষায় যেন সেই প্রশ্নটাই আসে, যেটা আমি পড়েছি। শুভ বসন্ত পঞ্চমী।",
          "My only prayer to Maa Saraswati today: let the exam ask the one question I actually studied. Subho Basant Panchami.",
        ),
        l(
          "বই মায়ের পায়ে রেখে এসেছি, এখন যা হওয়ার মা-ই বুঝবেন। খিচুড়ি কখন হবে?",
          "I have left my books at the goddess's feet, so whatever happens is up to her. When is the khichuri ready?",
        ),
      ],
    },
    { kind: "h2", text: l("ছবির ক্যাপশন", "Captions for photos") },
    {
      kind: "list",
      items: [
        l("হলুদ শাড়ি, হলুদ পাঞ্জাবি আর ভোগের গন্ধ। এই দিনটার নামই বসন্ত।", "Yellow saree, yellow panjabi and the smell of bhog. This day is spring."),
        l("অঞ্জলির ফুল হাতে, মন পুরোনো স্কুলে। শুভ সরস্বতী পূজা।", "Flowers in hand for anjali, heart back in the old school. Shubho Saraswati Puja."),
        l("পুরোনো বন্ধুদের সঙ্গে আবার একই বেঞ্চে, একই হলুদে। বসন্ত তো এভাবেই আসে।", "Back on the same bench with old friends, in the same yellow. This is how spring arrives."),
        l("সবাই বলছে ছবি তোলো, আমি বলছি আগে খিচুড়ি। শুভ বসন্ত পঞ্চমী।", "Everyone says take a photo, I say khichuri first. Subho Basant Panchami."),
      ],
    },
    {
      kind: "tip",
      text: l(
        "নিজের ছবি আর নামসহ একটা সুন্দর কার্ড বানাতে চাইলে আমাদের শুভেচ্ছা কার্ড মেকার ব্যবহার করো। কার্ড তোমার ফোনেই তৈরি হয়।",
        "To make a card with your own photo and name, use our greeting card maker. The card is drawn on your own phone.",
      ),
    },
    { kind: "h2", text: l("কবে পাঠাবে", "When to send your wishes") },
    {
      kind: "p",
      text: l(
        "তিথি আর পুজোর মুহূর্ত বছরভেদে বদলায়, তাই নির্ভরযোগ্য তারিখের জন্য আমাদের সরস্বতী পুজো ২০২৭ পাতাটা দেখে নাও। পুজোর রীতিনীতি জানতে রীতির লেখাটা পড়তে পারো।",
        "The tithi and puja timing change each year, so check our Saraswati Puja 2027 page for the date. For the customs themselves, read our rituals article.",
      ),
    },
  ],
  faq: [
    {
      q: l("সরস্বতী পূজার শুভেচ্ছা বার্তা কী লিখব?", "What should I write as Saraswati Puja wishes?"),
      a: l(
        "বন্ধুকে হালকা মজার বার্তা, বড়দের প্রণামসহ আশীর্বাদ চাওয়া, আর পড়ুয়াদের জন্য পরীক্ষার শুভকামনা লিখতে পারো। এই লেখায় কুড়িটা তৈরি বার্তা আছে।",
        "Send a light, funny line to friends, a pranam with a request for blessings to elders, and exam wishes to students. This article has twenty ready ones.",
      ),
    },
    {
      q: l("শুভ সরস্বতী পূজা বলতে কী বোঝায়?", "What does shubho Saraswati Puja mean?"),
      a: l(
        "এটা সরস্বতী পুজোর দিনের সাধারণ শুভেচ্ছা। সরস্বতী জ্ঞান, সংগীত আর কলার দেবী।",
        "It is the usual greeting on Saraswati Puja. Saraswati is the goddess of knowledge, music and the arts.",
      ),
    },
    {
      q: l("saraswati puja wishes in bengali কোথায় পাব?", "Where can I find Saraswati Puja wishes in Bengali?"),
      a: l(
        "এই পাতায় বন্ধু, পরিবার, পড়ুয়া আর মজার বার্তা আছে। আমাদের শুভেচ্ছা পাতায় কার্ড বানিয়েও পাঠাতে পারো।",
        "This page has wishes for friends, family, students and funny ones. You can also make a card on our greetings page.",
      ),
    },
    {
      q: l("subho basant panchami মানে কী?", "What does subho Basant Panchami mean?"),
      a: l(
        "বাংলায় শুভ বসন্ত পঞ্চমী। বসন্ত পঞ্চমী মাঘ মাসের শুক্লপক্ষের পঞ্চমীতে পড়ে আর সরস্বতী পুজোর দিন।",
        "It is the Bengali greeting for Vasant Panchami, the fifth day of the bright half of Magha, which is also Saraswati Puja.",
      ),
    },
    {
      q: l("সরস্বতী পুজোয় হলুদ পরা হয় কেন?", "Why do people wear yellow on Saraswati Puja?"),
      a: l(
        "হলুদ রঙ এই সময়ের সরষে ফুল আর দেবীর প্রিয় রঙের সঙ্গে জড়িত।",
        "Yellow is linked to the season's mustard flowers and to the goddess's favourite colour.",
      ),
    },
  ],
  related: [
    { href: "/greetings", label: l("শুভেচ্ছা কার্ড বানাও", "Make a greeting card") },
    { href: "/saraswati-puja-2027", label: l("সরস্বতী পুজো ২০২৭", "Saraswati Puja 2027") },
    { href: "/blog/saraswati-puja-rituals", label: l("সরস্বতী পুজোর নিয়ম আর রীতি", "Saraswati Puja rituals") },
  ],
  sources: [WIKI_PUJA, WIKIWAND_VP, KOL_FEAST, SLURRP_BER],
};
