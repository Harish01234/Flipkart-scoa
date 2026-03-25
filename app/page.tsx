export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-16 left-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute top-24 right-10 h-48 w-48 rounded-full bg-secondary/10 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-border bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
              Smart, scalable design system
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl leading-tight">
              Build elegant products with{" "}
              <span className="text-primary">semantic colors</span>{" "}
              that actually make sense.
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-7 text-muted">
              A modern landing page designed around your global theme tokens.
              Primary drives actions, secondary supports key content, and
              accent is reserved for attention where it matters most.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button
                className="rounded-xl bg-primary px-6 py-3.5 text-white font-medium shadow-sm transition-all duration-300 hover:bg-primary-hover hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
              >
                Start Building
              </button>

              <button
                className="rounded-xl border border-border bg-background px-6 py-3.5 font-medium text-foreground transition-all duration-300 hover:border-border-hover hover:bg-secondary/5 hover:text-secondary"
              >
                Explore Components
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                Semantic button system
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
                Balanced supporting color
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                Focus-driven CTA accents
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:border-border-hover hover:shadow-md">
            <p className="text-sm font-medium text-muted">Consistency</p>
            <h3 className="mt-2 text-3xl font-bold text-primary">100%</h3>
            <p className="mt-2 text-sm text-muted">
              Unified color tokens across layouts, buttons, cards, and content.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:border-border-hover hover:shadow-md">
            <p className="text-sm font-medium text-muted">Faster UI Scaling</p>
            <h3 className="mt-2 text-3xl font-bold text-secondary">3x</h3>
            <p className="mt-2 text-sm text-muted">
              Semantic styles make expansion simpler and cleaner for teams.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-accent/10 p-6 transition-all duration-300 hover:border-border-hover hover:shadow-md">
            <p className="text-sm font-medium text-accent">Attention Area</p>
            <h3 className="mt-2 text-3xl font-bold text-accent">CTA Ready</h3>
            <p className="mt-2 text-sm text-muted">
              Accent is reserved for urgency, focus, and high-visibility actions.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold text-secondary">
            Why this works
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            A landing page built with proper color responsibility
          </h2>
          <p className="mt-4 text-muted leading-7">
            Instead of throwing colors everywhere, each semantic token has a
            clear role in the interface. That makes the product feel cleaner,
            more premium, and easier to maintain.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="group rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-border-hover hover:shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
              P
            </div>
            <h3 className="mt-5 text-xl font-semibold group-hover:text-primary transition-colors">
              Primary Actions
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Main buttons, strong call-to-actions, and important interactive
              elements use the primary color.
            </p>
          </div>

          <div className="group rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-border-hover hover:shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary font-bold">
              S
            </div>
            <h3 className="mt-5 text-xl font-semibold group-hover:text-secondary transition-colors">
              Secondary Support
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Use secondary for supporting emphasis, visual rhythm, and softer
              highlights that should not overpower the UI.
            </p>
          </div>

          <div className="group rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-border-hover hover:shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent font-bold">
              A
            </div>
            <h3 className="mt-5 text-xl font-semibold group-hover:text-accent transition-colors">
              Accent Focus
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Accent should be used sparingly for urgency, offers, alerts,
              spotlight content, and conversion-focused areas.
            </p>
          </div>

          <div className="group rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-border-hover hover:shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-border text-foreground font-bold">
              B
            </div>
            <h3 className="mt-5 text-xl font-semibold transition-colors group-hover:text-foreground">
              Borders & Structure
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              Border and muted tokens keep the layout calm, structured, and easy
              to scan without adding visual noise.
            </p>
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section className="border-y border-border bg-secondary/5">
        <div className="max-w-7xl mx-auto px-6 py-16 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary">
              Color-guided UI decisions
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Good design is not only about beauty. It is about{" "}
              <span className="text-secondary">clarity and intention</span>.
            </h2>

            <p className="mt-5 text-muted leading-7">
              Primary guides the user to act. Secondary organizes supporting
              content. Accent draws the eye only when something deserves
              immediate attention. That balance is what makes a UI feel refined.
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-primary" />
                <span className="text-sm text-muted">
                  Use <span className="font-semibold text-foreground">primary</span> for
                  major buttons and important links.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-secondary" />
                <span className="text-sm text-muted">
                  Use <span className="font-semibold text-foreground">secondary</span> for
                  soft highlights and supporting emphasis.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-accent" />
                <span className="text-sm text-muted">
                  Use <span className="font-semibold text-foreground">accent</span> only
                  where attention must be captured quickly.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-background p-6 shadow-sm">
            <div className="rounded-2xl border border-border p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted">Design Health Score</p>
                  <h3 className="mt-1 text-2xl font-bold">Semantic UI Quality</h3>
                </div>
                <span className="rounded-full bg-accent/15 px-3 py-1 text-sm font-medium text-accent">
                  Excellent
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-muted">Primary usage</span>
                    <span className="font-medium text-primary">92%</span>
                  </div>
                  <div className="h-2 rounded-full bg-border overflow-hidden">
                    <div className="h-full w-[92%] rounded-full bg-primary" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-muted">Secondary balance</span>
                    <span className="font-medium text-secondary">81%</span>
                  </div>
                  <div className="h-2 rounded-full bg-border overflow-hidden">
                    <div className="h-full w-[81%] rounded-full bg-secondary" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-muted">Accent control</span>
                    <span className="font-medium text-accent">74%</span>
                  </div>
                  <div className="h-2 rounded-full bg-border overflow-hidden">
                    <div className="h-full w-[74%] rounded-full bg-accent" />
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-primary/5 border border-primary/15 p-4">
                <p className="text-sm text-muted">
                  Smart systems create predictable interfaces. Predictable
                  interfaces create better user trust.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing/CTA cards */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold text-accent">
            Designed for conversion
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Choose the experience that fits your product
          </h2>
          <p className="mt-4 text-muted leading-7">
            Accent is used here intentionally because this is a conversion zone.
            The user should notice the decision-making area immediately.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-border bg-background p-8 transition-all duration-300 hover:border-border-hover hover:shadow-xl">
            <p className="text-sm font-medium text-muted">Starter</p>
            <h3 className="mt-3 text-2xl font-bold">Clean foundation</h3>
            <p className="mt-3 text-muted text-sm leading-6">
              Best for simple products that need strong basics and good visual
              consistency.
            </p>
            <button className="mt-8 w-full rounded-xl border border-border px-5 py-3 font-medium transition-all duration-300 hover:border-border-hover hover:bg-secondary/5 hover:text-secondary">
              Choose Starter
            </button>
          </div>

          <div className="relative rounded-2xl border border-accent bg-accent/10 p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-black">
              Most Popular
            </span>
            <p className="text-sm font-medium text-accent">Pro</p>
            <h3 className="mt-3 text-2xl font-bold">Focused growth</h3>
            <p className="mt-3 text-sm leading-6 text-muted">
              A stronger design setup with proper semantic color usage and
              better conversion patterns.
            </p>
            <button className="mt-8 w-full rounded-xl bg-accent px-5 py-3 font-medium text-black transition-all duration-300 hover:bg-accent-hover hover:shadow-md">
              Choose Pro
            </button>
          </div>

          <div className="rounded-2xl border border-border bg-background p-8 transition-all duration-300 hover:border-border-hover hover:shadow-xl">
            <p className="text-sm font-medium text-muted">Enterprise</p>
            <h3 className="mt-3 text-2xl font-bold">Full semantic system</h3>
            <p className="mt-3 text-muted text-sm leading-6">
              Ideal for scalable apps where consistency, theming, and design
              governance matter across teams.
            </p>
            <button className="mt-8 w-full rounded-xl bg-primary px-5 py-3 font-medium text-white transition-all duration-300 hover:bg-primary-hover hover:shadow-md">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="rounded-3xl border border-border bg-foreground text-background p-8 sm:p-10 lg:p-12">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-accent/20 px-4 py-1.5 text-sm font-medium text-accent">
              Final call to action
            </span>

            <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">
              Make your landing page feel intentional, not randomly colored.
            </h2>

            <p className="mt-4 text-background/75 leading-7">
              A strong design system is not about adding more colors. It is
              about using the right color in the right place with consistency.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button className="rounded-xl bg-primary px-6 py-3.5 font-medium text-white transition-all duration-300 hover:bg-primary-hover hover:-translate-y-0.5 hover:shadow-lg">
                Build with Primary
              </button>

              <button className="rounded-xl bg-accent px-6 py-3.5 font-medium text-black transition-all duration-300 hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-lg">
                Highlight with Accent
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}