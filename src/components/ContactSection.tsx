"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { BentoCard } from "@/components/ui/BentoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo } from "@/data/personal";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations";

interface SubmitStatus {
  type: "idle" | "success" | "error";
  message: string;
}

async function postContactForm(values: ContactFormValues) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...values,
      formLoadedAt: values.formLoadedAt || Date.now(),
    }),
  });

  const data = (await response.json()) as {
    success?: boolean;
    message?: string;
    error?: string;
  };

  return { ok: response.ok, data, submittedAt: Date.now() };
}

export function ContactSection() {
  const [status, setStatus] = useState<SubmitStatus>({
    type: "idle",
    message: "",
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
      formLoadedAt: 0,
    },
  });

  useEffect(() => {
    setValue("formLoadedAt", Date.now());
  }, [setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setStatus({ type: "idle", message: "" });

    try {
      const { ok, data, submittedAt } = await postContactForm(values);

      if (!ok || !data.success) {
        setStatus({
          type: "error",
          message:
            data.error ?? "Unable to send your message right now. Please try again.",
        });
        return;
      }

      setStatus({
        type: "success",
        message:
          data.message ??
          "Thank you! Your message has been received and will be answered soon.",
      });
      reset();
      setValue("formLoadedAt", submittedAt);
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending message. You can also reach out directly via email.",
      });
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Get In Touch"
          title="Let's Connect on Data Roles & Projects"
          subtitle="Open to entry-level Data Analyst, Data Engineering, and SQL/BI opportunities. Send a message directly using the form below."
          accent="purple"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact Details Cards */}
          <div className="space-y-4 lg:col-span-5">
            <BentoCard accent="emerald" className="p-5 sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="mt-1 block truncate text-sm font-semibold text-zinc-900 hover:text-emerald-500 dark:text-zinc-100"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
            </BentoCard>

            <BentoCard accent="purple" className="p-5 sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Phone
                  </p>
                  <a
                    href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                    className="mt-1 block text-sm font-semibold text-zinc-900 hover:text-purple-400 dark:text-zinc-100"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
            </BentoCard>

            <BentoCard accent="emerald" className="p-5 sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </BentoCard>
          </div>

          {/* Contact Form */}
          <BentoCard
            accent="purple"
            hoverLift={false}
            className="p-6 sm:p-8 lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-5"
            >
              {/* Honeypot field hidden from screen readers and visual users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("website")}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Recruiter or Client Name"
                    {...register("name")}
                    aria-invalid={Boolean(errors.name)}
                    className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-100 dark:placeholder:text-zinc-500"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-rose-500">
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    {...register("email")}
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-100 dark:placeholder:text-zinc-500"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-rose-500">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Data Analyst Opportunity / Project Collaboration"
                  {...register("subject")}
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-100 dark:placeholder:text-zinc-500"
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-rose-500">
                    {errors.subject.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Share details about the role, team, or project..."
                  {...register("message")}
                  aria-invalid={Boolean(errors.message)}
                  className="mt-2 w-full resize-y rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-100 dark:placeholder:text-zinc-500"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-rose-500">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              {status.type === "success" ? (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-sm text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{status.message}</span>
                </div>
              ) : null}

              {status.type === "error" ? (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-sm text-rose-700 dark:text-rose-300"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{status.message}</span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
