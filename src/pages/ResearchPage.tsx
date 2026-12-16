import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, ChevronDown} from 'lucide-react';
import {
  RESEARCH_PILLARS,
  SCIENTIFIC_FIELDS,
  type PageRoute,
} from '../data/amyndraData';
import {PillarVisualDiagram} from '../components/PillarVisualDiagram';

interface ResearchPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ResearchPage({onNavigate}: ResearchPageProps) {
  const [activeId, setActiveId] = useState(RESEARCH_PILLARS[0].id);
  const [showFormal, setShowFormal] = useState(false);

  const current = RESEARCH_PILLARS.find((p) => p.id === activeId) ?? RESEARCH_PILLARS[0];

  const handleSelectPillar = (id: string) => {
    setActiveId(id);
    setShowFormal(false);
  };

  return (
    <div className="dark-surface bg-black pt-16 text-white">
      {/* Compact Header */}
      <section className="border-b border-white/12 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
            Amyndra Labs / Research
          </p>
          <h1 className="mt-3 font-mono text-4xl font-bold tracking-[-0.03em] text-white md:text-6xl">
            Five Pillars, Visually.
          </h1>
          <p className="mt-4 max-w-xl text-sm text-white/60 md:text-base">
            Explore each foundational idea interactively — switch modes on any diagram to compare
            conventional thinking with Amyndra&apos;s view.
          </p>
        </div>
      </section>

      {/* Interactive Visual Pillar Explorer */}
      <section className="border-b border-white/12 py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          {/* 5-Pillar Tab Bar */}
          <div
            role="tablist"
            aria-label="Research pillars"
            className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
          >
            {RESEARCH_PILLARS.map((pillar) => {
              const selected = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectPillar(pillar.id)}
                  className={`relative border px-4 py-3.5 text-left transition-colors ${
                    selected
                      ? 'border-white bg-white text-black'
                      : 'border-white/15 bg-black text-white/65 hover:border-white/45 hover:text-white'
                  }`}
                >
                  <div className="font-mono text-[10px] tracking-[0.16em] opacity-60">
                    {pillar.num}
                  </div>
                  <div className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.06em]">
                    {pillar.shortTitle}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Split: Dominant Visual Concept on Left, Crystal-Clear Idea on Right */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.2}}
              className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              {/* Visual Concept Canvas */}
              <div className="border border-white/15 bg-black lg:col-span-7">
                <PillarVisualDiagram pillarId={current.id} />
              </div>

              {/* Plain-English First + Optional Formal Details */}
              <div className="flex flex-col justify-between border border-white/15 bg-[#070707] p-7 md:p-8 lg:col-span-5">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
                    Pillar {current.num} · In Simple Terms
                  </div>
                  <h2 className="mt-3 font-serif text-2xl italic leading-snug text-white md:text-[28px]">
                    “{current.plainEnglish}”
                  </h2>
                  <p className="mt-4 font-mono text-xs uppercase tracking-[0.1em] text-white/45">
                    {current.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{current.oneLiner}</p>

                  {/* Collapsible Formal / Scientific Detail so page stays uncluttered */}
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      aria-expanded={showFormal}
                      onClick={() => setShowFormal((prev) => !prev)}
                      className="flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/55 transition-colors hover:text-white"
                    >
                      <span>Formal Research Lens</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          showFormal ? 'rotate-180 text-white' : ''
                        }`}
                      />
                    </button>
                    {showFormal && (
                      <div className="mt-3 space-y-3 text-[13px] leading-relaxed text-white/65">
                        <p>{current.summary}</p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-white/40">
                          {current.tags.map((tag) => (
                            <span key={tag}>· {tag}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-white underline underline-offset-4 transition-opacity hover:opacity-75"
                  >
                    Collaborate on {current.shortTitle}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Compact 12 Scientific Fields Index */}
      <section className="py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="font-mono text-lg font-bold text-white">Connected Fields</h2>
            <span className="font-mono text-xs text-white/35 tabular-nums">12 Domains</span>
          </div>

          <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3 lg:grid-cols-4">
            {SCIENTIFIC_FIELDS.map((field, i) => (
              <div
                key={field}
                className="bg-black px-4 py-4 transition-colors hover:bg-white/[0.03]"
              >
                <span className="mr-2 font-mono text-[10px] text-white/30 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-mono text-xs text-white/80">{field}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
