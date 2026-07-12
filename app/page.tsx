import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/reveal";

const brands = [
  { name: "Cargill", image: "/brands/cargill.png", meta: "Current role" },
  { name: "Red Bull", image: "/brands/red-bull.png", meta: "FMCG execution" },
  { name: "L'Oreal", image: "/brands/loreal.png", meta: "Beauty retail" },
  { name: "Garnier", image: "/brands/garnier.png", meta: "Consumer growth" },
  { name: "Ferrero Rocher", image: "/brands/ferrero-rocher.png", meta: "Premium trade" },
  { name: "Cadbury", image: "/brands/cadbury.png", meta: "Legacy distribution" },
];

const work = [
  {
    company: "Cargill",
    year: "Present",
    subtitle: "Sales Manager",
    metric: "Current MNC leadership role",
    problem:
      "Modern food and FMCG markets need disciplined territory management, reliable channel partners, and field teams that can execute consistently across shifting demand.",
    built:
      "Rakesh leads sales execution with a practical mix of distributor relationships, team accountability, field planning, and commercial judgment shaped by decades in multinational sales environments.",
    bullets: [
      "Channel and distribution discipline across active markets",
      "Field execution, territory ownership, and sales review rhythm",
      "Relationship-led growth with structured MNC operating standards",
    ],
    tags: ["Cargill", "Sales", "Distribution", "Territory"],
  },
  {
    company: "Red Bull",
    year: "FMCG",
    subtitle: "Brand and market execution",
    metric: "High-energy retail activation",
    problem:
      "Fast-moving categories need visibility, conversion, and retailer confidence, not only stock movement.",
    built:
      "Worked in environments where brand presence, route discipline, and ground-level follow-through decide the quality of market expansion.",
    bullets: [
      "Retail visibility and execution-led selling",
      "Outlet relationships across competitive consumer channels",
    ],
    tags: ["FMCG", "Retail", "Activation"],
  },
  {
    company: "L'Oreal / Garnier",
    year: "Beauty",
    subtitle: "Consumer category growth",
    metric: "Beauty and personal-care depth",
    problem:
      "Beauty sales demand category education, consistent availability, and trust with trade partners handling fast-changing consumer preferences.",
    built:
      "Built experience across premium and mass consumer lines, translating brand expectation into trade execution and market confidence.",
    bullets: [
      "Consumer category planning and partner engagement",
      "Trade execution across personal-care and beauty environments",
    ],
    tags: ["L'Oreal", "Garnier", "Beauty", "Retail"],
  },
  {
    company: "Ferrero Rocher / Cadbury",
    year: "Confectionery",
    subtitle: "Premium and mass-market sales",
    metric: "Trusted household brands",
    problem:
      "Confectionery growth depends on seasonal demand planning, shelf presence, retailer trust, and rapid execution during high-pressure sales windows.",
    built:
      "Developed practical experience with premium and mass-market confectionery brands where timing, channel relationships, and display quality are critical.",
    bullets: [
      "Premium trade and mass consumer distribution experience",
      "Seasonal sales cycles, merchandising, and channel relationships",
    ],
    tags: ["Ferrero", "Cadbury", "Trade", "Merchandising"],
  },
];

const capabilities = [
  {
    title: "MNC sales leadership",
    body: "A career built inside structured multinational environments with high accountability, reporting discipline, and field execution pressure.",
    tags: "Cargill / Red Bull / L'Oreal",
  },
  {
    title: "Channel and distribution growth",
    body: "Experience strengthening distributor relationships, outlet coverage, market rhythm, and practical secondary-sales discipline.",
    tags: "Routes / Retail / Availability",
  },
  {
    title: "Team and territory management",
    body: "Comfortable with targets, beat planning, coaching, review cadence, and giving teams the clarity needed to perform.",
    tags: "Teams / Targets / Reviews",
  },
  {
    title: "Consumer category execution",
    body: "Worked across food, beauty, confectionery, and FMCG categories with different buying behaviors and trade expectations.",
    tags: "FMCG / Beauty / Food",
  },
];

const achievements = [
  ["25+ years", "Sales leadership across multinational consumer and food-sector brands."],
  ["6 brands", "Experience with Cargill, Red Bull, L'Oreal, Garnier, Ferrero Rocher, and Cadbury."],
  ["Current", "Sales Manager at Cargill, bringing decades of field and channel judgment."],
  ["Certificates", "Space reserved for awards, recognitions, and certificates in the next content pass."],
];

const experience = [
  {
    date: "Current",
    role: "Sales Manager",
    company: "Cargill",
    text: "Leads sales execution with focus on channel performance, team discipline, distribution strength, and market relationships.",
    tags: ["Cargill", "Food sector", "Sales leadership"],
  },
  {
    date: "Earlier",
    role: "Sales leadership roles",
    company: "Red Bull",
    text: "Built FMCG experience around outlet execution, retailer engagement, visibility, and fast consumer-market movement.",
    tags: ["FMCG", "Retail", "Activation"],
  },
  {
    date: "Earlier",
    role: "Consumer sales roles",
    company: "L'Oreal / Garnier",
    text: "Worked across beauty and personal-care categories where brand trust, trade education, and market availability matter.",
    tags: ["Beauty", "Personal care", "Trade"],
  },
  {
    date: "Earlier",
    role: "Sales roles",
    company: "Ferrero Rocher / Cadbury",
    text: "Gained experience in premium and mass confectionery channels, including seasonal demand and merchandising pressure.",
    tags: ["Confectionery", "Premium", "Distribution"],
  },
];

const palmSteps = [
  {
    label: "Share context",
    body: "The request form captures your preferred date, time, consultation type, and the life area you want guidance on.",
  },
  {
    label: "Choose a calm slot",
    body: "Saturday and Sunday are encouraged because readings benefit from slower, more focused conversations, but weekdays remain selectable.",
  },
  {
    label: "Reading and interpretation",
    body: "Palm reading looks at the shape of the hand, major lines, mounts, texture, and recurring patterns. Astrology context can be added when relevant.",
  },
  {
    label: "Practical guidance",
    body: "The session is framed as reflective guidance, helping you think through career, family, timing, relationships, or personal questions with clarity.",
  },
];

function SectionTitle({ number, title }: { number: string; title: string }) {
  return (
    <div className="section-kicker">
      <span>{number}</span>
      <span>{title}</span>
    </div>
  );
}

function LogoMarquee({ reverse = false }: { reverse?: boolean }) {
  const repeated = [...brands, ...brands];

  return (
    <div className="logo-marquee bg-[#151513]">
      <div className={`logo-marquee-track ${reverse ? "reverse" : ""}`}>
        {repeated.map((brand, index) => (
          <div
            key={`${brand.name}-${index}`}
            className="flex h-24 w-64 shrink-0 items-center justify-center border-r border-white/10 px-8"
          >
            <Image
              src={brand.image}
              alt=""
              width={190}
              height={90}
              className="max-h-14 w-auto object-contain opacity-85 brightness-90 contrast-110"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div id="top">
      <section className="section-shell min-h-[calc(100vh-4rem)] pt-20">
        <Reveal className="max-w-5xl pt-10 sm:pt-20">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#96928b]">
            <span className="text-[#42d990]">•</span> Sales Manager at Cargill - 25+ years in MNC sales
          </p>
          <h1 className="mt-12 text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-[#e8e5df] sm:text-7xl lg:text-8xl">
            I build trusted markets.
            <span className="block text-[#8f8b84]">
              Sales teams, distribution channels, and brand growth that lasts.
            </span>
          </h1>
          <p className="mt-12 max-w-3xl text-xl leading-9 text-[#96928b]">
            I&apos;m Rakesh Kumar Raghav, a senior sales professional with
            25+ years across Cargill, Red Bull, L&apos;Oreal, Garnier, Ferrero
            Rocher, and Cadbury.
          </p>
          <div className="mt-11 flex flex-wrap items-center gap-5">
            <Link href="#work" className="inline-flex h-12 items-center gap-3 bg-[#d8d5cf] px-6 font-semibold text-[#10110f] transition hover:bg-[#42d990]">
              See company work <ArrowUpRight size={17} />
            </Link>
            <Link href="/booking" className="mono-link">
              Book palm reading <ArrowUpRight className="inline" size={15} />
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="section-shell border-t border-white/10 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {[
            ["25+", "years of sales leadership"],
            ["6", "leading MNC brands"],
            ["Cargill", "current sales manager role"],
          ].map(([value, label]) => (
            <Reveal key={value}>
              <p className="font-mono text-3xl font-bold tracking-[-0.05em] text-[#42d990]">
                {value}
              </p>
              <p className="mt-3 font-mono text-sm lowercase tracking-[0.04em] text-[#96928b]">
                {label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="work" className="section-shell py-28">
        <SectionTitle number="01" title="Selected work" />
        <div className="mt-20">
          {work.map((item) => (
            <Reveal
              key={item.company}
              className="grid gap-10 border-b border-white/10 py-16 lg:grid-cols-[0.26fr_0.08fr_0.66fr]"
            >
              <div>
                <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[#e8e5df]">
                  {item.company}
                </h2>
                <p className="mt-2 text-lg text-[#8f8b84]">{item.subtitle}</p>
                <p className="mt-8 font-mono text-base text-[#42d990]">
                  → {item.metric}
                </p>
              </div>
              <p className="font-mono text-sm text-[#96928b]">{item.year}</p>
              <div className="max-w-3xl">
                <p className="text-xl leading-8 text-[#96928b]">
                  <strong className="font-semibold text-[#e8e5df]">The challenge.</strong>{" "}
                  {item.problem}
                </p>
                <p className="mt-7 text-xl leading-8 text-[#96928b]">
                  <strong className="font-semibold text-[#e8e5df]">What he built.</strong>{" "}
                  {item.built}
                </p>
                <ul className="mt-8 space-y-4 text-lg text-[#85817a]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-4">
                      <span className="font-mono text-[#42d990]">-</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-4 py-1.5 font-mono text-xs text-[#8f8b84]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-3">
        <LogoMarquee />
        <div className="mt-4">
          <LogoMarquee reverse />
        </div>
      </section>

      <section id="about" className="section-shell py-28">
        <SectionTitle number="02" title="About" />
        <div className="mt-16 grid gap-12 lg:grid-cols-[0.42fr_0.58fr]">
          <Reveal>
            <p className="text-2xl leading-10 text-[#aaa59d]">
              What defines Rakesh&apos;s career is not only the brands on the
              resume, but the operating discipline behind them: distribution,
              field execution, team rhythm, retailer trust, and practical
              leadership in real markets.
            </p>
            <p className="mt-9 text-2xl leading-10 text-[#aaa59d]">
              Outside the executive profile, he also offers free palm reading
              and astrology consultations by appointment, approached with calm,
              respect, and grounded personal guidance.
            </p>
            <div className="relative mt-12 aspect-[4/5] max-w-sm overflow-hidden border border-white/10 bg-[#1a1917]">
              <Image
                src="/rakesh-kumar-raghav.png"
                alt="Rakesh Kumar Raghav"
                fill
                sizes="(min-width: 1024px) 380px, 80vw"
                className="object-cover object-[58%_center] opacity-90 grayscale"
              />
            </div>
          </Reveal>
          <Reveal className="grid border border-white/10 sm:grid-cols-2">
            {capabilities.map((item) => (
              <div key={item.title} className="border-b border-r border-white/10 p-8 last:border-b-0 even:border-r-0">
                <h3 className="text-xl font-semibold text-[#e8e5df]">
                  {item.title}
                </h3>
                <p className="mt-5 text-lg leading-8 text-[#96928b]">
                  {item.body}
                </p>
                <p className="mt-7 font-mono text-sm leading-6 text-[#6f6b64]">
                  {item.tags}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-shell py-16">
        <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {achievements.map(([label, body]) => (
            <Reveal key={label} className="border-t border-white/10 py-7">
              <p className="font-mono text-sm font-bold uppercase tracking-[0.22em] text-[#42d990]">
                {label}
              </p>
              <p className="mt-4 text-lg leading-7 text-[#aaa59d]">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="experience" className="section-shell py-28">
        <SectionTitle number="03" title="Experience" />
        <div className="mt-20">
          {experience.map((item) => (
            <Reveal
              key={`${item.role}-${item.company}`}
              className="grid gap-8 border-b border-white/10 py-12 lg:grid-cols-[0.25fr_0.75fr]"
            >
              <p className="font-mono text-sm text-[#8f8b84]">{item.date}</p>
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.03em]">
                  {item.role} <span className="text-[#6f6b64]">· {item.company}</span>
                </h3>
                <p className="mt-5 max-w-3xl text-xl leading-9 text-[#96928b]">
                  {item.text}
                </p>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm text-[#6f6b64]">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="palm-reading" className="section-shell py-28">
        <SectionTitle number="04" title="Palm reading" />
        <div className="mt-16 grid gap-12 lg:grid-cols-[0.42fr_0.58fr]">
          <Reveal>
            <h2 className="text-5xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-6xl">
              A calm reading, built around context and clarity.
            </h2>
            <p className="mt-8 text-xl leading-9 text-[#96928b]">
              Palm reading is treated as a guided conversation. The aim is not
              to overwhelm you with vague predictions, but to observe patterns,
              listen to your context, and help you reflect on direction, timing,
              temperament, relationships, career, or family concerns.
            </p>
            <Link
              href="/booking#booking-form"
              className="mt-10 inline-flex h-12 items-center gap-3 bg-[#d8d5cf] px-6 font-semibold text-[#10110f] transition hover:bg-[#42d990]"
            >
              Book the free reading <ArrowUpRight size={17} />
            </Link>
          </Reveal>
          <Reveal className="grid border border-white/10">
            {palmSteps.map((step, index) => (
              <div
                key={step.label}
                className="grid gap-5 border-b border-white/10 p-7 last:border-b-0 sm:grid-cols-[0.16fr_0.84fr]"
              >
                <span className="font-mono text-sm text-[#42d990]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{step.label}</h3>
                  <p className="mt-3 text-lg leading-8 text-[#96928b]">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="booking-preview" className="section-shell py-24">
        <SectionTitle number="05" title="Booking" />
        <Reveal className="mt-16 grid gap-10 border border-white/10 p-8 md:grid-cols-[1fr_0.45fr] md:p-12">
          <div>
            <h2 className="max-w-3xl text-5xl font-semibold leading-[1.03] tracking-[-0.05em]">
              Request a Saturday or Sunday slot, or choose a weekday if that works better.
            </h2>
            <p className="mt-7 max-w-2xl text-xl leading-9 text-[#96928b]">
              The booking form sends the appointment request directly to
              01.raghav@gmail.com through Resend once email credentials are
              configured.
            </p>
          </div>
          <div className="flex items-end">
            <Link
              href="/booking#booking-form"
              className="mono-link inline-flex items-center gap-2 text-[#42d990]"
            >
              Open booking form <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
