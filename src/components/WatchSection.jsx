import Image from 'next/image';
import SectionHeader from '@/components/primitives/SectionHeader';
import Marquee from '@/components/primitives/Marquee';
import { youtube } from '@/lib/data';

/* ------------------------------------------------------------------ *
 * Server component — scrapes the playlist, falls back to a known list.
 * ------------------------------------------------------------------ */
async function getPlaylistVideos() {
  try {
    const res = await fetch(youtube.url, {
      cache: 'no-store',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Next.js)',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });
    if (!res.ok) throw new Error(`YouTube page failed: ${res.status}`);

    const html = await res.text();
    const match = html.match(/ytInitialData\s*=\s*(\{.*?\});/);
    if (!match) throw new Error('ytInitialData not found');

    const data = JSON.parse(match[1]);
    const contents =
      data.contents.twoColumnBrowseResultsRenderer.tabs[0].tabRenderer.content.sectionListRenderer
        .contents[0].itemSectionRenderer.contents;

    const videos = [];
    for (const item of contents) {
      const lockup = item.lockupViewModel;
      if (!lockup || lockup.contentType !== 'LOCKUP_CONTENT_TYPE_VIDEO') continue;
      const id = lockup.contentId;
      const title = lockup.metadata?.lockupMetadataViewModel?.title?.content;
      if (!id || !title) continue;
      videos.push({ id, title });
      if (videos.length === 10) break;
    }

    return videos.length ? videos : youtube.fallbackVideos;
  } catch {
    return youtube.fallbackVideos;
  }
}

export default async function WatchSection() {
  const videos = await getPlaylistVideos();
  const half = Math.ceil(videos.length / 2);
  const rows = [videos.slice(0, half), videos.slice(half)];

  return (
    <section id="watch" className="scroll-mt-24 overflow-hidden border-y border-hairline bg-paper-2 py-rhythm">
      <div className="shell">
        <SectionHeader
          id="watch"
          title={['Explained', 'on video.']}
          lede="System design, databases, CORS, SSL and AI tooling — taught in Bangla for developers who want the reasoning, not just the recipe."
        />
      </div>

      {/* Two velocity-reactive rows scrolling opposite ways */}
      <div className="mt-14 space-y-5">
        {rows.map((row, ri) => (
          <Marquee
            key={ri}
            speed={row.length > 0 ? 70 + ri * 25 : 0}
            reverse={ri === 1}
            separator={
              <span aria-hidden="true" className="mx-5 shrink-0 text-fuchsia">
                ✳
              </span>
            }
          >
            {row.map((video) => (
              <a
                key={`${ri}-${video.id}`}
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Watch"
                className="group mx-2 flex w-[19rem] shrink-0 flex-col border border-hairline bg-paper transition-colors duration-500 hover:border-ink sm:w-[23rem]"
              >
                {/* Poster — full 16:9 across the card */}
                <span className="relative block aspect-video w-full overflow-hidden bg-paper-2">
                  <Image
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 19rem, 23rem"
                    unoptimized
                    className="object-cover object-center transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
                  />

                  {/* Scrim + play badge on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-paper/95 pl-1 shadow-[0_10px_30px_-10px_rgba(18,16,14,0.6)]">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--ink)">
                        <path d="M8 5.5v13l11-6.5-11-6.5z" />
                      </svg>
                    </span>
                  </span>
                </span>

                <span className="flex flex-1 flex-col p-4">
                  <span className="line-clamp-2 block text-[0.875rem] font-medium leading-snug text-ink">
                    {video.title}
                  </span>
                  <span className="section-label mt-3 flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-fuchsia" />
                    YouTube
                  </span>
                </span>
              </a>
            ))}
          </Marquee>
        ))}
      </div>

      <div className="shell mt-12">
        <a
          href={youtube.url}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Full playlist"
          className="btn btn-accent btn-wipe"
        >
          Open the full playlist
          <span aria-hidden="true" className="arrow arrow-nudge">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
