import Link from "next/link";

type FeatureCardProps = {
  title: string;
  body: string;
  href?: string;
  linkLabel?: string;
  step?: number;
};

export function FeatureCard({ title, body, href, linkLabel = "Learn more", step }: FeatureCardProps) {
  return (
    <article className="rounded-xl border border-chart-navy/10 bg-white p-7 shadow-sm">
      {step === undefined ? null : (
        <span
          aria-hidden="true"
          className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-chart-navy text-sm font-bold text-white"
        >
          {step}
        </span>
      )}
      <h3 className="text-xl font-bold tracking-tight text-chart-navy">{title}</h3>
      <p className="mt-3 leading-relaxed text-chart-ink/90">{body}</p>
      {href ? (
        <Link
          href={href}
          className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-chart-teal underline underline-offset-4 transition hover:text-chart-navy"
        >
          {linkLabel}
        </Link>
      ) : null}
    </article>
  );
}
