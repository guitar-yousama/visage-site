// YouTube チャンネルの RSS フィードから最新の Shorts を取得する。
// RSS の各 entry の link が /shorts/ を含むものが Shorts。
// API キー不要。取得に失敗した場合は空配列を返し、表示側でセクションを出さない。

export type YouTubeShort = {
  videoId: string;
  title: string;
  publishedLabel: string; // YYYY.MM.DD (JST)
  url: string;
};

const CHANNEL_ID = "UC7hnjYOcUnONA4y3VVWmEJQ"; // Visage (@Visage-b9g)
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

function decodeEntities(text: string): string {
  return text
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&apos;", "'");
}

function pick(block: string, pattern: RegExp): string | null {
  const match = block.match(pattern);
  return match ? match[1].trim() : null;
}

export async function getLatestShorts(limit = 3): Promise<YouTubeShort[]> {
  try {
    const response = await fetch(FEED_URL, {
      // 公開後、最大でこの間隔だけ遅れてサイトへ反映される（ISR）
      next: { revalidate: 1800 },
    });
    if (!response.ok) return [];
    const xml = await response.text();

    const shorts: YouTubeShort[] = [];
    for (const entry of xml.split("<entry>").slice(1)) {
      const link = pick(entry, /<link rel="alternate" href="([^"]+)"/);
      if (!link || !link.includes("/shorts/")) continue;

      const videoId = pick(entry, /<yt:videoId>([^<]+)<\/yt:videoId>/);
      const title = pick(entry, /<title>([^<]+)<\/title>/);
      const published = pick(entry, /<published>([^<]+)<\/published>/);
      if (!videoId || !title) continue;

      const date = published ? new Date(published) : null;
      const publishedLabel = date
        ? new Intl.DateTimeFormat("ja-JP", {
            timeZone: "Asia/Tokyo",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
          })
            .format(date)
            .replaceAll("/", ".")
        : "";

      shorts.push({
        videoId,
        title: decodeEntities(title),
        publishedLabel,
        url: `https://www.youtube.com/shorts/${videoId}`,
      });
      if (shorts.length >= limit) break;
    }
    return shorts;
  } catch {
    return [];
  }
}
