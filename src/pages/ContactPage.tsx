import {useState, type FormEvent} from 'react';
import {ArrowUpRight, Check, Mail} from 'lucide-react';
import {CONTACT_WELCOME, SOCIAL_LINKS} from '../data/amyndraData';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    track: 'Research Collaboration',
    message: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="dark-surface bg-black pt-16 text-white">
      <section className="border-b border-white/12 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
            Amyndra Labs / Contact
          </p>
          <h1 className="mt-3 font-mono text-4xl font-bold tracking-[-0.03em] text-white md:text-6xl">
            Interested in Intelligence Science?
          </h1>
          <p className="mt-4 max-w-xl text-sm text-white/60 md:text-base">
            We welcome researchers, thinkers, and collaborators exploring the foundations of
            intelligence and DASC safety programmes.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12">
          {/* Left: Direct Channels & Who We Welcome */}
          <div className="space-y-10 lg:col-span-5">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
                Direct Channel
              </div>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="mt-3 inline-flex items-center gap-2.5 font-mono text-base text-white underline underline-offset-4 transition-opacity hover:opacity-75"
              >
                <Mail className="h-4 w-4 text-white/60" aria-hidden="true" />
                {SOCIAL_LINKS.email}
              </a>

              <div className="mt-5 flex flex-wrap gap-5 font-mono text-xs uppercase tracking-[0.14em] text-white/50">
                <a
                  href={SOCIAL_LINKS.substack}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  Substack <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SOCIAL_LINKS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  X / Twitter <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
                We Welcome
              </div>
              <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
                {CONTACT_WELCOME.map((item) => (
                  <div
                    key={item.role}
                    className="flex items-baseline justify-between gap-4 py-3 text-sm"
                  >
                    <span className="font-mono text-xs font-semibold text-white">{item.role}</span>
                    <span className="text-right text-xs text-white/50">{item.scope}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Clean Monochrome Inquiry Form */}
          <div className="border border-white/15 bg-[#070707] p-7 md:p-9 lg:col-span-7">
            {submitted ? (
              <div className="py-10">
                <div className="inline-flex h-10 w-10 items-center justify-center bg-white text-black">
                  <Check className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-mono text-2xl font-bold text-white">Message Received</h2>
                <p className="mt-2 max-w-md text-sm text-white/60">
                  Thank you, {form.name}. Your note regarding {form.track} has been logged. You can
                  also reach us directly at {SOCIAL_LINKS.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({name: '', email: '', track: 'Research Collaboration', message: ''});
                  }}
                  className="mt-6 border border-white/30 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-white hover:border-white"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-white/50"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({...f, name: e.target.value}))}
                      placeholder="Your name"
                      className="mt-2 w-full border border-white/20 bg-black px-4 py-3 font-mono text-sm text-white placeholder:text-white/25 focus:border-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-white/50"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((f) => ({...f, email: e.target.value}))}
                      placeholder="your@email.com"
                      className="mt-2 w-full border border-white/20 bg-black px-4 py-3 font-mono text-sm text-white placeholder:text-white/25 focus:border-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-track"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-white/50"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="contact-track"
                    value={form.track}
                    onChange={(e) => setForm((f) => ({...f, track: e.target.value}))}
                    className="mt-2 w-full border border-white/20 bg-black px-4 py-3 font-mono text-sm text-white focus:border-white focus:outline-none"
                  >
                    <option>Research Collaboration</option>
                    <option>DASC Membership</option>
                    <option>Reading Group / Workshop</option>
                    <option>General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-white/50"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm((f) => ({...f, message: e.target.value}))}
                    placeholder="Share your research interest, question, or proposal..."
                    className="mt-2 w-full resize-none border border-white/20 bg-black px-4 py-3 font-mono text-sm text-white placeholder:text-white/25 focus:border-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full border border-white bg-white py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-black transition-colors hover:bg-transparent hover:text-white"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
