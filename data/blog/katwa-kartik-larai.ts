// Blog: Katwa Kartik Puja and the Kartik Larai. Facts from The Statesman, Wikipedia (Katwa), The Telegraph (Calcutta), The Tribune and hindu-blog.com, fetched 12 Dec 2026 (AGENTS.md rule 1).

import type { Article } from "./types";
import type { L } from "@/lib/i18n";

const l = (bn: string, en: string): L => ({ bn, en });

const STATESMAN = {
  title: "The Statesman, Excitement of Kartik duel grips Katwa, Dainhat",
  url: "https://www.thestatesman.com/bengal/excitement-of-kartik-duel-grips-burdwan-1503365204.html",
};
const WIKI_KATWA = { title: "Wikipedia, Katwa", url: "https://en.wikipedia.org/wiki/Katwa" };
const TELEGRAPH = {
  title: "The Telegraph (Calcutta), Kartik: lordship in the corner",
  url: "https://obeta.ttef.in/calcutta/kartik-lordship-in-the-corner/cid/1792476",
};
const TRIBUNE = { title: "The Tribune, Worshipping Kartikeya", url: "https://tribuneindia.com/2011/20111023/spectrum/main4.htm" };
const HINDU_BLOG = {
  title: "hindu-blog.com, Kartik Puja in Bengal on Kartik Sankranti",
  url: "https://www.hindu-blog.com/2025/10/kartik-puja-in-bengal-on-kartik.html",
};

export const KATWA_KARTIK_LARAI: Article = {
  slug: "katwa-kartik-larai",
  published: "2026-12-12",
  updated: "2026-12-12",
  title: l("কাটোয়া কার্তিক পুজো: কার্তিক লড়াই কী, কবে", "Katwa Kartik Puja: the Kartik Larai Explained"),
  description: l(
    "কাটোয়া কার্তিক পুজো আর কার্তিক লড়াইয়ের পরিচয়: কার্তিক সংক্রান্তিতে পুজো, থাকা, শোভাযাত্রা, তারিখ কোথায় পাবে আর কীভাবে যাবে।",
    "Katwa Kartik Puja explained: Kartik Sankranti worship, the Larai procession contest, Bansberia customs, how to reach Katwa and where to find the date.",
  ),
  h1: l("কাটোয়ার কার্তিক পুজো আর কার্তিক লড়াই", "Katwa's Kartik Puja and the Kartik Larai"),
  lead: l(
    "পূর্ব বর্ধমানের কাটোয়ায় কার্তিক ঠাকুরের পুজো মানে শুধু পুজো নয়, ক্লাবে ক্লাবে প্রতিযোগিতা আর রাস্তাজুড়ে শোভাযাত্রা। এখানে সেই লড়াইয়ের গল্প।",
    "In Katwa, Purba Bardhaman, Kartik Puja is more than a puja: it is a contest between clubs and a procession through the streets. Here is how it works.",
  ),
  icon: "🦚",
  body: [
    { kind: "h2", text: l("কার্তিক পুজো কবে হয়: কার্তিক সংক্রান্তি", "When is Kartik Puja: Kartik Sankranti") },
    {
      kind: "p",
      text: l(
        "বাংলায় কার্তিক পুজো হয় কার্তিক সংক্রান্তিতে, মানে বাংলা কার্তিক মাসের শেষ দিনে। অর্থাৎ কার্তিক মাসের ৩০ তারিখ, যা সাধারণত নভেম্বরের মাঝামাঝি পড়ে।",
        "In Bengal, Kartik Puja is held on Kartik Sankranti, the last day of the Bengali month of Kartik. That is the 30th of Kartik, which falls around mid-November.",
      ),
      source: HINDU_BLOG,
    },
    {
      kind: "p",
      text: l(
        "কোথাও কোথাও উৎসব গভীর রাতে শুরু হয়ে দুই-তিন দিন চলে, শেষে হয় শোভাযাত্রা আর বিসর্জন।",
        "In some places the celebrations start late at night and run for two or three days, ending with a procession and immersion.",
      ),
      source: TRIBUNE,
    },
    {
      kind: "p",
      text: l(
        "পঞ্জিকা ভেদে তারিখ বদলাতে পারে, তাই এই বছরের তারিখ আমাদের কার্তিক পুজো ২০২৭ পাতায় দেখে নাও। কাটোয়ার শোভাযাত্রার সঠিক দিন আর সময় প্রতি বছর আয়োজকরা জানান।",
        "The date can differ between panjikas, so check our Kartik Puja 2027 page for the date. The exact day and timing of Katwa's procession are announced by the organisers each year.",
      ),
    },
    { kind: "h2", text: l("কেন কার্তিকের পুজো", "Why Kartik is worshipped") },
    {
      kind: "p",
      text: l(
        "কার্তিক শিব আর পার্বতীর ছেলে। তাঁকে উর্বরতার দেবতা বলে মানা হয়, আর যাঁরা ছেলের আশা করেন তাঁরা তাঁর পুজো করেন।",
        "Kartik is the son of Shiva and Parvati. He is regarded as a god of fertility, and people who long for a son worship him.",
      ),
      source: TELEGRAPH,
    },
    {
      kind: "p",
      text: l(
        "বঙ্গাল সমাজের একটি রীতিতে ফসল আর সন্তানকে এক চোখে দেখা হয়: দশমীতে মাটির সরায় ধানের বীজ বোনা হয়, কার্তিক মাস ধরে জল দেওয়া হয়, আর কার্তিক সংক্রান্তিতে কার্তিককে পাঁচটি মাটির হাঁড়িতে রোদে শুকোনো চাল নিবেদন করা হয়।",
        "A custom in the Bangal community links crops and children: paddy seeds are sown in an earthen dish on Dashami, watered through Kartik, and on Kartik Sankranti five earthen pots of sun-dried rice are offered to him.",
      ),
      source: HINDU_BLOG,
    },
    {
      kind: "p",
      text: l(
        "নিঃসন্তান দম্পতির জন্য একটা রীতির কথাও পাওয়া যায়: শুভানুধ্যায়ীরা গোপনে তাঁদের দরজায় কার্তিকের মূর্তি রেখে যান। দম্পতি সেটি বসিয়ে ব্রাহ্মণ পুরোহিত দিয়ে পুজো করান, ভোজ দেন, আর বিশ্বাস করা হয় শিগগিরই তাঁদের ছেলে হবে। এটি হুগলির চুঁচুড়া-বাঁশবেড়িয়া অঞ্চলের বিবরণ।",
        "There is also a custom for childless couples: well-wishers secretly leave a Kartik idol at the couple's doorstep. The couple installs it, has a brahmin priest perform the puja and serves a feast, and it is believed they will soon have a son. This account is from the Chinsurah and Bansberia area of Hooghly.",
      ),
      source: TRIBUNE,
    },
    { kind: "h2", text: l("কাটোয়ার কার্তিক ঠাকুর", "Katwa's Kartik thakur") },
    {
      kind: "p",
      text: l(
        "কাটোয়া আর আশপাশের এলাকা শান্তিপূর্ণ কার্তিক পুজোর জন্য পরিচিত, যাকে লোকমুখে কার্তিক লড়াই বলা হয়। এখানে কার্তিককে বালকের রূপে দেখানো হয়।",
        "Katwa and nearby areas are known for a peaceful Kartik Puja, colloquially called the Kartik Larai. Kartik is shown as a boy.",
      ),
      source: WIKI_KATWA,
    },
    {
      kind: "p",
      text: l(
        "বড় কাটোয়ায় আড়াইশোর বেশি সংগঠন পুজো করে। থিম আর ভাস্কর্য নিয়ে তাদের মধ্যে পাল্লা চলে।",
        "More than 250 organisations in greater Katwa hold pujas, competing over themes and sculptures.",
      ),
      source: WIKI_KATWA,
    },
    { kind: "h2", text: l("কার্তিক লড়াই: শোভাযাত্রার প্রতিযোগিতা", "The Kartik Larai: the procession contest") },
    {
      kind: "p",
      text: l(
        "পুজোর পর প্রতিমাগুলো ধর্মীয় গান আর নাচের সঙ্গে শহর ঘুরিয়ে আনা হয়, তারপর কাছের ভাগীরথী-হুগলি নদীতে বিসর্জন হয়। লড়াই মানে যুদ্ধ, তবে এটা শান্তির প্রতিযোগিতা।",
        "After the puja, the idols are paraded through town with religious music and dancing, then immersed in the nearby Hooghly river. Larai means battle, but this is a peaceful contest.",
      ),
      source: WIKI_KATWA,
    },
    {
      kind: "p",
      text: l(
        "২০২৪ সালের একটি প্রতিবেদন অনুযায়ী উৎসব দুদিনের। পুজো কমিটিগুলো ছোট ছোট কার্তিক মূর্তি সাজিয়ে শহরে শোভাযাত্রা বের করে, আর রাস্তার দুধারের দর্শকরা বিচার করে।",
        "A 2024 report describes a two-day festival. Puja committees carry processions of small Kartik idols through town, with spectators along the road judging them.",
      ),
      source: STATESMAN,
    },
    {
      kind: "list",
      items: [
        l(
          "মূর্তিগুলো বাঁশের তৈরি ত্রিকোণ কাঠামোয় সাজানো হয়, যার নাম থাকা। একটি থাকায় সর্বোচ্চ ৩১টি মূর্তি থাকতে পারে।",
          "The idols are set in triangular bamboo galleries called thakas, each holding up to 31 idols.",
        ),
        l(
          "মূর্তিগুলোর ভঙ্গি রামায়ণ আর মহাভারত থেকে নেওয়া।",
          "The poses are drawn from the Ramayana and the Mahabharata.",
        ),
        l(
          "থাকা ১৫ থেকে ২০ ফুট লম্বা আর ৬ থেকে ৭ ফুট চওড়া হয়, ভক্তরা কাঁধে বয়ে নিয়ে যান।",
          "A thaka is 15 to 20 feet long and 6 to 7 feet wide, and devotees carry it.",
        ),
        l(
          "প্রতিবেদন অনুযায়ী কাটোয়ায় ৮৩টি পুজো কমিটি শোভাযাত্রায় ছিল, পথ প্রায় ৪.৮ কিলোমিটার।",
          "That report lists 83 puja committees in Katwa's procession, over a route of about 4.8 km.",
        ),
      ],
      source: STATESMAN,
    },
    {
      kind: "p",
      text: l(
        "ওই প্রতিবেদনে ঐতিহাসিক স্বপনকুমার ঠাকুর বলেছেন, অষ্টাদশ শতকে কাটোয়ার তাঁতিরা এই রীতি শুরু করেন এবং প্রায় ৩০০ বছর ধরে তা চলছে। পরে জমিদার আর ব্যবসায়ীরাও যোগ দেন।",
        "In that report historian Swapan Kumar Thakur says Katwa's weavers began the custom in the 18th century, so it has run for about 300 years. Zamindars and businessmen later joined in.",
      ),
      source: STATESMAN,
    },
    { kind: "h2", text: l("বাংলার অন্য জায়গায় কার্তিক পুজো", "Kartik Puja elsewhere in Bengal") },
    {
      kind: "p",
      text: l(
        "হুগলির বাঁশবেড়িয়ায় কার্তিক মাসে প্রায় ৩৫০টি কার্তিক পুজো হয়। সেখানে 'জেনারেল কার্তিক' আর 'বাবু কার্তিক'-এর মতো নানা রূপ দেখা যায়। কলকাতায় পুজো অল্প, মূলত কয়েকটি এলাকায় সীমাবদ্ধ।",
        "Bansberia in Hooghly sees about 350 Kartik pujas in the month, with forms such as General Kartik and Babu Kartik. Kolkata has few, confined to a handful of areas.",
      ),
      source: TELEGRAPH,
    },
    {
      kind: "p",
      text: l(
        "একটি ব্যাখ্যায় বাঁশবেড়িয়ার উৎসবকে কাটোয়ার প্রভাবের সঙ্গে জুড়ে দেখা হয়েছে। পূর্বস্থলীতে প্রায় ১০০টি কার্তিক পুজো হলেও সেখানে শোভাযাত্রার রীতি নেই।",
        "One explanation ties Bansberia's festival to Katwa's influence. Purbasthali has about 100 Kartik pujas but no procession tradition.",
      ),
      source: TELEGRAPH,
    },
    { kind: "h2", text: l("কাটোয়া কীভাবে যাবে", "How to reach Katwa") },
    {
      kind: "p",
      text: l(
        "কাটোয়া পূর্ব বর্ধমান জেলার একটি রেল জংশন। হাওড়া থেকে নিউ জলপাইগুড়ির মূল লাইনে কাটোয়া জংশন পড়ে, তবে ট্রেন তুলনায় কম। বর্ধমান-কাটোয়া লাইন বৈদ্যুতিক ব্রডগেজ, ২০১৮ সালের ১২ জানুয়ারি চালু হয়েছে। এখানে জাতীয় জলপথ ১-এ একটি ভাসমান টার্মিনালও আছে।",
        "Katwa is a railway junction in Purba Bardhaman. Katwa Junction is on the Howrah to New Jalpaiguri line via Azimganj, though fewer trains stop than its junction status suggests. The Bardhaman-Katwa line is electrified broad gauge, opened on 12 January 2018. There is also a floating terminal on National Waterway 1.",
      ),
      source: WIKI_KATWA,
    },
    {
      kind: "tip",
      text: l(
        "শোভাযাত্রার দিন ভিড় আর রাস্তা বন্ধ থাকার সম্ভাবনা বেশি। ট্রেনে এসে হেঁটে ঘোরা সহজ, আর টিকিট আগে থেকে কেটে রেখো। ফেরার ট্রেনের সময় আগেই দেখে নাও, কারণ ফিরতি ট্রেন কম।",
        "Expect crowds and closed roads on procession day. Arriving by train and walking around is easiest; book tickets early and check the return train timings in advance, as trains are fewer.",
      ),
    },
  ],
  faq: [
    {
      q: l("কাটোয়া কার্তিক পুজো কী?", "What is Katwa Kartik Puja?"),
      a: l(
        "কাটোয়ায় কার্তিক ঠাকুরের পুজো, যেখানে আড়াইশোর বেশি সংগঠন পুজো করে আর শেষে শোভাযাত্রা হয়।",
        "Worship of Kartik in Katwa, where over 250 organisations hold pujas and parade the idols at the end.",
      ),
    },
    {
      q: l("কাটোয়া কার্তিক লড়াই কবে?", "Katwa Kartik ladai date: when is it?"),
      a: l(
        "কার্তিক সংক্রান্তির আশপাশে, নভেম্বরের মাঝামাঝি। সঠিক দিন প্রতি বছর আয়োজকরা জানান; আমাদের কার্তিক পুজো ২০২৭ পাতায় তারিখ দেখো।",
        "Around Kartik Sankranti in mid-November. Organisers announce the exact day each year; see our Kartik Puja 2027 page.",
      ),
    },
    {
      q: l("কার্তিক পুজো কেন করা হয়?", "Why is Kartik Puja done?"),
      a: l(
        "কার্তিককে উর্বরতার দেবতা মানা হয়, তাই সন্তান আর ফসলের জন্য তাঁর পুজো হয়।",
        "Kartik is seen as a god of fertility, so he is worshipped for children and crops.",
      ),
    },
    {
      q: l("কার্তিক সংক্রান্তি কী?", "What is Kartik Sankranti?"),
      a: l(
        "বাংলা কার্তিক মাসের শেষ দিন, যেদিন বাংলায় কার্তিক পুজো হয়।",
        "The last day of the Bengali month of Kartik, when Kartik Puja is held in Bengal.",
      ),
    },
    {
      q: l("কার্তিক সংক্রান্তি কবে?", "When is Kartik Sankranti?"),
      a: l(
        "বাংলা কার্তিক মাসের শেষ দিনে। এ বছরের তারিখ আমাদের সংক্রান্তি ২০২৭ পাতায় দেখো।",
        "On the last day of the Bengali month of Kartik. Check our Sankranti 2027 page for the date.",
      ),
    },
  ],
  related: [
    { href: "/kartik-puja-2027", label: l("কার্তিক পুজো ২০২৭", "Kartik Puja 2027") },
    { href: "/sankranti-2027", label: l("সংক্রান্তি ২০২৭", "Sankranti 2027") },
    { href: "/blog/krishnanagar-jagaddhatri-puja", label: l("কৃষ্ণনগরের জগদ্ধাত্রী পুজো", "Krishnanagar Jagaddhatri Puja") },
  ],
  sources: [STATESMAN, WIKI_KATWA, TELEGRAPH, TRIBUNE, HINDU_BLOG],
};
