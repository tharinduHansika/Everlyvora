"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { contactContent } from "@/data/page-content";
import { contactFormSchema, inquiryOptions, type ContactFormValues } from "@/lib/validation/contact";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

type ContactFormProps = {
  /** Pre-selected inquiry (from ?inquiry= in the URL). */
  defaultInquiry?: string;
  /** Pre-filled message (e.g. when coming from an activity card). */
  defaultMessage?: string;
};

type Status = { state: "idle" } | { state: "success" } | { state: "error"; message: string };

const inputClass =
  "w-full rounded-input border border-transparent bg-surface px-5 text-small text-heading placeholder:text-subtle transition-[border-color,box-shadow] duration-200 outline-none focus:border-primary focus:shadow-[var(--ev-shadow-focus)] aria-[invalid=true]:border-primary";

export function ContactForm({ defaultInquiry = "", defaultMessage = "" }: ContactFormProps) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  // Timestamp used by the server to detect instant (bot) submissions.
  const [startedAt] = useState(() => Date.now());

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      inquiry: inquiryOptions.some((option) => option.value === defaultInquiry) ? defaultInquiry : "",
      message: defaultMessage,
    },
  });

  const onSubmit = handleSubmit(async (values, event) => {
    setStatus({ state: "idle" });
    const form = event?.target as HTMLFormElement | undefined;
    const honeypot = (form?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot, startedAt }),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok: boolean; message?: string; fieldErrors?: Record<string, string[]> }
        | null;

      if (response.ok && result?.ok) {
        reset();
        setStatus({ state: "success" });
        return;
      }

      // Show server-side field errors next to the matching inputs.
      Object.entries(result?.fieldErrors ?? {}).forEach(([field, messages]) => {
        if (messages?.[0]) setError(field as keyof ContactFormValues, { message: messages[0] });
      });
      setStatus({ state: "error", message: result?.message ?? "Something went wrong. Please try again." });
    } catch {
      setStatus({ state: "error", message: "We couldn't reach the server. Please check your connection and try again." });
    }
  });

  if (status.state === "success") {
    return (
      <div role="status" className="flex min-h-[28rem] flex-col items-center justify-center rounded-panel bg-surface-muted p-8 text-center">
        <CircleCheck aria-hidden className="size-12 text-primary" strokeWidth={1.5} />
        <h3 className="mt-5 text-h3">Thank you — your message is on its way</h3>
        <p className="mt-3 max-w-[26rem] text-small text-body">
          We&apos;ve received your inquiry and a member of our team will be in touch soon.
        </p>
        <Button variant="secondary" className="mt-6" onClick={() => setStatus({ state: "idle" })}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-describedby={status.state === "error" ? "form-error" : undefined}
      className="relative rounded-panel bg-surface-muted p-5 sm:p-[1.875rem]"
    >
      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <Field label="First name" id="firstName" error={errors.firstName?.message}>
          <input
            id="firstName"
            autoComplete="given-name"
            placeholder="Your first name"
            className={cn(inputClass, "h-12")}
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? "firstName-error" : undefined}
            {...register("firstName")}
          />
        </Field>
        <Field label="Last name" id="lastName" error={errors.lastName?.message}>
          <input
            id="lastName"
            autoComplete="family-name"
            placeholder="Your last name"
            className={cn(inputClass, "h-12")}
            aria-invalid={!!errors.lastName}
            aria-describedby={errors.lastName ? "lastName-error" : undefined}
            {...register("lastName")}
          />
        </Field>
        <Field label="Email" id="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Your email address"
            className={cn(inputClass, "h-12")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
        </Field>
        <Field label="Phone" id="phone" optional error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Your phone number"
            className={cn(inputClass, "h-12")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
        </Field>

        <Field label="Select service" id="inquiry" error={errors.inquiry?.message} className="sm:col-span-2">
          <div className="relative">
            <select
              id="inquiry"
              className={cn(inputClass, "h-12 cursor-pointer appearance-none pr-12 invalid:text-subtle")}
              aria-invalid={!!errors.inquiry}
              aria-describedby={errors.inquiry ? "inquiry-error" : undefined}
              required
              {...register("inquiry")}
            >
              <option value="" disabled>
                Select your service…
              </option>
              {inquiryOptions.map((option) => (
                <option key={option.value} value={option.value} className="text-heading">
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-5 size-4 -translate-y-1/2 text-body" />
          </div>
        </Field>

        <Field label="Message" id="message" error={errors.message?.message} className="sm:col-span-2">
          <textarea
            id="message"
            rows={4}
            placeholder="Leave us your message"
            className={cn(inputClass, "min-h-[6.25rem] resize-y py-3.5")}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
        </Field>

        {/* Honeypot: hidden from people, irresistible to bots. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>
      </div>

      {status.state === "error" && (
        <p id="form-error" role="alert" className="mt-6 flex items-start gap-2.5 rounded-input bg-primary/10 px-4 py-3 text-small text-heading">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
          {status.message}
        </p>
      )}

      <Button type="submit" disabled={isSubmitting} className="mt-8 w-full">
        {isSubmitting && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
        {isSubmitting ? "Sending…" : contactContent.form.submitLabel}
      </Button>

      <p className="mt-4 text-center text-xs text-body">
        By sending this form you agree to our{" "}
        <Link href="/privacy-policy" className="text-heading underline underline-offset-2 hover:text-primary">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}

type FieldProps = {
  label: string;
  id: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
};

function Field({ label, id, error, optional, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-xs font-ui text-heading">
        {label}
        {optional && <span className="ml-1 font-body text-subtle">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-primary">
          {error}
        </p>
      )}
    </div>
  );
}
