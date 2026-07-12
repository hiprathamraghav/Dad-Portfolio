import { CalendarCheck, Mail, Sparkles } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { BookingForm } from "./booking-form";

const notes = [
  {
    icon: Sparkles,
    title: "Free consultation",
    body: "Request a thoughtful session for palm reading, astrology, or personal guidance.",
  },
  {
    icon: CalendarCheck,
    title: "Weekend preferred",
    body: "Saturday and Sunday slots are highlighted, while weekdays remain available.",
  },
  {
    icon: Mail,
    title: "Direct email request",
    body: "Each booking request is sent directly to 01.raghav@gmail.com.",
  },
];

export default function BookingPage() {
  return (
    <div>
      <section className="section-shell grid gap-12 py-20 lg:grid-cols-[0.42fr_0.58fr] lg:py-28">
        <Reveal>
          <p className="section-kicker">
            <span>06</span>
            <span>Booking</span>
          </p>
          <h1 className="mt-16 text-5xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-7xl">
            Request a personal consultation.
          </h1>
          <p className="mt-8 text-xl leading-9 text-[#96928b]">
            Share your preferred slot and a little context. Weekend appointments
            are encouraged for a calmer session, but weekday requests are still
            accepted.
          </p>

          <div className="mt-10 grid gap-4">
            {notes.map((note) => (
              <div key={note.title} className="border border-white/10 bg-[#141311] p-5">
                <note.icon className="text-[#42d990]" size={22} />
                <h2 className="mt-4 text-lg font-semibold text-[#e8e5df]">
                  {note.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#96928b]">
                  {note.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <BookingForm />
        </Reveal>
      </section>
    </div>
  );
}
