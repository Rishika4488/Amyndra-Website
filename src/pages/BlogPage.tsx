import {ArrowUpRight} from 'lucide-react';
import {SOCIAL_LINKS, SUBSTACK_DISPATCHES} from '../data/amyndraData';
import {BrandLogo} from '../components/BrandLogo';

export function BlogPage() {
  return (
    <div className="dark-surface bg-black pt-16 text-white">
      <section className="border-b border-white/12 py-14 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
              Amyndra Labs / Writing
            </p>
            <h1 className="mt-3 font-mono text-4xl font-bold tracking-[-0.03em] text-white md:text-6xl">
              Blog &amp; Dispatches
            </h1>
          </div>

          <a
            href={SOCIAL_LINKS.substack}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start font-mono text-xs uppercase tracking-[0.14em] text-white/60 transition-colors hover:text-white md:self-auto"
          >
            All on Substack
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="space-y-6">
            {SUBSTACK_DISPATCHES.map((post) => (
              <a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 items-center gap-8 border border-white/15 bg-[#060606] p-7 transition-colors duration-150 hover:border-white/55 md:grid-cols-12 md:p-9"
              >
                {post.useDascLogo && (
                  <div className="flex items-center justify-center border border-white/12 bg-black p-6 md:col-span-4">
                    <BrandLogo brand="dasc" className="h-24 w-24 md:h-28 md:w-28" />
                  </div>
                )}

                <div className={post.useDascLogo ? 'md:col-span-8' : 'md:col-span-12'}>
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
                    Substack · {post.author}
                  </div>
                  <h2 className="mt-3 font-mono text-2xl font-bold text-white md:text-4xl">
                    {post.title}
                  </h2>
                  <p className="mt-2 font-serif text-lg italic text-white/75">{post.subtitle}</p>

                  <div className="mt-6 inline-flex items-center gap-2 border border-white/30 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-white transition-colors group-hover:border-white group-hover:bg-white group-hover:text-black">
                    Read on Substack
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
