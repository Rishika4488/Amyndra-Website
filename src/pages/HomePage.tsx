import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {ArrowRight, ArrowUpRight, Pause, Play} from 'lucide-react';
import {
  DASC_TRANSLATION_CHAIN,
  ORIGINAL_QUOTES,
  RESEARCH_PILLARS,
  SOCIAL_LINKS,
  THEORY_OF_CHANGE_STEPS,
  type PageRoute,
} from '../data/amyndraData';
import {BrandLogo} from '../components/BrandLogo';
import {WaveInterferenceCanvas} from '../components/WaveInterferenceCanvas';
import {PillarVisualDiagram} from '../components/PillarVisualDiagram';
import {ObjectiveSubjectiveVisual} from '../components/ObjectiveSubjectiveVisual';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

function DecodeText({text}: {text: string}) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let frame = 0;
    const total = 16;
    const id = window.setInterval(() => {
      frame += 1;
      if (frame >= total) {
        setDisplay(text);
        window.clearInterval(id);
        return;
      }
      const revealed = Math.floor((frame / total) * text.length);
      setDisplay(
        text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ' || idx < revealed) return ch;
            return chars[(idx * 7 + frame * 3) % chars.length];
          })
          .join('')
      );
    }, 34);

    return () => window.clearInterval(id);
  }, [text]);

  return <span>{display}</span>;
}

export function HomePage({onNavigate}: HomePageProps) {
  const [heroPaused, setHeroPaused] = useState(false);
  const [activeTocIdx, setActiveTocIdx] = useState(1);
  const [selectedPillarIdx, setSelectedPillarIdx] = useState(0);

  const activePillar = RESEARCH_PILLARS[selectedPillarIdx];

  return (
    <div className="dark-surface bg-black text-white">
      {/* ── HERO ── */}
      <section className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden border-b border-white/12 pt-16">
        <div className="pointer-events-none absolute inset-0">
          <WaveInterferenceCanvas variant="hero" paused={heroPaused} interactive />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-20 md:py-24">
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4, ease: [0.22, 1, 0.36, 1]}}
            className="max-w-4xl"
          >
            <div className="mb-8 flex items-center gap-4">
              <BrandLogo brand="amyndra" className="h-14 w-auto md:h-16" />
            </div>

            <h1 className="font-mono text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-white sm:text-6xl lg:text-[74px]">
              <DecodeText text="FOUNDATIONAL" />
              <br />
              <DecodeText text="INTELLIGENCE" />
              <br />
              <span className="text-white/30">SCIENCE</span>
            </h1>

            <p className="mt-6 font-mono text-sm tracking-[0.06em] text-white/60 md:text-base">
              before AI, before mind, before self
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('research')}
                className="inline-flex items-center gap-2 border border-white bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black transition-colors duration-150 hover:bg-transparent hover:text-white"
              >
                Explore Research
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dasc')}
                className="inline-flex items-center gap-2 border border-white/25 px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white/80 transition-colors duration-150 hover:border-white hover:text-white"
              >
                DASC Collective
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Compact Grounded Proof Strip */}
        <div className="relative z-10 border-t border-white/12 bg-black/80 backdrop-blur-xs">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-4 sm:flex-row sm:items-center">
            <div className="grid grid-cols-2 gap-6 sm:flex sm:items-center sm:gap-10">
              <div>
                <span className="font-mono text-sm font-semibold text-white tabular-nums">05</span>
                <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white/45">
                  Pillars
                </span>
              </div>
              <div>
                <span className="font-mono text-sm font-semibold text-white tabular-nums">12</span>
                <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white/45">
                  Domains
                </span>
              </div>
              <div>
                <span className="font-mono text-sm font-semibold text-white">DASC</span>
                <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white/45">
                  Delhi Collective
                </span>
              </div>
              <div>
                <a
                  href={SOCIAL_LINKS.substack}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/75 underline underline-offset-4 hover:text-white"
                >
                  Substack ↗
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setHeroPaused((p) => !p)}
              className="inline-flex items-center gap-2 self-start border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/65 transition-colors hover:border-white hover:text-white sm:self-center"
            >
              {heroPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              {heroPaused ? 'Field Paused' : 'Wave-State Live'}
            </button>
          </div>
        </div>
      </section>

      {/* ── THEORY OF CHANGE · OBJECTIVE–SUBJECTIVE PLAY ── */}
      <section className="border-b border-white/12 bg-[#040404] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
              Theory of Change
            </p>
            <h2 className="text-balance mt-3 font-mono text-2xl font-bold leading-tight tracking-[-0.02em] text-white sm:text-3xl md:text-4xl">
              Intelligence before computation is where the objective comes into play.
            </h2>
            <p className="mt-4 font-serif text-xl italic text-white/80 md:text-2xl">
              Welcome to safety and alignment as an objective–subjective play.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left: Visual 4-Step Theory of Change Pathway */}
            <div className="space-y-2 lg:col-span-6">
              {THEORY_OF_CHANGE_STEPS.map((item, idx) => {
                const isActive = idx === activeTocIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveTocIdx(idx)}
                    className={`w-full border p-5 text-left transition-colors duration-150 ${
                      isActive
                        ? 'border-white bg-white/[0.06]'
                        : 'border-white/12 bg-black hover:border-white/35'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isActive ? 'text-white' : 'text-white/35'
                          }`}
                        >
                          {item.step}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-[0.14em] text-white/55">
                          {item.label}
                        </span>
                      </div>
                      {idx < THEORY_OF_CHANGE_STEPS.length - 1 && (
                        <span className="font-mono text-[11px] text-white/25">↓</span>
                      )}
                    </div>
                    <div className="mt-2 font-mono text-base font-semibold text-white">
                      {item.short}
                    </div>
                    {isActive && (
                      <p className="mt-2 text-xs leading-relaxed text-white/65">{item.outcome}</p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right: Interactive Objective ↔ Subjective Play Visual */}
            <div className="lg:col-span-6">
              <ObjectiveSubjectiveVisual />
            </div>
          </div>
        </div>
      </section>

      {/* ── INTERACTIVE 5 PILLARS ── */}
      <section className="border-b border-white/12 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                Five Foundations · Visually
              </p>
              <h2 className="mt-2 font-mono text-3xl font-bold tracking-[-0.02em] text-white md:text-4xl">
                Research Pillars
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('research')}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-white/55 transition-colors hover:text-white"
            >
              All 5 Pillars
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Interactive 5-Pillar Selector */}
            <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
              {RESEARCH_PILLARS.map((pillar, idx) => {
                const isSelected = idx === selectedPillarIdx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setSelectedPillarIdx(idx)}
                    className={`group flex w-full items-start justify-between gap-4 px-4 py-4 text-left transition-colors duration-150 ${
                      isSelected ? 'bg-white/[0.07]' : 'hover:bg-white/[0.025]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-white' : 'text-white/30'
                        }`}
                      >
                        {pillar.num}
                      </span>
                      <div>
                        <h3 className="font-mono text-sm font-semibold text-white md:text-base">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-white/55">
                          {pillar.plainEnglish}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-150 ${
                        isSelected
                          ? 'translate-x-0.5 -translate-y-0.5 text-white'
                          : 'text-white/25 group-hover:text-white/70'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Per-Pillar Intuitive Interactive Visual */}
            <div className="flex flex-col justify-between border border-white/15 bg-[#070707] lg:col-span-7">
              <PillarVisualDiagram pillarId={activePillar.id} compact />

              <div className="flex flex-col justify-between gap-3 border-t border-white/12 px-6 py-4 sm:flex-row sm:items-center">
                <p className="font-serif text-base italic text-white/90">
                  “{activePillar.plainEnglish}”
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('research')}
                  className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-white/65 transition-colors hover:text-white"
                >
                  Explore Pillar
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ORIGINAL ATTRIBUTED QUOTES ── */}
      <section className="border-b border-white/12 bg-[#050505] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
            First-Principles Lineage
          </div>
          <div className="grid grid-cols-1 gap-px bg-white/12 md:grid-cols-2 lg:grid-cols-4">
            {ORIGINAL_QUOTES.map((quote) => (
              <figure key={quote.id} className="flex flex-col justify-between bg-black p-6">
                <blockquote className="font-serif text-[16px] italic leading-relaxed text-white/85">
                  “{quote.text}”
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-3">
                  <div className="font-mono text-xs font-semibold text-white">{quote.author}</div>
                  <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/40">
                    {quote.role}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── DASC COLLECTIVE SPOTLIGHT (WITH OFFICIAL DASC LOGO) ── */}
      <section className="border-b border-white/12 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center lg:col-span-7">
              <div className="shrink-0 border border-white/12 bg-black p-4">
                <BrandLogo brand="dasc" className="h-24 w-24 md:h-28 md:w-28" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                  Amyndra Labs / Collective
                </p>
                <h2 className="mt-2 font-mono text-2xl font-bold text-white md:text-3xl">
                  Delhi AI Alignment &amp; Safety Collective
                </h2>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-white/55">
                  Think in Principles · Build with Proofs
                </p>
                <p className="mt-3 max-w-lg text-sm text-white/60">
                  Translating foundational intelligence science into evaluation frameworks,
                  safety engineering, and governance.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-white/55 lg:justify-end">
                {DASC_TRANSLATION_CHAIN.map((item, idx) => (
                  <span key={item.step} className="inline-flex items-center gap-2">
                    <span className="text-white/85">{item.label}</span>
                    {idx < DASC_TRANSLATION_CHAIN.length - 1 && (
                      <span className="text-white/25">→</span>
                    )}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('dasc')}
                className="mt-2 inline-flex items-center gap-2 border border-white px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black"
              >
                Explore DASC
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── SUBSTACK DISPATCHES (BLOG EMPTY FOR NOW, UPDATED VIA SUBSTACK) ── */}
      <section className="border-b border-white/12 bg-[#050505] py-16 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              Blog &amp; Dispatches · Updated via Substack
            </p>
            <h2 className="mt-2 font-mono text-2xl font-bold text-white md:text-3xl">
              Writing lives on Substack.
            </h2>
            <p className="mt-2 text-sm text-white/55">
              Read ongoing essays directly — including{' '}
              <a
                href={SOCIAL_LINKS.substackFeaturedPost}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:opacity-80"
              >
                Being in Modern Era
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={SOCIAL_LINKS.substackFeaturedPost}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black transition-colors hover:bg-transparent hover:text-white"
            >
              Read on Substack
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 border border-white/25 px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white/80 transition-colors hover:border-white hover:text-white"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
