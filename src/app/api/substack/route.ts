import { NextResponse } from "next/server";
import { parseFeed } from "./parseFeed";

// Proxies the Substack RSS feed so the browser never calls a third party.
// rss2json (previously used) now sits behind a Cloudflare challenge that
// blocks cross-origin requests.

const FEED_URL = "https://jasminexli.substack.com/feed";

// Posts filed under the unlisted "personal" section are left out. The RSS
// feed carries no section markers, so we ask Substack's archive API for that
// section's posts and subtract them by URL path.
const PERSONAL_SECTION_ID = 446912;
const PERSONAL_SECTION_URL = `https://jasminexli.substack.com/api/v1/archive?sort=new&limit=25&section_id=${PERSONAL_SECTION_ID}`;

// Always served from the function (never prerendered at build time); the
// upstream fetch is cached for an hour and the CDN caches the response.
export const dynamic = "force-dynamic";
const REVALIDATE_SECONDS = 3600;

const FETCH_HEADERS = {
  "user-agent": "Mozilla/5.0 (compatible; jasminexli.com feed reader)",
};

const pathOf = (url: string) => {
  try {
    return new URL(url).pathname.replace(/\/$/, "");
  } catch {
    return url;
  }
};

async function personalPostPaths(): Promise<Set<string>> {
  try {
    const res = await fetch(PERSONAL_SECTION_URL, {
      headers: { ...FETCH_HEADERS, accept: "application/json" },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return new Set();
    const data = (await res.json()) as {
      posts?: { canonical_url?: string; slug?: string }[];
    };
    const paths = new Set<string>();
    for (const p of data.posts ?? []) {
      if (p.canonical_url) paths.add(pathOf(p.canonical_url));
      else if (p.slug) paths.add(`/p/${p.slug}`);
    }
    return paths;
  } catch (err) {
    // If the section lookup fails, serve the unfiltered feed rather than nothing.
    console.error("Substack section lookup error:", err);
    return new Set();
  }
}

export async function GET() {
  try {
    const [res, personal] = await Promise.all([
      fetch(FEED_URL, {
        headers: {
          ...FETCH_HEADERS,
          accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
        },
        next: { revalidate: REVALIDATE_SECONDS },
      }),
      personalPostPaths(),
    ]);
    if (!res.ok) {
      return NextResponse.json(
        { error: `Upstream HTTP ${res.status}` },
        { status: 502 },
      );
    }
    const items = parseFeed(await res.text()).filter(
      (item) => !personal.has(pathOf(item.link)),
    );
    return NextResponse.json(
      { items },
      { headers: { "cache-control": "public, s-maxage=3600, stale-while-revalidate=86400" } },
    );
  } catch (err) {
    console.error("Substack feed error:", err);
    return NextResponse.json({ error: "Failed to fetch feed" }, { status: 502 });
  }
}
