import Button from "@/components/Button";
import Container from "@/components/Container";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";

const featuredProjects = [
  {
    title: "The Ash Yard",
    type: "Mixed-use redevelopment",
    location: "Atlanta, GA",
    summary:
      "A former industrial parcel repositioned into a high-contrast residential and retail address with a disciplined public realm.",
    metrics: ["412,000 sq ft", "18-month delivery", "92% pre-leased"],
  },
  {
    title: "Cinder Block",
    type: "Hospitality conversion",
    location: "Nashville, TN",
    summary:
      "Adaptive reuse strategy that preserved raw material character while rebuilding circulation, light, and operational efficiency.",
    metrics: ["128 keys", "Historic shell retained", "34% energy reduction"],
  },
  {
    title: "Southline Depot",
    type: "Commercial campus",
    location: "Charlotte, NC",
    summary:
      "A phased development system designed to open early, scale cleanly, and keep tenant identity visible across every touchpoint.",
    metrics: ["3-building campus", "Phased turnover", "Zero major change orders"],
  },
];

const caseStudies = [
  {
    name: "Ridge House",
    challenge: "Fragmented brand, no coherent public narrative, and a premium product hidden behind generic visuals.",
    response: "Reframed the project as a private enclave with a colder edit, tighter material palette, and sharper sales journey.",
    outcome: "Qualified lead volume rose 41% after launch.",
  },
  {
    name: "Metric Row",
    challenge: "Complex urban planning story that investors understood but future residents did not.",
    response: "Built an editorial structure that translated density, access, and value into a simpler visual sequence.",
    outcome: "Investor deck, web launch, and on-site signage aligned into one system.",
  },
  {
    name: "Stone Quarter",
    challenge: "High-value commercial development with weak differentiation inside a crowded category.",
    response: "Created a harder visual identity and proof-led content model centered on delivery discipline.",
    outcome: "Leasing conversations moved from price-first to positioning-first.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Frame the story",
    body: "We identify the tension, value, and proof points that make a project legible in seconds.",
  },
  {
    number: "02",
    title: "Build the system",
    body: "We translate strategy into a visual and content system that can scale across launch, sales, and investor touchpoints.",
  },
  {
    number: "03",
    title: "Pressure-test the experience",
    body: "We refine pacing, accessibility, and motion until the interface feels deliberate rather than decorated.",
  },
];

const testimonials = [
  {
    quote:
      "They turned a technically strong project into something people could actually feel. The market response changed immediately.",
    author: "Leah Morgan",
    role: "Development Director, Northline Partners",
  },
  {
    quote:
      "The work felt editorial, not promotional. That distinction mattered to our investors and our buyers.",
    author: "Calvin Reid",
    role: "Founder, Ridge House Collective",
  },
];

const proofStats = [
  { label: "Projects positioned", value: "26" },
  { label: "Average engagement lift", value: "38%" },
  { label: "Markets delivered", value: "9" },
];

export default function Home() {
  return (
    <>
      <Section
        id="hero"
        className="flex items-center border-b border-borderSubtle"
      >
        <Container className="section-shell gap-12">
          <div className="grid gap-10 pt-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div className="space-y-8">
              <span className="inline-flex border border-primary px-3 py-2 text-xs font-bold uppercase tracking-[0.24em] text-primary">
                Story-led development presence
              </span>
              <h1 className="max-w-5xl font-heading text-[clamp(3.5rem,9vw,7.5rem)] font-bold leading-[0.88] tracking-brutal text-textPrimary">
                Raw identity for construction and development brands that need
                to look inevitable.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-textSecondary">
                We build high-contrast digital experiences for projects that
                need authority, clarity, and proof without generic real-estate
                polish.
              </p>
            </div>
            <div className="editorial-panel grid gap-px overflow-hidden border-textPrimary bg-textPrimary">
              <div className="grid grid-cols-2 gap-px">
                <div className="bg-primary p-6 text-background">
                  <p className="text-xs font-bold uppercase tracking-[0.22em]">
                    Visual stance
                  </p>
                  <p className="mt-12 max-w-[12rem] text-xl font-bold leading-tight">
                    Brutalist structure with editorial restraint.
                  </p>
                </div>
                <div className="bg-surface p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                    Build logic
                  </p>
                  <p className="mt-12 max-w-[12rem] text-xl font-bold leading-tight text-textPrimary">
                    Strategy, case studies, conversion.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-[1.2fr_0.8fr] gap-px">
                <div className="bg-background p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                    Signature move
                  </p>
                  <div className="mt-10 grid grid-cols-3 gap-2">
                    <div className="h-20 border border-textPrimary bg-surface" />
                    <div className="h-20 border border-textPrimary bg-textPrimary" />
                    <div className="h-20 border border-textPrimary bg-cta" />
                  </div>
                </div>
                <div className="bg-textPrimary p-6 text-background">
                  <p className="text-xs font-bold uppercase tracking-[0.22em]">
                    Tone
                  </p>
                  <p className="mt-10 text-3xl font-bold leading-none">
                    Direct.
                    <br />
                    Minimal.
                    <br />
                    Confident.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-8 border-t border-borderSubtle py-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
            <div className="flex flex-wrap gap-3">
              <Button href="#featured-work">View featured work</Button>
              <Button href="#contact" variant="secondary">
                Start a conversation
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {proofStats.map((stat) => (
                <div key={stat.label} className="border-l border-borderSubtle pl-4">
                  <p className="font-heading text-3xl font-bold text-textPrimary">
                    {stat.value}
                  </p>
                  <p className="text-sm uppercase tracking-[0.16em] text-textSecondary">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-sm uppercase tracking-[0.16em] text-textSecondary">
              Scroll for the full story
            </p>
          </div>
        </Container>
      </Section>

      <Section id="about" className="border-b border-borderSubtle">
        <Container className="section-shell gap-12">
          <SectionHeading
            eyebrow="About / Philosophy"
            title="Every project needs a point of view before it needs decoration."
            body="Our work treats the site like an editorial object. We reduce noise, make the hierarchy obvious, and give the strongest proof the loudest voice."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              "High contrast layouts create instant hierarchy and slower, more intentional reading.",
              "Case studies do the selling. Personality is built through proof, not ornament.",
              "Accessibility, performance, and discipline are non-negotiable because premium work should still feel effortless.",
            ].map((item) => (
              <article key={item} className="editorial-card p-8">
                <p className="text-lg leading-8 text-textPrimary">{item}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="featured-work" className="border-b border-borderSubtle">
        <Container className="section-shell gap-12">
          <SectionHeading
            eyebrow="Featured Work"
            title="Case-study browsing designed like a contact sheet."
            body="Desktop uses a manual horizontal gallery to keep rhythm and visual impact. On mobile, the same work stacks cleanly to avoid layout-breaking scroll."
          />

          <div className="hidden snap-x snap-mandatory gap-6 overflow-x-auto pb-6 lg:flex">
            {featuredProjects.map((project, index) => (
              <article
                key={project.title}
                className="editorial-card min-h-[460px] min-w-[34rem] snap-start p-8"
              >
                <div className="flex h-full flex-col justify-between gap-8">
                  <div className="space-y-8">
                    <div className="flex items-center justify-between border-b border-borderSubtle pb-4">
                      <span className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                        0{index + 1}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-textSecondary">
                        {project.location}
                      </span>
                    </div>
                    <div className="grid gap-4">
                      <p className="text-sm uppercase tracking-[0.18em] text-accent">
                        {project.type}
                      </p>
                      <h3 className="font-heading text-5xl font-bold leading-none tracking-brutal text-textPrimary">
                        {project.title}
                      </h3>
                      <p className="max-w-xl text-body text-textSecondary">
                        {project.summary}
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-32 border border-textPrimary bg-surface" />
                      <div className="h-32 border border-textPrimary bg-primary" />
                      <div className="h-32 border border-textPrimary bg-textPrimary" />
                    </div>
                  </div>
                  <div className="grid gap-3 border-t border-borderSubtle pt-6">
                    {project.metrics.map((metric) => (
                      <p
                        key={metric}
                        className="text-sm font-bold uppercase tracking-[0.18em] text-textPrimary"
                      >
                        {metric}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="grid gap-6 lg:hidden">
            {featuredProjects.map((project, index) => (
              <article key={project.title} className="editorial-card p-6">
                <div className="flex items-center justify-between border-b border-borderSubtle pb-4">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                    0{index + 1}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-textSecondary">
                    {project.location}
                  </span>
                </div>
                <p className="mt-6 text-sm uppercase tracking-[0.18em] text-accent">
                  {project.type}
                </p>
                <h3 className="mt-3 font-heading text-4xl font-bold leading-none tracking-brutal text-textPrimary">
                  {project.title}
                </h3>
                <p className="mt-4 text-textSecondary">{project.summary}</p>
                <div className="mt-6 grid gap-3">
                  {project.metrics.map((metric) => (
                    <p
                      key={metric}
                      className="text-sm font-bold uppercase tracking-[0.18em] text-textPrimary"
                    >
                      {metric}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="case-studies" className="border-b border-borderSubtle">
        <Container className="section-shell gap-12">
          <SectionHeading
            eyebrow="Case Studies"
            title="Deep dives that move from challenge to position to outcome."
            body="No walls of text. Every study is structured to make the commercial logic visible."
          />
          <div className="grid gap-6 xl:grid-cols-3">
            {caseStudies.map((study) => (
              <article key={study.name} className="editorial-card p-8">
                <div className="mb-8 inline-flex border border-primary px-3 py-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                  {study.name}
                </div>
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                      Challenge
                    </p>
                    <p className="mt-2 text-textSecondary">{study.challenge}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                      Response
                    </p>
                    <p className="mt-2 text-textSecondary">{study.response}</p>
                  </div>
                  <div className="border-t border-borderSubtle pt-6">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                      Outcome
                    </p>
                    <p className="mt-2 font-bold text-textPrimary">{study.outcome}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="process" className="border-b border-borderSubtle">
        <Container className="section-shell gap-12">
          <SectionHeading
            eyebrow="Process / Method"
            title="A tight system built for clarity, not spectacle."
            body="Motion stays fast. Interfaces stay legible. The method is designed to preserve confidence from first impression through conversion."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {processSteps.map((step) => (
              <article key={step.number} className="editorial-panel p-8">
                <p className="text-6xl font-bold leading-none tracking-brutal text-primary">
                  {step.number}
                </p>
                <h3 className="mt-8 font-heading text-3xl font-bold leading-none text-textPrimary">
                  {step.title}
                </h3>
                <p className="mt-4 text-textSecondary">{step.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="testimonials" className="border-b border-borderSubtle">
        <Container className="section-shell gap-12">
          <SectionHeading
            eyebrow="Testimonials / Proof"
            title="Confidence backed by delivery."
            body="The visual system is only credible if the work behind it is precise."
          />
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-6">
              {testimonials.map((item) => (
                <blockquote key={item.author} className="editorial-card p-8">
                  <p className="text-2xl leading-10 text-textPrimary">
                    “{item.quote}”
                  </p>
                  <footer className="mt-8 border-t border-borderSubtle pt-5">
                    <p className="font-bold uppercase tracking-[0.16em] text-textPrimary">
                      {item.author}
                    </p>
                    <p className="mt-2 text-sm uppercase tracking-[0.16em] text-textSecondary">
                      {item.role}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
            <aside className="editorial-panel flex flex-col justify-between p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                  Audit checklist
                </p>
                <ul className="mt-8 grid gap-4 text-sm uppercase tracking-[0.16em] text-textPrimary">
                  <li>WCAG AA contrast aware</li>
                  <li>Keyboard-focused navigation</li>
                  <li>Reduced motion supported</li>
                  <li>Light and dark mode tokens</li>
                  <li>Manual gallery browsing only</li>
                </ul>
              </div>
              <p className="mt-10 max-w-sm text-textSecondary">
                Every proof surface is structured to keep trust visible without
                forcing the user to decode the interface.
              </p>
            </aside>
          </div>
        </Container>
      </Section>

      <Section id="contact" className="border-b border-borderSubtle">
        <Container className="section-shell gap-12">
          <SectionHeading
            eyebrow="Call To Action"
            title="If the project deserves a stronger digital presence, we should talk."
            body="Straightforward next steps. No friction, no hidden forms, no vague calls to action."
          />
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="editorial-panel p-8">
              <div className="grid gap-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                    Scope
                  </p>
                  <p className="mt-2 text-lg text-textPrimary">
                    Brand systems, launch websites, case-study frameworks, and
                    conversion-focused storytelling for development projects.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                    Typical engagement
                  </p>
                  <p className="mt-2 text-lg text-textPrimary">
                    4 to 10 weeks from strategy to launch-ready interface.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button href="mailto:hello@starconstruction.dev">
                    hello@starconstruction.dev
                  </Button>
                  <Button href="tel:+14045550189" variant="secondary">
                    +1 (404) 555-0189
                  </Button>
                </div>
              </div>
            </div>
            <div className="editorial-card flex flex-col justify-between p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  Response model
                </p>
                <p className="mt-6 text-4xl font-bold leading-none tracking-brutal text-textPrimary">
                  Clear brief.
                  <br />
                  Honest scope.
                  <br />
                  Fast answer.
                </p>
              </div>
              <p className="mt-10 text-textSecondary">
                Best fit for teams with a real project, defined ambition, and a
                need for sharper market perception.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <footer className="bg-textPrimary py-10 text-background" id="footer">
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-heading text-3xl font-bold tracking-brutal">
              Star Construction
            </p>
            <p className="mt-3 max-w-md text-sm uppercase tracking-[0.16em] text-background/70">
              Construction and development storytelling shaped for clarity,
              proof, and conversion.
            </p>
          </div>
          <div className="grid gap-2 text-sm uppercase tracking-[0.16em] text-background/70">
            <p>Atlanta, Georgia</p>
            <p>hello@starconstruction.dev</p>
            <p>Strategy / Identity / Web</p>
          </div>
        </Container>
      </footer>
    </>
  );
}
