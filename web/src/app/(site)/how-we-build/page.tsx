import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { FeatureCard } from "@/components/FeatureCard";
import { brandImages } from "@/lib/site-content";
import { pageUrlMetadata } from "@/lib/seo";

export const metadata = {
  title: "How We Build",
  description:
    'How Chart Room AI builds: a written scope, checks for "done" written first, review before release, and status you can follow. Built carefully. Released with confidence.',
  ...pageUrlMetadata("/how-we-build"),
};

const benefits = [
  {
    title: "Fewer surprises",
    body: "Every project starts with tough questions and a written scope before anything is built. You know what you're getting, what it costs, and what's out of bounds before work begins.",
  },
  {
    title: "Tested before it ships",
    body: 'We write the checks for "done" first, in plain language you can read. The work isn\'t finished until those checks pass, so "it\'s done" means it actually works.',
  },
  {
    title: "Careful releases",
    body: "Every change is reviewed, including by more than one AI model, and goes out through a gated release. Nothing reaches your live systems without passing review.",
  },
  {
    title: "Always know where things stand",
    body: "Our tickets and status updates stay in step with the work, in GitHub, ClickUp, or Jira, whichever you use. You never have to chase us for an update.",
  },
];

const steps = ["Planned", "Tested", "Reviewed", "Released"];

export default function HowWeBuildPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-chart-navy text-white">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(212,175,55,0.22),transparent_26%),radial-gradient(circle_at_80%_10%,rgba(0,180,168,0.18),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.08)_0_1px,transparent_1px_24px)]"
        />
        <div className="relative mx-auto grid max-w-5xl gap-12 px-4 py-14 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-20 lg:max-w-6xl">
          <div>
            <p className="inline-flex rounded-full border border-chart-gold/40 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-chart-gold">
              How we build
            </p>
            <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight md:text-6xl">
              Built carefully. Released with confidence.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
              Every tool we set up for your business goes through the same disciplined process, so
              it works on day one and keeps working.
            </p>
          </div>
          <div className="mx-auto w-full max-w-sm rounded-[2rem] border border-chart-gold/35 bg-white/[0.07] p-5 shadow-2xl shadow-black/25 backdrop-blur md:max-w-none">
            <div className="rounded-[1.5rem] border border-chart-gold/25 bg-chart-navy/70 p-3">
              <Image
                src={brandImages.shipsWheelCompass}
                alt=""
                width={687}
                height={1024}
                className="h-auto w-full rounded-2xl object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-chart-navy/10 bg-chart-surface">
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-24 lg:max-w-6xl">
          <p className="max-w-3xl text-lg leading-relaxed text-chart-ink md:text-xl">
            At Chart Room AI, we pair AI-assisted development with old-fashioned engineering
            discipline. Our process was refined over 18 months of hands-on building by our founder,
            Marc Cheatham. AI helps us move faster. The process makes sure faster never means
            sloppier.
          </p>
        </div>
      </section>

      <section id="how-it-helps-you" className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-24 lg:max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-chart-navy md:text-4xl">
            How it helps you
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {benefits.map((item, index) => (
              <FeatureCard key={item.title} {...item} step={index + 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-chart-navy/10 bg-chart-surface">
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-24 lg:max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-chart-navy md:text-4xl">
            What we build with
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-chart-ink">
            Python and Django, ASP.NET Core, Angular, PowerShell, and Azure infrastructure. Each one
            is backed by our own reusable standards and AI skills, not one-off prompts.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-24 lg:max-w-6xl">
          <div className="rounded-2xl border border-chart-gold/35 bg-white p-8 shadow-sm">
            <h2 className="text-3xl font-bold tracking-tight text-chart-navy">See it in action</h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-chart-ink">
              This website was built the same way: planned, tested, reviewed, and released through
              our gated pipeline. The same care goes into every back-office tool we set up for
              clients.
            </p>
            <ol aria-hidden="true" className="mt-8 flex flex-col gap-3 md:flex-row md:items-center">
              {steps.map((step, index) => (
                <li
                  key={step}
                  className={`flex items-center gap-3 text-sm font-semibold text-chart-navy ${
                    index < steps.length - 1 ? "md:flex-1" : ""
                  }`}
                >
                  <span className="h-3 w-3 shrink-0 rounded-full bg-chart-teal" />
                  {step}
                  {index < steps.length - 1 ? (
                    <span className="hidden h-px flex-1 bg-chart-teal/40 md:block" />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand
        title="Let's build something that works on day one."
        body={null}
        buttonLabel="Book a 15-minute intro call"
      />
    </>
  );
}
