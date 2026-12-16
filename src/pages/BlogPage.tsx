import {ArrowUpRight} from 'lucide-react';
import {SOCIAL_LINKS} from '../data/amyndraData';

export function BlogPage() {
  return (
    <div className="dark-surface bg-black pt-16 text-white">
      <section className="border-b border-white/12 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
            Amyndra Labs / Writing
          </p>
          <h1 className="mt-3 font-mono text-4xl font-bold tracking-[-0.03em] text-white md:text-6xl">
            Blog &amp; Dispatches
          </h1>
          <p className="mt-4 max-w-xl text-sm text-white/55 md:text-base">
            Essays and research notes are published through Substack and synced here as they go
            live.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <div className="border border-white/15 bg-[#060606] p-8 md:p-12">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
              Archive Pending · Live on Substack
            </div>

            <h2 className="mt-4 font-mono text-2xl font-bold text-white md:text-3xl">
              New posts are published directly via Substack.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60">
              This space is intentionally left clean for upcoming Substack dispatches. In the
              meantime, read the latest writing directly on Rishika Rai&apos;s Substack.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/12 pt-6">
              <a
                href={SOCIAL_LINKS.substackFeaturedPost}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black transition-colors hover:bg-transparent hover:text-white"
              >
                Being in Modern Era
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={SOCIAL_LINKS.substack}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/25 px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white/80 transition-colors hover:border-white hover:text-white"
              >
                Visit Substack
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
