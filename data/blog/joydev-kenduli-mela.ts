// Blog: Joydev Kenduli Mela. Facts from Wikipedia "Jaydev Kenduli", "Jayadeva", "Baul" and a Holiday Story travel blog, fetched 12 Dec 2026 (AGENTS.md rule 1).

import type { Article } from "./types";
import type { L } from "@/lib/i18n";

const l = (bn: string, en: string): L => ({ bn, en });

const WIKI_KENDULI = { title: "Wikipedia, Jaydev Kenduli", url: "https://en.wikipedia.org/wiki/Jaydev_Kenduli" };
const WIKI_JAYADEVA = { title: "Wikipedia, Jayadeva", url: "https://en.wikipedia.org/wiki/Jayadeva" };
const WIKI_BAUL = { title: "Wikipedia, Baul", url: "https://en.wikipedia.org/wiki/Baul" };
const HOLIDAY = { title: "Holiday Story, Joydev Kenduli Baul Mela (travel blog)", url: "https://www.holidaystory.in/joydev-kenduli-mela-birbhum-baul/" };

export const JOYDEV_KENDULI_MELA: Article = {
  slug: "joydev-kenduli-mela",
  published: "2026-12-12",
  updated: "2026-12-12",
  title: l("জয়দেব মেলা: কোথায় হয়, বাউল গান, কীভাবে যাবে", "Joydev Mela: Where It Is, Baul Music, How to Go"),
  description: l(
    "জয়দেব মেলা কোথায় হয়, কোন নদীর তীরে, কবি জয়দেব আর বাউল গানের পরিচয়, আর বোলপুর বা দুর্গাপুর থেকে যাওয়ার পথ।",
    "Joydev mela in Kenduli, Birbhum: the Ajay river, poet Jayadeva, Baul music at Makar Sankranti and how to get there.",
  ),
  h1: l("জয়দেব কেঁদুলির মেলা", "Joydev Kenduli Mela"),
  lead: l(
    "পৌষ সংক্রান্তিতে অজয়ের পাড়ে বীরভূমের কেঁদুলিতে বসে বাউলদের বড় মেলা। কোথায়, কেন আর কীভাবে যাবে, এক জায়গায় পাবে।",
    "At Poush Sankranti, Kenduli in Birbhum fills with Baul singers on the banks of the Ajay. Here is where, why and how to go.",
  ),
  icon: "🪕",
  body: [
    { kind: "h2", text: l("জয়দেব মেলা কোথায় হয়, কোন নদীর তীরে?", "Where is Joydev mela held, and on which river?") },
    {
      kind: "p",
      text: l(
        "জয়দেব কেঁদুলি বীরভূম জেলার বোলপুর মহকুমায় ইলামবাজার ব্লকের একটি গ্রাম। গ্রামটা অজয় নদীর উত্তর পাড়ে। মেলাটা এখানেই বসে।",
        "Jaydev Kenduli is a village in the Illambazar block of Bolpur subdivision, Birbhum district, West Bengal. It lies on the northern bank of the Ajay river, and the mela is held right there.",
      ),
      source: WIKI_KENDULI,
    },
    { kind: "h2", text: l("কবি জয়দেব আর গীতগোবিন্দ", "The poet Jayadeva and the Gita Govinda") },
    {
      kind: "p",
      text: l(
        "জয়দেব ছিলেন বারো শতকের সংস্কৃত কবি। তাঁর সবচেয়ে পরিচিত রচনা গীতগোবিন্দ, কৃষ্ণ আর রাধার প্রেম নিয়ে লেখা কাব্য। ভক্তি আন্দোলনে এই কাব্যের গুরুত্ব অনেক।",
        "Jayadeva was a 12th-century Sanskrit poet. His best-known work is the Gita Govinda, an epic poem on the love of Krishna and Radha, and it matters a great deal to the Bhakti movement.",
      ),
      source: WIKI_JAYADEVA,
    },
    {
      kind: "p",
      text: l(
        "মনে করা হয় কেঁদুলি গ্রামই তাঁর জন্মস্থান, তবে পণ্ডিতেরা এ নিয়ে একমত নন। ওড়িশার কেন্দুলি শাসনকেও তাঁর জন্মভূমি বলে দাবি করা হয়, আর বিহারের মিথিলার কাছেও একটি কেঁদুলির কথা উঠেছে।",
        "Kenduli village is believed to be his birthplace, though scholars debate it. Kenduli Sasan in Odisha is also claimed, and a Kenduli near Jhanjharpur in Mithila, Bihar, has been proposed too.",
      ),
      source: WIKI_JAYADEVA,
    },
    { kind: "h2", text: l("মকর সংক্রান্তির মেলা কখন শুরু", "When the Makar Sankranti mela starts") },
    {
      kind: "p",
      text: l(
        "মেলা বসে মকর সংক্রান্তি বা পৌষ সংক্রান্তিতে। শুরু হয় বাংলা পৌষ মাসের শেষ দিনে, চলে মাঘ মাসের ২ তারিখ পর্যন্ত। বাউলরা প্রায় এক মাস অস্থায়ী আশ্রমে থাকেন।",
        "The fair is held at Makar Sankranti (Poush Sankranti). It starts on the last day of the Bengali month of Poush and runs until 2 Magh, while the Bauls stay in temporary hermitages for about a month.",
      ),
      source: WIKI_KENDULI,
    },
    {
      kind: "p",
      text: l(
        "ইংরেজি তারিখ প্রতি বছর বদলাতে পারে, তাই এখানে আন্দাজে কোনো দিন লিখছি না। সংক্রান্তির দিন আর সময় দেখতে আমাদের পৌষ সংক্রান্তি ২০২৭ পাতাটা খুলে নাও, আর মেলার প্রোগ্রাম আয়োজকদের ঘোষণা দেখে মিলিয়ে নিও।",
        "The English date can shift each year, so we do not guess a day here. Check our Poush Sankranti 2027 page for the day and time, and confirm the mela programme with the organisers' announcements.",
      ),
    },
    { kind: "h2", text: l("জয়দেব মেলার বাউল গান আর আখড়া", "Baul music and akhra culture at the mela") },
    {
      kind: "p",
      text: l(
        "কয়েক হাজার বাউল এই মেলায় আসেন, তাই একে বাউল মেলাও বলে। বাউলরা ভ্রাম্যমাণ ভক্তিগানের শিল্পী, একতারা বাজিয়ে গান করেন।",
        "Several thousand Bauls, wandering devotional minstrels who play the ektara, attend, which is why it is also called the Baul fair.",
      ),
      source: WIKI_KENDULI,
    },
    {
      kind: "p",
      text: l(
        "বাউল একটা গানের ধারা, আবার একটা মিশ্র ধর্মীয় সম্প্রদায়ও; এতে সুফি আর বৈষ্ণব সহজিয়া ভাবনার ছোঁয়া আছে। একতারা হলো এক তারের টানা-সুরের যন্ত্র, আর দোতারা লম্বা গলার ফ্রেটহীন বাদ্যযন্ত্র।",
        "Baul is both a musical tradition and a syncretic religious sect, mixing Sufi and Vaishnava Sahajiya ideas. The ektara is a one-stringed drone instrument, and the dotara is a long-necked fretless lute.",
      ),
      source: WIKI_BAUL,
    },
    {
      kind: "p",
      text: l(
        "বাউল গান, কীর্তন আর নানা ধর্মীয় অনুষ্ঠান হয় আশ্রম আর আখড়ায়, বেশির ভাগ সন্ধ্যায়, আর রাতে ভিড় বাড়ে। অনেক আখড়ায় খাওয়া আর থাকার ব্যবস্থাও থাকে। এক ভ্রমণ-ব্লগারের লেখা অনুযায়ী এলাকায় কোনো হোটেল নেই।",
        "Baul singing, kirtan and other religious events take place in ashrams and akhras, mostly in the evening and busiest at night. Many akhras offer food and a place to stay. One travel blogger reports that there are no hotels in the area.",
      ),
      source: HOLIDAY,
    },
    {
      kind: "p",
      text: l(
        "মেলার একটা পুরনো দিকও আছে: রাধাবিনোদ মন্দির তৈরি হয় ১৬৮৩ সালে, তার টেরাকোটার কাজ বিখ্যাত, কিছু ফলকে রামায়ণের দৃশ্য আছে। ১৯৮২ সাল থেকে জেলা প্রশাসন মেলার পরিচালনা দেখে।",
        "The place has older layers too: the Radhabinode temple was built in 1683 and is known for terracotta carvings, some showing Ramayana scenes. District authorities have managed the fair since 1982.",
      ),
      source: WIKI_KENDULI,
    },
    { kind: "h2", text: l("বোলপুর বা শান্তিনিকেতন থেকে কীভাবে যাবে", "How to reach from Bolpur and Shantiniketan") },
    {
      kind: "list",
      items: [
        l(
          "এক ভ্রমণ-ব্লগ অনুযায়ী কেঁদুলি বোলপুর থেকে প্রায় ৩০ কিলোমিটার আর দুর্গাপুর থেকে প্রায় ২৬ কিলোমিটার।",
          "A travel blog puts Kenduli about 30 km from Bolpur and about 26 km from Durgapur.",
        ),
        l(
          "বোলপুর-দুর্গাপুর রাস্তার জয়দেব মোড়ে নেমে অটো, বাস বা টোটোয় প্রায় ১৫ মিনিট।",
          "Alternatively, get off at Joydev More on the Bolpur-Durgapur road and take an auto, bus or toto for about 15 minutes.",
        ),
        l(
          "মেলার সময় বোলপুর বাসস্ট্যান্ড আর দুর্গাপুর স্টেশন থেকে সরাসরি বাস চলে বলে লেখা আছে। অটো বা গাড়ি রিজার্ভ করাও যায়।",
          "The blog says direct buses run from Bolpur bus stand and Durgapur station only during the mela, and that you can also reserve an auto or car.",
        ),
      ],
      source: HOLIDAY,
    },
    {
      kind: "p",
      text: l(
        "ভাড়া আর সময়সূচি বদলে যায়, ওই ব্লগটাও ব্যক্তিগত অভিজ্ঞতা, তাই যাওয়ার আগে স্থানীয়ভাবে খোঁজ নিয়ে নিও।",
        "Fares and schedules change and that blog is one person's account, so check locally before you leave.",
      ),
    },
    {
      kind: "tip",
      text: l(
        "মেলার সময় শুধু লোকাল বাস চলে, আর ভিড় বেশি থাকে। সকাল সকাল বেরিয়ো, যাওয়ার আগে থাকার জায়গা ঠিক করে রেখো, আর ফেরার যানবাহনের কথা আগে ভেবে নিও।",
        "Only local buses run during the mela and crowds are heavy. Start early, sort out where you will stay before you go, and plan your ride back in advance.",
      ),
    },
  ],
  faq: [
    {
      q: l("জয়দেব মেলা কোথায় হয়?", "Where is Joydev mela held?"),
      a: l(
        "বীরভূম জেলার জয়দেব কেঁদুলি গ্রামে, ইলামবাজার ব্লকে।",
        "In Jaydev Kenduli village, Illambazar block, Birbhum district, West Bengal.",
      ),
    },
    {
      q: l("জয়দেব মেলা কোন নদীর তীরে?", "Which river is Joydev mela on?"),
      a: l("অজয় নদীর উত্তর পাড়ে।", "On the northern bank of the Ajay river."),
    },
    {
      q: l("জয়দেব মেলা ২০২৭ কবে?", "When is Joydev mela 2027?"),
      a: l(
        "মেলা পৌষ সংক্রান্তিতে শুরু হয়। ইংরেজি তারিখ আমাদের পৌষ সংক্রান্তি ২০২৭ পাতায় দেখো, আর আয়োজকদের ঘোষণা মিলিয়ে নিও।",
        "It begins at Poush Sankranti. See our Poush Sankranti 2027 page for the date and check the organisers' announcements.",
      ),
    },
    {
      q: l("জয়দেব মেলার বাউল গান কোথায় শোনা যায়?", "Where can you hear Baul songs at Joydev mela?"),
      a: l(
        "আশ্রম আর আখড়ায়, বেশির ভাগ সন্ধ্যা আর রাতে।",
        "In the ashrams and akhras, mostly in the evening and at night.",
      ),
    },
    {
      q: l("joydev mela কীভাবে যাব?", "How do I get to joydev mela?"),
      a: l(
        "বোলপুর বা দুর্গাপুর হয়ে বাস, অটো বা টোটোয়; জয়দেব মোড়ে নেমেও যাওয়া যায়।",
        "Via Bolpur or Durgapur by bus, auto or toto; you can also get off at Joydev More.",
      ),
    },
  ],
  related: [
    { href: "/poush-sankranti-2027", label: l("পৌষ সংক্রান্তি ২০২৭", "Poush Sankranti 2027") },
    { href: "/blog/poush-mela-shantiniketan", label: l("শান্তিনিকেতনের পৌষ মেলা", "Poush Mela Shantiniketan") },
    { href: "/blog/poush-parbon-pithe-puli", label: l("পৌষ পার্বণ আর পিঠে", "Poush Parbon and pithe") },
  ],
  sources: [WIKI_KENDULI, WIKI_JAYADEVA, WIKI_BAUL, HOLIDAY],
};
