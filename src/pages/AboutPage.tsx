import {ArrowUpRight} from 'lucide-react';
import {
  FOUNDER_PRINCIPLES,
  SOCIAL_LINKS,
  type PageRoute,
} from '../data/amyndraData';
import {BrandLogo} from '../components/BrandLogo';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div className="dark-surface bg-black pt-16 text-white">
      {/* Header + Both Logos */}
      <section className="border-b border-white/12 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
            Amyndra Labs / About
          </p>
          <h1 className="mt-3 font-mono text-4xl font-bold tracking-[-0.03em] text-white md:text-6xl">
            Not Artificial Intelligence.
            <br />
            <span className="text-white/35">Intelligence Itself.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/60 md:text-base">
            An independent research space studying intelligence before computation, identity, and
            cognition.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-white/12 pt-8">
            <BrandLogo brand="amyndra" className="h-12 w-auto" />
            <span aria-hidden="true" className="h-8 w-px bg-white/15" />
            <BrandLogo brand="dasc" className="h-12 w-auto" />
          </div>
        </div>
      </section>

      {/* Founder: Rishika Rai + 4 Principles */}
      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              Founder
            </p>
            <h2 className="mt-2 font-mono text-3xl font-bold text-white">Rishika Rai</h2>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Interdisciplinary AI researcher studying alignment, sycophancy, and internal coherence
              from first principles.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 font-mono text-xs uppercase tracking-[0.14em]">
              <a
                href={SOCIAL_LINKS.substack}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white underline underline-offset-4 hover:opacity-75"
              >
                Substack <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white/65 hover:text-white"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1 text-white/65 hover:text-white"
              >
                Contact <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px bg-white/12 sm:grid-cols-2 lg:col-span-7">
            {FOUNDER_PRINCIPLES.map((item) => (
              <div key={item.label} className="bg-black p-6">
                <div className="font-mono text-xs font-bold tracking-[0.16em] text-white">
                  {item.label}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
