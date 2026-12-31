import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { CopyEmailButton } from "@/components/copy-email-button";
import { HeroReveal, Reveal } from "@/components/motion-primitives";
import { Navbar } from "@/components/navbar";
import { ProjectIndex } from "@/components/project-index";
import { PORTFOLIO } from "@/data/portfolio";

export default function HomePage() {
  const currentYear = new Date().getFullYear();

  return (
    <div id="top" className="min-h-screen bg-bg text-ink">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 sm:px-8">
        {/* Hero */}
        <section className="pb-20 pt-20 sm:pb-28 sm:pt-28 lg:pt-32">
          <HeroReveal delay={0}>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
              {PORTFOLIO.availability.active && (
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-ink-secondary">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--status-green)]"
                    aria-hidden="true"
                  />
                  {PORTFOLIO.availability.label}
                </span>
              )}
              <span>{PORTFOLIO.location}</span>
            </div>
          </HeroReveal>

          <HeroReveal delay={0.08}>
            <h1 className="mt-8 max-w-4xl font-serif text-[2.65rem] leading-[1.08] tracking-[-0.025em] text-ink sm:text-6xl lg:text-[4.25rem]">
              {PORTFOLIO.headline.before}
              <em className="font-normal italic text-accent">
                {PORTFOLIO.headline.italic}
              </em>
              {PORTFOLIO.headline.after}
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.16}>
            <p className="mt-7 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
              {PORTFOLIO.intro}
            </p>
          </HeroReveal>

          <HeroReveal delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <CopyEmailButton email={PORTFOLIO.email} />
              <a
                href="#work"
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-sm text-ink transition-colors hover:border-border-strong hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <span>View selected work</span>
                <ArrowDownRight className="h-4 w-4 text-muted" strokeWidth={1.6} />
              </a>
              {PORTFOLIO.resumeUrl && (
                <a
                  href={PORTFOLIO.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link ml-1 text-sm text-muted transition-colors hover:text-ink"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </a>
              )}
            </div>
          </HeroReveal>
        </section>

        {/* Selected Work */}
        <section id="work" className="scroll-mt-20 border-t border-border py-20 sm:py-24">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  01 / Selected Work
                </p>
                <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                  Recent projects &amp; case studies
                </h2>
              </div>
              <p className="text-sm text-muted">
                Select any row for architecture notes and links.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ProjectIndex projects={PORTFOLIO.projects} />
          </Reveal>
        </section>

        {/* About & Capabilities */}
        <section id="about" className="scroll-mt-20 border-t border-border py-20 sm:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                02 / About
              </p>
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                Clarity over complexity, craft in the details.
              </h2>
              <div className="mt-7 space-y-5 text-[15.5px] leading-[1.78] text-ink-secondary">
                {PORTFOLIO.about.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5 lg:pt-8">
              <div className="space-y-8 border-t border-border pt-7 lg:border-t-0 lg:pt-0">
                {PORTFOLIO.capabilities.map((group) => (
                  <div key={group.title} className="border-b border-border pb-6 last:border-b-0">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      {group.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-border bg-surface/50 px-3 py-1 text-xs text-ink-secondary"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          className="scroll-mt-20 border-t border-border py-20 sm:py-24"
        >
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              03 / Experience
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
              Where I’ve contributed
            </h2>
          </Reveal>

          <div className="mt-10 border-t border-border">
            {PORTFOLIO.experience.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={idx * 0.06}
                className="border-b border-border last:border-b-0"
              >
                <article className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:gap-6">
                  <div className="sm:col-span-3">
                    <p className="font-mono text-xs tabular-nums text-muted">
                      {item.period}
                    </p>
                    <p className="mt-1 text-xs text-muted">{item.location}</p>
                  </div>

                  <div className="sm:col-span-9">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h3 className="font-serif text-2xl tracking-tight text-ink">
                        {item.role}
                      </h3>
                      <span className="text-sm text-muted">at {item.company}</span>
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                      {item.summary}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {item.achievements.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3 text-sm leading-relaxed text-muted"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Writing */}
        <section
          id="writing"
          className="scroll-mt-20 border-t border-border py-20 sm:py-24"
        >
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              04 / Writing
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
              Selected notes &amp; essays
            </h2>
          </Reveal>

          <div className="mt-10 border-t border-border">
            {PORTFOLIO.writing.map((post, idx) => (
              <Reveal
                key={post.id}
                delay={idx * 0.06}
                className="border-b border-border last:border-b-0"
              >
                <a
                  href={post.url}
                  className="group grid grid-cols-1 gap-2 py-6 transition-colors hover:bg-surface/60 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-3"
                >
                  <span className="font-mono text-xs text-muted sm:col-span-2">
                    {post.date}
                  </span>
                  <div className="sm:col-span-8">
                    <h3 className="font-serif text-xl text-ink transition-colors group-hover:text-accent sm:text-2xl">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{post.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between sm:col-span-2 sm:justify-end sm:gap-2">
                    <span className="font-mono text-xs text-muted">
                      {post.readTime}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      strokeWidth={1.6}
                    />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 border-t border-border py-20 sm:py-28">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              05 / Contact
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.12] tracking-tight text-ink sm:text-5xl">
              Have something thoughtful to build?{" "}
              <em className="font-normal italic text-accent">Let’s talk.</em>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary">
              Whether it’s a full-time engineering role, a collaboration, or just a
              quick note, my inbox is always open.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PORTFOLIO.email}`}
                className="group inline-flex items-center gap-2 font-serif text-2xl tracking-tight text-ink transition-colors hover:text-accent sm:text-3xl"
              >
                <Mail className="h-5 w-5 text-muted transition-colors group-hover:text-accent" strokeWidth={1.6} />
                <span className="border-b border-border-strong pb-0.5 group-hover:border-accent">
                  {PORTFOLIO.email}
                </span>
              </a>
              <CopyEmailButton email={PORTFOLIO.email} variant="subtle" />
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-3">
              {PORTFOLIO.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border border-border bg-surface/30 px-4 py-3.5 transition-colors hover:border-border-strong hover:bg-surface"
                >
                  <div>
                    <span className="block text-sm font-medium text-ink">
                      {social.label}
                    </span>
                    <span className="block font-mono text-xs text-muted">
                      {social.handle}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    strokeWidth={1.6}
                  />
                </a>
              ))}
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-6 py-8 text-xs text-muted sm:flex-row sm:items-center sm:px-8">
          <p className="font-mono">
            © {currentYear} {PORTFOLIO.name} · {PORTFOLIO.domain}
          </p>
          <a
            href="#top"
            className="editorial-link font-mono text-muted transition-colors hover:text-ink"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
