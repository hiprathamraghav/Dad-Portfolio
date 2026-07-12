import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-[#111110] text-[#e8e5df]">
      <div className="section-shell grid gap-14 py-20 lg:grid-cols-[1fr_0.58fr]">
        <div>
          <p className="section-kicker">
            <span>07</span>
            <span>Contact</span>
          </p>
          <h2 className="mt-16 max-w-2xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
            Need a sales conversation or a personal reading?
          </h2>
          <p className="mt-8 max-w-2xl text-xl leading-9 text-[#96928b]">
            Reach out for professional context, career credibility, or an
            appointment request for palm reading and astrology guidance.
          </p>
          <a
            href="mailto:01.raghav@gmail.com"
            className="mt-9 inline-flex items-center gap-3 text-xl font-semibold text-[#e8e5df] transition hover:text-[#42d990]"
          >
            01.raghav@gmail.com <ArrowUpRight size={22} />
          </a>
        </div>
        <div className="flex flex-col justify-center border-t border-white/10 pt-8 lg:border-t-0 lg:pt-28">
          {[
            ["Booking form", "/booking#booking-form"],
            ["Professional profile", "/#experience"],
            ["Company experience", "/#work"],
            ["Back to top", "/#top"],
          ].map(([label, href]) => (
            <Link
              href={href}
              key={label}
              className="flex items-center justify-between border-t border-white/10 py-5 text-lg text-[#96928b] transition hover:text-[#e8e5df]"
            >
              {label}
              <ArrowUpRight size={17} />
            </Link>
          ))}
          <Link
            href="/booking"
            className="mt-8 inline-flex w-fit items-center gap-2 border border-[#42d990] px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#42d990] transition hover:bg-[#42d990] hover:text-[#10110f]"
          >
            Book consultation <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
