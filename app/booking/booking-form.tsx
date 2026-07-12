"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, CheckCircle2, Clock, Send, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import {
  bookingSchema,
  consultationTypes,
  isWeekendDate,
  type BookingFormValues,
} from "@/lib/booking";
import { cn } from "@/lib/utils";

const fieldClass =
  "mt-2 h-12 w-full border border-white/10 bg-[#171614] px-3 text-sm text-[#e8e5df] outline-none transition placeholder:text-[#68645e] focus:border-[#42d990]";

const labelClass = "font-mono text-[11px] uppercase tracking-[0.18em] text-[#96928b]";

export function BookingForm() {
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      preferredDate: "",
      preferredTime: "",
      consultationType: "Palm reading",
      message: "",
    },
  });

  const preferredDate = useWatch({ control, name: "preferredDate" });
  const weekendSelected = useMemo(
    () => isWeekendDate(preferredDate),
    [preferredDate],
  );

  async function onSubmit(values: BookingFormValues) {
    setServerMessage(null);
    setSuccessMessage(null);

    const response = await fetch("/api/booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    const payload = (await response.json()) as {
      ok?: boolean;
      message?: string;
    };

    if (!response.ok || !payload.ok) {
      setServerMessage(
        payload.message ||
          "We could not send the request right now. Please try again in a moment.",
      );
      return;
    }

    setSuccessMessage(
      "Your appointment request has been sent. You will receive a response soon.",
    );
    reset({
      name: "",
      email: "",
      phone: "",
      preferredDate: "",
      preferredTime: "",
      consultationType: "Palm reading",
      message: "",
    });
  }

  return (
    <form
      id="booking-form"
      className="border border-white/10 bg-[#141311] p-5 sm:p-8"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex items-start justify-between gap-6 border-b border-white/10 pb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#42d990]">
            Appointment request
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#e8e5df]">
            Free palm reading and astrology consultation
          </h2>
        </div>
        <Sparkles className="shrink-0 text-[#42d990]" size={28} />
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            Full name
          </label>
          <input
            className={fieldClass}
            id="name"
            placeholder="Your name"
            {...register("name")}
          />
          {errors.name ? <FieldError message={errors.name.message} /> : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="email">
            Email
          </label>
          <input
            className={fieldClass}
            id="email"
            placeholder="you@example.com"
            type="email"
            {...register("email")}
          />
          {errors.email ? <FieldError message={errors.email.message} /> : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="phone">
            Phone optional
          </label>
          <input
            className={fieldClass}
            id="phone"
            placeholder="+91..."
            type="tel"
            {...register("phone")}
          />
          {errors.phone ? <FieldError message={errors.phone.message} /> : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="consultationType">
            Consultation type
          </label>
          <select
            className={fieldClass}
            id="consultationType"
            {...register("consultationType")}
          >
            {consultationTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.consultationType ? (
            <FieldError message={errors.consultationType.message} />
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="preferredDate">
            Preferred date
          </label>
          <div className="relative">
            <input
              className={cn(fieldClass, "pr-11")}
              id="preferredDate"
              type="date"
              {...register("preferredDate")}
            />
            <CalendarDays
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-5 text-zinc-400"
              size={18}
            />
          </div>
          {errors.preferredDate ? (
            <FieldError message={errors.preferredDate.message} />
          ) : (
            <p
              className={cn(
                "mt-2 text-xs leading-5",
                preferredDate && weekendSelected
                  ? "text-[#42d990]"
                  : "text-[#8f8b84]",
              )}
            >
              {preferredDate && weekendSelected
                ? "Great choice. Saturday and Sunday are preferred for consultations."
                : "Saturday and Sunday are preferred, but weekdays are welcome."}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="preferredTime">
            Preferred time
          </label>
          <div className="relative">
            <input
              className={cn(fieldClass, "pr-11")}
              id="preferredTime"
              type="time"
              {...register("preferredTime")}
            />
            <Clock
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-5 text-zinc-400"
              size={18}
            />
          </div>
          {errors.preferredTime ? (
            <FieldError message={errors.preferredTime.message} />
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label className={labelClass} htmlFor="message">
          Message or context
        </label>
        <textarea
          className="mt-2 min-h-36 w-full resize-y border border-white/10 bg-[#171614] px-3 py-3 text-sm leading-6 text-[#e8e5df] outline-none transition placeholder:text-[#68645e] focus:border-[#42d990]"
          id="message"
          placeholder="Share what you would like guidance on."
          {...register("message")}
        />
        {errors.message ? <FieldError message={errors.message.message} /> : null}
      </div>

      {serverMessage ? (
        <div className="mt-6 border border-red-400/30 bg-red-950/20 px-4 py-3 text-sm leading-6 text-red-200">
          {serverMessage}
        </div>
      ) : null}

      {successMessage ? (
        <div className="mt-6 flex gap-3 border border-emerald-400/30 bg-emerald-950/20 px-4 py-3 text-sm leading-6 text-emerald-200">
          <CheckCircle2 className="mt-0.5 shrink-0" size={18} />
          <span>{successMessage}</span>
        </div>
      ) : null}

      <button
        className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 border border-[#42d990] bg-[#42d990] px-6 text-sm font-semibold text-[#10110f] transition hover:bg-[#d8d5cf] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Sending request..." : "Send appointment request"}
        <Send size={16} />
      </button>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="mt-2 text-xs leading-5 text-red-300">{message}</p>;
}
