import { IconCheck, IconGradCap, IconPlane, IconSimulator } from "./icons";

const pillars = [
  {
    title: "Safety-first culture",
    body: "Every lesson reinforces threat and error management, checklist discipline, and sound aeronautical decision making.",
  },
  {
    title: "Transparent milestones",
    body: "You always know what comes next: syllabus maps, progress reviews, and simulator debriefs with clear action items.",
  },
  {
    title: "Career runway",
    body: "Resume workshops, airline interview prep, and networking touchpoints so training connects to your first seat.",
  },
];

const programBlocks = [
  {
    id: "programs" as const,
    eyebrow: "Flight line",
    title: "Commercial pilot pathway",
    body: "Dual instruction, solo consolidation, and stage checks under chief pilots who care about standards, not just hours.",
    icon: IconPlane,
  },
  {
    id: "simulator" as const,
    eyebrow: "Lab",
    title: "Full-flight simulator",
    body: "Glass cockpit flows, partial-panel work, and line-oriented scenarios in a climate-controlled, motion-capable trainer.",
    icon: IconSimulator,
  },
  {
    id: "ground-school" as const,
    eyebrow: "Classroom",
    title: "Ground school & exams",
    body: "Small batches, visual aids, and question banks aligned to regulatory syllabi so theory sticks before you ever taxi out.",
    icon: IconGradCap,
  },
];

export function ContentSections() {
  return (
    <>
      <section className="relative z-10 -mt-px border-b border-slate-100 bg-slate-50/60 py-20 sm:py-24" id="about">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Built like a modern airline academy
            </h2>
            <p className="mt-4 text-lg text-muted">
              We combine the structure of a corporate training department with the
              mentorship of a boutique school—so you are never anonymous in the
              system.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm"
              >
                <div className="flex size-10 items-center justify-center rounded-full bg-teal-brand/15 text-navy">
                  <IconCheck className="size-5 stroke-[2.5]" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24" aria-labelledby="programs-heading">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-brand">
              Programs
            </p>
            <h2 id="programs-heading" className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              One institute. Three engines of progress.
            </h2>
          </div>

          <div className="space-y-12">
            {programBlocks.map((block, i) => {
              const reverse = i % 2 === 1;
              return (
              <div
                key={block.id}
                id={block.id}
                className="grid gap-10 rounded-3xl border border-slate-100 bg-white p-8 shadow-sm lg:grid-cols-[1fr_1.1fr] lg:items-center lg:p-12"
              >
                <div className={reverse ? "lg:order-2" : undefined}>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-brand">
                    {block.eyebrow}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold text-navy">{block.title}</h3>
                  <p className="mt-4 text-muted leading-relaxed">{block.body}</p>
                  <ul className="mt-6 space-y-3 text-sm text-navy/90">
                    {["Structured syllabus", "Progress analytics", "Chief pilot oversight"].map(
                      (item) => (
                        <li key={item} className="flex gap-2">
                          <IconCheck className="mt-0.5 size-4 shrink-0 text-teal-brand stroke-[2.5]" />
                          {item}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
                <div
                  className={`flex min-h-[220px] items-center justify-center rounded-2xl bg-gradient-to-br from-navy/8 via-teal-brand/12 to-sky-brand/15 ${reverse ? "lg:order-1" : ""}`}
                >
                  <block.icon className="size-24 text-teal-brand/45" />
                </div>
              </div>
            );
            })}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-royal-deep via-royal to-royal-light py-20 text-white sm:py-24" id="admissions">
        <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready for your next <span className="text-logo-sky">briefing</span>?
            </h2>
            <p className="mt-4 text-white/85">
              Share your goals and timeline. Our admissions team will map a realistic
              training plan—including financing options where available.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-navy shadow-lg transition hover:bg-slate-50"
          >
            Book a campus visit
          </a>
        </div>
      </section>

      <section className="py-20 sm:py-24" id="contact">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-navy">Contact</h2>
              <p className="mt-4 text-muted">
                Replace the placeholders below with your institute phone, email, and
                address. The form is styled for you to wire to your backend or form
                provider.
              </p>
              <dl className="mt-8 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-navy">Phone</dt>
                  <dd className="text-muted">+91 — — — — —</dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy">Email</dt>
                  <dd className="text-muted">hello@alphasevenaviationskyprep.example</dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy">Campus</dt>
                  <dd className="text-muted">Training campus address line</dd>
                </div>
              </dl>
            </div>
            <form className="grid gap-4 rounded-3xl border border-slate-100 bg-slate-50/80 p-8 shadow-inner">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-navy">
                  Full name
                  <input
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none ring-teal-brand/25 focus:ring-2"
                    name="name"
                    autoComplete="name"
                    placeholder="As on government ID"
                  />
                </label>
                <label className="text-sm font-medium text-navy">
                  Phone
                  <input
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none ring-teal-brand/25 focus:ring-2"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="WhatsApp preferred"
                  />
                </label>
              </div>
              <label className="text-sm font-medium text-navy">
                Email
                <input
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none ring-teal-brand/25 focus:ring-2"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </label>
              <label className="text-sm font-medium text-navy">
                Message
                <textarea
                  className="mt-1.5 min-h-[120px] w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none ring-teal-brand/25 focus:ring-2"
                  name="message"
                  placeholder="Tell us about your training goals"
                />
              </label>
              <button
                type="submit"
                className="mt-2 inline-flex justify-center rounded-xl bg-teal-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-dark"
              >
                Send enquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
