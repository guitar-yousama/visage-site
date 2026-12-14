import { AFTER_PARTY_EVENT_ID } from "./tickets/domain";

export const siteNavigation = [
  { label: "MUSIC", href: "/music" },
  { label: "LIVE", href: "/live" },
  { label: "VIDEO", href: "/video" },
  { label: "NEWS", href: "/news" },
  { label: "PROFILE", href: "/profile" },
  { label: "MEMBER", href: "/member" },
  { label: "GOODS", href: "/goods/" },
] as const;

export type Member = { name: string; role: string; portrait?: string; portraitWidth?: number; portraitHeight?: number };

export const members: Member[] = [
  { name: "霧音", role: "VOCAL", portrait: "/assets/images/member/m_kirine.jpg", portraitWidth: 1705, portraitHeight: 959 },
  { name: "YOU", role: "GUITAR", portrait: "/assets/images/member/m_you.jpg", portraitWidth: 1919, portraitHeight: 1280 },
  { name: "SHINJIRO", role: "GUITAR", portrait: "/assets/images/member/m_shinjiro.jpg", portraitWidth: 1567, portraitHeight: 1045 },
  { name: "YUICHI", role: "BASS", portrait: "/assets/images/member/m_yuichi.jpg", portraitWidth: 1024, portraitHeight: 683 },
  { name: "KENICHIRO", role: "DRUMS", portrait: "/assets/images/member/m_kenichiro.jpg", portraitWidth: 1536, portraitHeight: 1024 },
];

export const siteAssets = {
  // Point these to approved originals under public/assets/images/ when supplied.
  heroPhoto: {
    src: "/assets/images/hero/hero_02.webp",
    width: 1920,
    height: 1080,
    desktopPosition: "center 51%",
    mobilePosition: "center 51%",
  },
  logo: { src: "/assets/images/hero/visage_wh.png", width: 790, height: 322 },
  livePhoto: null as { src: string; objectPosition?: string } | null,
};

export const profileCopy = {
  heading: "We Rise from Beautiful Decay.",
  paragraphs: [
    "美しく、退廃的で、どこか危険。\n闇の中に浮かぶ月のような世界観と、鋭く重いロックサウンド。\n激しさの中に宿るメロディが、聴く者をVisageの世界へと引き込んでいく。",
    "ただ音楽を聴かせるだけではない。\nただステージを見せるだけでもない。",
    "Visageが創り出すのは、\n音楽、ビジュアル、言葉、そしてライブが交差するひとつの世界。",
    "闇を知る者だけが見つけられる美しさ。\n危うさの中にある美しさ。\nその世界を、あなた自身の目で確かめてほしい。",
    "Welcome to the world of Visage.",
  ],
};

export const socialLinks = [
  { platform: "INSTAGRAM", handle: "@re_visage2025", href: "https://www.instagram.com/re_visage2025/", role: "IMAGE" },
  { platform: "X", handle: "@Re_Visage", href: "https://x.com/Re_Visage", role: "NEWS" },
  { platform: "TIKTOK", handle: "@visage7444", href: "https://www.tiktok.com/@visage7444", role: "MOTION" },
  { platform: "YOUTUBE", handle: "@Visage-b9g", href: "https://www.youtube.com/@Visage-b9g", role: "VIDEO" },
] as const;

// Keep releases empty until official information is provided.
export const releases: Release[] = [];
const kumamotoDjango = {
  eventId: "188c1982-d6a6-4180-ad09-9c15420e688d",
  slug: "kumamoto-django-20270116",
  reservationMode: "internal",
  date: "2027-01-16",
  dateLabel: "2027.01.16 Sat",
  eventName: "Mash-UP",
  description: "出演：Visage / abu sir / トカレフ侍 / DETH LA BEAU DE MODE（北九州）",
  venue: "熊本Django",
  openingTime: "18:30",
  startTime: "19:00",
  admission: "前売 ¥2,200 / 当日 ¥2,500",
  drinkCharge: "別途ドリンク代 ¥700",
} satisfies LiveEvent;

const markTheCulture = {
  eventId: AFTER_PARTY_EVENT_ID,
  slug: "mark-the-culture-type94",
  reservationMode: "internal",
  date: "2027-02-06",
  dateLabel: "2027.02.06 Sat",
  eventName: "異端者の夕べ Mark the culture!! Type94",
  description: "E.O.S.Records Presents\n\n出演：Visage（熊本） / Pulowzillia（鹿児島） / SILENT LILITH（熊本） / THE SNUB NOSE（鹿児島） / SIRENE（東京） / TENPRA（鹿児島）",
  venue: "CAPARVO SRHALL",
  openingTime: "16:00",
  startTime: "16:30",
  admission: "前売 ¥2,500 / 当日 ¥3,000 / 高校生以下 ¥1,000（要学生証提示）",
  drinkCharge: "いずれも別途1ドリンク",
  poster: "/assets/images/live/20270206-mark-the-culture-type94-v3.jpg",
  posterWidth: 2480,
  posterHeight: 3508,
} satisfies LiveEvent;

export const liveEvents: LiveEvent[] = [
  kumamotoDjango,
  markTheCulture,
  {
    eventId: "38001475-2b0f-884f-a241-f7122ec9a2c5",
    slug: "visage-vs-gheme-eclipse",
    reservationMode: "external",
    date: "2026-11-07",
    eventName: "Visage vs GHEME Two-man Live [ECLIPSE]",
    description: "光と闇が、同じステージに立つ。\n\nVisage × GHEME\nTWO-MAN LIVE “ECLIPSE”\n\n相反する二つの世界。\n交わった先に何が生まれるのか。",
    dateLabel: "2026.11.07 Sat",
    venue: "KUMAMOTO B.9 V2",
    openingTime: "17:00",
    startTime: "18:00",
    admission: "ADV ¥2,000 / DOOR ¥2,500",
    drinkCharge: "+1DRINK ¥600",
    poster: "/assets/images/live/20261107_01.png",
    ticketUrl: "https://eclipse-visage-gheme.spicy-badge-3006.chatgpt.site/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAafhZ-wDAesEZ_sIDRMohwLfve0pChAFscaEQN0a4m3rIq8G5I_SlSHW43Hl_g_aem_COcXuXluyS19wvjvrnawXg",
    ticketNote: "チケット予約は下記リンクより。",
    archived: true,
    archiveNote: "本公演は終了いたしました。沢山のご来場、誠にありがとうございました。",
    archiveVideoHref: "/video",
  },
];
export const videos: Video[] = [
  { slug: "eix8eneujo4", videoId: "eIX8eNEuJo4", youtubeUrl: "https://www.youtube.com/watch?v=eIX8eNEuJo4", thumbnail: "https://i.ytimg.com/vi/eIX8eNEuJo4/hqdefault.jpg", title: "ECLIPSE | Full Live 2026.11.07", date: "2026.11.25" },
  { slug: "hftteg0nd7k", videoId: "HFtTEG0Nd7k", youtubeUrl: "https://www.youtube.com/watch?v=HFtTEG0Nd7k", thumbnail: "https://i.ytimg.com/vi/HFtTEG0Nd7k/hqdefault.jpg", title: "damage / Visage [Live]" },
  { slug: "wjckwpbp14", videoId: "WjCkWPbpB14", youtubeUrl: "https://www.youtube.com/watch?v=WjCkWPbpB14", thumbnail: "https://i.ytimg.com/vi/WjCkWPbpB14/hqdefault.jpg", title: "after the story / Visage [Live]" },
  { slug: "d5gfsbykegw", videoId: "D5gfSBYKeGw", youtubeUrl: "https://www.youtube.com/watch?v=D5gfSBYKeGw", thumbnail: "https://i.ytimg.com/vi/D5gfSBYKeGw/hqdefault.jpg", title: "【秘蔵音源】Visage 「heartless current」" },
];
export const newsItems: NewsItem[] = [
  {
    eventId: kumamotoDjango.eventId,
    slug: kumamotoDjango.slug,
    date: "2026.12.02",
    category: "LIVE",
    title: `熊本Django「${kumamotoDjango.eventName}」出演決定`,
    image: "/assets/images/live/20270116-mash-up.jpg",
    imageWidth: 1522,
    imageHeight: 1076,
    imageAlt: "熊本Django「Mash-UP」公演フライヤー",
    body: `2027年1月16日（土）、${kumamotoDjango.venue}で開催される「${kumamotoDjango.eventName}」にVisageが出演します。\n\n${kumamotoDjango.description}\n\n会場：${kumamotoDjango.venue}\n熊本市中央区新市街1-36 サンライトビルBF\nOPEN ${kumamotoDjango.openingTime} / START ${kumamotoDjango.startTime}\n${kumamotoDjango.admission}\n${kumamotoDjango.drinkCharge}\n\n配信チケット ¥2,200（ツイキャスで購入）\n\n会場へのお問い合わせ\nTEL：096-355-6960\nメール：mail@k-django.jp`,
    bodyLink: { text: "ツイキャスで購入", href: "https://premier.twitcasting.tv/djangokumamoto/shopcart/467408" },
  },
  {
    eventId: markTheCulture.eventId,
    slug: markTheCulture.slug,
    date: "2026.12.02",
    category: "LIVE",
    title: `${markTheCulture.eventName} 出演決定`,
    image: markTheCulture.poster,
    imageWidth: markTheCulture.posterWidth,
    imageHeight: markTheCulture.posterHeight,
    imageAlt: `${markTheCulture.eventName} 公演フライヤー`,
    body: `2027年2月6日（土）、鹿児島の${markTheCulture.venue}で開催される「${markTheCulture.eventName}」にVisageが出演します。\n\n${markTheCulture.description}\n\n会場：${markTheCulture.venue}\n〒892-0842 鹿児島県鹿児島市東千石町3-41\nOPEN ${markTheCulture.openingTime} / START ${markTheCulture.startTime}\n${markTheCulture.admission}\n${markTheCulture.drinkCharge}\n\nお問い合わせ：CAPARVO 099-227-0337`,
  },
  {
    slug: "eclipse-live-finished-thanks",
    date: "2026.11.07",
    category: "NEWS",
    title: "Visage × GHEME TWO-MAN LIVE “ECLIPSE” 終了",
    body: "2026年11月7日（土）、KUMAMOTO B.9 V2にて開催いたしました Visage × GHEME TWO-MAN LIVE “ECLIPSE” は、無事終了いたしました。\n\nご来場いただいた皆様、誠にありがとうございました。\n\n光と闇が交わる一夜を、同じステージで皆様と共有できたことを心より感謝いたします。\n\nWe Rise from Beautiful Decay.",
  },
  {
    slug: "eclipse-limited-collaboration-t-shirt",
    category: "NEWS",
    title: "ECLIPSE 限定コラボTシャツ",
    image: "/assets/images/news/202601107_02.png",
    body: "販売価格\n\n4,000円（税込）\n\nサイズ\n\nXL ワンサイズ\n\n申込締切\n\n2026年10月20日\n\n本商品は、ご注文いただいた分のみ製作する受注生産品です。制作手配後のキャンセルはできませんので、内容をご確認のうえお申し込みください。\n\n本商品は今回限りの限定受注です。再販および締切後の追加生産は予定しておりません。ご希望の方は、ぜひこの機会にお申し込みください。",
  },
  {
    slug: "visage-interview-asia-no-tengoku",
    date: "2026.10.05",
    category: "NEWS",
    title: "ルーマニアの音楽メディア「アジアの天国」にVisageインタビュー掲載",
    body: "ルーマニアの音楽メディア「アジアの天国」にて、\nVisageのインタビューが掲載されました。\n\n“We Rise from Beautiful Decay.”\n\nVisageの音楽、楽曲制作、ライブ、そして僕たちが大切にしているものについて、深く取り上げていただいています。\n\n海を越えて僕たちの音楽と向き合い、こうして紹介していただけたことに感謝します。",
    externalUrl: "https://www.ajianotengoku.com/2026/10/visage-arta-care-se-ridica-din.html?fbclid=PAZXh0bgNhZW0CMTEAcGRvZgRzcnRjBmFwcF9pZAwyNTYyODEwNDA1NTgAAafMWAkA129GQn6zC2HE53vu3schVUHbIrI6A7q5zuJu9VaxPir3EJZ2QzDaqA_aem_iqdh8a1TlDX6haMFhl3-ow",
  },
  {
    slug: "visage-interview-tokio-panic",
    date: "2026.09.22",
    category: "NEWS",
    title: "メキシコの音楽メディア「TOKIO PANIC」にVisageインタビュー掲載",
    body: "日本の音楽、J-Musicやオルタナティブカルチャーを発信するメキシコのメディア「TOKIO PANIC」に、Visageのインタビューを掲載していただきました。\n\nVisageの音楽や、その背景にある考えについて丁寧に取り上げていただいています。\n\n遠くメキシコからVisageに目を留め、こうした機会をいただけたことを、とても嬉しく思います。\n\nTOKIO PANICの皆様に、心より感謝いたします。\n\nThank you, @tokiopanic.\n\nWe Rise from Beautiful Decay.",
    bodyLink: { text: "@tokiopanic", href: "https://www.instagram.com/tokiopanic/?hl=ja" },
    externalUrl: "https://tokiopanic.com/noticias/visage-entrevista-kirine",
    seoDescription: "日本の音楽、J-Musicやオルタナティブカルチャーを発信するメキシコのメディア「TOKIO PANIC」に、Visageのインタビューを掲載していただきました。",
  },
];

export const upcomingLiveEvents = liveEvents
  .filter((event) => !event.archived)
  .sort((a, b) => b.date.localeCompare(a.date));

export type NewsListItem = NewsItem & { href?: string; dateLabel?: string };

export const upcomingLiveNews: NewsListItem[] = upcomingLiveEvents.map((event) => {
  const article = newsItems.find((item) => event.eventId && item.eventId === event.eventId);
  return {
    ...article,
    slug: article?.slug ?? event.slug,
    category: "LIVE",
    title: article?.title ?? event.eventName,
    body: article?.body ?? event.description ?? "",
    date: event.date,
    dateLabel: event.dateLabel ?? event.date,
    href: article ? `/news/${article.slug}` : "/live",
  };
});

export const otherNewsItems = newsItems.filter(
  (item) => !upcomingLiveNews.some((notice) => notice.slug === item.slug),
);

export type Release = {
  slug: string;
  title: string;
  type: "ALBUM" | "SINGLE" | "VIDEO";
  releaseDate: string;
  artwork?: string;
  description?: string;
  streamingLinks?: { label: string; href: string }[];
  tracks?: string[];
};

export type LiveEvent = {
  /** Only explicitly internal performances use the new ticket system. */
  reservationMode?: "external" | "internal" | "none";
  /** Stable shared ticket performance UUID; optional for legacy slugs. */
  eventId?: string;
  slug: string;
  date: string;
  eventName: string;
  description?: string;
  dateLabel?: string;
  venue: string;
  admission?: string;
  drinkCharge?: string;
  poster?: string;
  posterWidth?: number;
  posterHeight?: number;
  openingTime?: string;
  startTime?: string;
  ticketUrl?: string;
  ticketNote?: string;
  archived?: boolean;
  archiveNote?: string;
  archiveVideoHref?: string;
};

export type Video = { slug: string; videoId: string; youtubeUrl: string; thumbnail: string; title?: string; date?: string };
export type NewsItem = { eventId?: string; slug: string; date?: string; category: string; title: string; body: string; image?: string; imageWidth?: number; imageHeight?: number; imageAlt?: string; externalUrl?: string; bodyLink?: { text: string; href: string }; seoDescription?: string };
