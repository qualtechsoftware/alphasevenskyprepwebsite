import Image from "next/image";
import Link from "next/link";
import { IconCheck, IconGroundBriefing, IconRunwayTraining, IconSimulatorPfd } from "./icons";

const trust = [
  "DGCA-aligned curriculum",
  "Modern simulator suite",
  "Mentor-led progression",
];

/** Earth from space — city lights / globe (global aviation) */
const HERO_BG =
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=85&w=2400&auto=format&fit=crop";

const cards = [
  {
    title: "Commercial pathway",
    description:
      "Structured multi-phase training from foundations to checkride readiness, paced for clarity and confidence.",
    icon: IconRunwayTraining,
    accent: "from-teal-brand to-sky-brand",
    tags: [
      { label: "CPL track", style: "bg-sky-200 text-sky-950 ring-1 ring-sky-400/60" },
      { label: "Flight hours", style: "bg-amber-200 text-amber-950 ring-1 ring-amber-400/60" },
      { label: "Check prep", style: "bg-fuchsia-200 text-fuchsia-950 ring-1 ring-fuchsia-400/55" },
    ],
  },
  {
    title: "Simulator training",
    description:
      "Scenario-rich sessions in a full-motion environment so procedures feel second nature before you strap in.",
    icon: IconSimulatorPfd,
    accent: "from-sky-brand to-teal-brand",
    tags: [
      { label: "IFR", style: "bg-violet-200 text-violet-950 ring-1 ring-violet-400/60" },
      { label: "CRM", style: "bg-indigo-200 text-indigo-950 ring-1 ring-indigo-400/60" },
      { label: "Upset recovery", style: "bg-sky-200 text-sky-950 ring-1 ring-sky-400/60" },
    ],
  },
  {
    title: "Ground school",
    description:
      "Meteorology, navigation, regulations, and aircraft systems taught with visuals, drills, and assessments.",
    icon: IconGroundBriefing,
    accent: "from-logo-sky to-teal-brand",
    tags: [
      { label: "DGCA prep", style: "bg-amber-200 text-amber-950 ring-1 ring-amber-400/60" },
      { label: "Theory", style: "bg-emerald-200 text-emerald-950 ring-1 ring-emerald-400/60" },
      { label: "Exams", style: "bg-cyan-200 text-cyan-950 ring-1 ring-cyan-400/60" },
    ],
  },
];

export function Hero() {
  return (
    <section className="relative isolate -mb-px min-h-[max(calc(100svh-6rem),calc(100dvh-6rem))] overflow-hidden bg-navy after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:z-[1] after:h-3 after:bg-navy">
      <Image
        src={HERO_BG}
        alt=""
        fill
        priority
        className="object-cover object-center scale-105"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-navy/[0.88] via-navy/[0.82] to-[#0a1f38]/[0.86]"
        aria-hidden
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_38%_at_75%_18%,rgba(135,206,235,0.14),transparent_62%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_15%_85%,rgba(91,164,181,0.1),transparent_55%)]" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-navy" />

      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 pt-8 pb-14 sm:px-6 sm:pt-10 sm:pb-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10 lg:px-8 lg:pt-12 lg:pb-20">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/80 sm:text-sm sm:tracking-[0.2em]">
            Prepare · Learn · Fly high
          </p>
          <h1 className="mt-3 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Launch your career with{" "}
            <span className="text-logo-sky">world-class pilot training</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/95">
            Alpha Seven Aviation Skyprep combines disciplined ground school, premium
            simulator time, and flight-line coaching so you graduate as a confident,
            regulation-ready aviator.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 sm:gap-4">
            <Link
              href="#programs"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-navy shadow-lg transition hover:bg-slate-50"
            >
              Explore programs
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/80 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Talk to admissions
              <span aria-hidden>→</span>
            </Link>
          </div>

          <ul className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-6 lg:mt-9">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm font-semibold text-white">
                <span className="flex size-5 items-center justify-center rounded-full bg-teal-brand text-white shadow-sm">
                  <IconCheck className="size-3 stroke-[3.5]" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden w-full max-w-[min(100%,38rem)] shrink-0 justify-self-end lg:block">
          <div className="grid grid-cols-2 items-stretch gap-4">
            {cards.slice(0, 2).map((card, i) => (
              <FeatureCard key={card.title} card={card} index={i} />
            ))}
            <div className="col-span-2 flex justify-center">
              <div className="w-[calc(50%-0.5rem)] min-w-0 max-w-[18.5rem]">
                <FeatureCard card={cards[2]} index={2} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
          {cards.map((card, i) => (
            <FeatureCard key={card.title} card={card} compact index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

type CardData = (typeof cards)[number];

function TagChips({
  tags,
  tagBaseDelay,
  compact,
}: {
  tags: CardData["tags"];
  tagBaseDelay: number;
  compact?: boolean;
}) {
  const pt = compact ? "pt-4" : "pt-5";
  if (tags.length === 3) {
    const [a, b, c] = tags;
    return (
      <div className={`mx-auto mt-auto flex w-full flex-col items-center gap-1.5 ${pt}`}>
        <div className="flex flex-wrap justify-center gap-1.5">
          <span
            style={{ animationDelay: `${tagBaseDelay}ms` }}
            className={`hero-tile-tag inline-flex shrink-0 items-center rounded-full px-2 py-1 text-[10px] font-semibold leading-tight shadow-sm sm:px-2.5 sm:text-[11px] ${a.style}`}
          >
            {a.label}
          </span>
          <span
            style={{ animationDelay: `${tagBaseDelay + 90}ms` }}
            className={`hero-tile-tag inline-flex shrink-0 items-center rounded-full px-2 py-1 text-[10px] font-semibold leading-tight shadow-sm sm:px-2.5 sm:text-[11px] ${b.style}`}
          >
            {b.label}
          </span>
        </div>
        <div className="flex justify-center">
          <span
            style={{ animationDelay: `${tagBaseDelay + 180}ms` }}
            className={`hero-tile-tag inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[10px] font-semibold leading-tight shadow-sm sm:px-3 sm:text-[11px] ${c.style}`}
          >
            {c.label}
          </span>
        </div>
      </div>
    );
  }
  return (
    <div className={`mt-auto flex flex-wrap justify-center gap-2 ${pt}`}>
      {tags.map((tag, ti) => (
        <span
          key={tag.label}
          style={{ animationDelay: `${tagBaseDelay + ti * 90}ms` }}
          className={`hero-tile-tag inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold leading-tight shadow-sm sm:text-[11px] sm:px-3 ${tag.style}`}
        >
          {tag.label}
        </span>
      ))}
    </div>
  );
}

function FeatureCard({
  card,
  compact = false,
  index = 0,
}: {
  card: CardData;
  compact?: boolean;
  index?: number;
}) {
  const Icon = card.icon;
  const pad = compact ? "p-4 pt-5" : "p-5 pt-6";
  const iconWrap = compact ? "size-11 rounded-xl" : "size-14 rounded-2xl";
  const iconSize = compact ? "size-5" : "size-6";
  const tileDelay = index * 130;
  const iconAnimDelay = tileDelay + 420;
  const tagBaseDelay = tileDelay + 200;
  return (
    <article
      style={{ animationDelay: `${tileDelay}ms` }}
      className={`hero-tile group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/25 bg-white/[0.97] text-center shadow-[0_18px_44px_-12px_rgba(0,20,40,0.52)] backdrop-blur-[2px] transition duration-300 ease-out hover:-translate-y-1 hover:border-white/50 hover:shadow-[0_26px_56px_-12px_rgba(0,20,40,0.65)] motion-reduce:transform-none ${pad}`}
    >
      <div
        className={`absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r ${card.accent} opacity-95 transition duration-500 group-hover:scale-x-[1.02]`}
        aria-hidden
      />
      <div
        style={{ animationDelay: `${iconAnimDelay}ms` }}
        className={`hero-tile-icon-float mx-auto flex items-center justify-center rounded-2xl bg-gradient-to-br ${card.accent} p-[1.5px] shadow-md motion-reduce:animate-none`}
      >
        <div className={`flex items-center justify-center bg-white text-navy ${iconWrap}`}>
          <Icon className={iconSize} />
        </div>
      </div>
      <h3 className="mt-3 text-sm font-bold leading-snug tracking-tight text-navy sm:text-base">
        {card.title}
      </h3>
      <p className="mt-2 min-h-[4.5rem] text-xs leading-relaxed text-slate-600 sm:min-h-[5.25rem] sm:text-sm">
        {card.description}
      </p>
      <TagChips tags={card.tags} tagBaseDelay={tagBaseDelay} compact={compact} />
    </article>
  );
}
