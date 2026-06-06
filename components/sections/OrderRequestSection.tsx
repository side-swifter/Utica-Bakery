"use client";

import * as React from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

type FormState = {
  name: string;
  phone: string;
  email: string;
  pickupDate: string;
  request: string;
  occasion: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  pickupDate: "",
  request: "",
  occasion: "",
};

export function OrderRequestSection() {
  const [form, setForm] = React.useState<FormState>(initialState);
  const [errors, setErrors] = React.useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = React.useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setSubmitted(false);
  }

  function validate() {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!form.phone.trim()) next.phone = "Enter a phone number.";
    if (!form.email.trim()) {
      next.email = "Enter an email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address.";
    }
    if (!form.pickupDate) next.pickupDate = "Choose a pickup date.";
    if (!form.request.trim()) next.request = "Tell us what you would like.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    // TODO: Connect this form to an email/backend endpoint before production.
    console.log("Utica Bakery order request", form);
    setSubmitted(true);
    setForm(initialState);
  }

  return (
    <section
      id="order"
      aria-labelledby="order-heading"
      className="relative overflow-hidden bg-cream py-24 md:py-32"
    >
      <div aria-hidden className="absolute inset-y-0 right-0 w-1/2 bg-pistachio/8" />
      <div className="container-narrow relative">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionLabel>Order ahead</SectionLabel>
            <h2 id="order-heading" className="mt-5 font-display text-display-md text-espresso">
              Planning a weekend box or special order?
            </h2>
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-espresso/68">
              Tell us what you&apos;re looking for and we&apos;ll help you plan the perfect box, dessert tray, or celebration order.
            </p>
            {submitted && (
              <div className="mt-8 rounded-[18px] border border-pistachio/30 bg-pistachio/10 p-5 text-[14px] leading-relaxed text-espresso">
                Request noted. The production form still needs backend email wiring, but this flow is ready for integration.
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[26px] border border-espresso/10 bg-sugar p-5 shadow-warm md:p-8"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Name" error={errors.name}>
                <input
                  id="order-name"
                  value={form.name}
                  onChange={(event) => update("name", event.target.value)}
                  className="field-input"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "order-name-error" : undefined}
                />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <input
                  id="order-phone"
                  value={form.phone}
                  onChange={(event) => update("phone", event.target.value)}
                  className="field-input"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "order-phone-error" : undefined}
                />
              </Field>
              <Field label="Email" error={errors.email}>
                <input
                  id="order-email"
                  value={form.email}
                  onChange={(event) => update("email", event.target.value)}
                  className="field-input"
                  autoComplete="email"
                  type="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "order-email-error" : undefined}
                />
              </Field>
              <Field label="Pickup date" error={errors.pickupDate}>
                <input
                  id="order-pickupDate"
                  value={form.pickupDate}
                  onChange={(event) => update("pickupDate", event.target.value)}
                  className="field-input"
                  type="date"
                  aria-invalid={Boolean(errors.pickupDate)}
                  aria-describedby={errors.pickupDate ? "order-pickupDate-error" : undefined}
                />
              </Field>
              <Field label="What would you like?" error={errors.request} className="md:col-span-2">
                <textarea
                  id="order-request"
                  value={form.request}
                  onChange={(event) => update("request", event.target.value)}
                  className="field-input min-h-[140px] resize-y py-4"
                  aria-invalid={Boolean(errors.request)}
                  aria-describedby={errors.request ? "order-request-error" : undefined}
                />
              </Field>
              <Field label="Special occasion? Optional" className="md:col-span-2">
                <input
                  id="order-occasion"
                  value={form.occasion}
                  onChange={(event) => update("occasion", event.target.value)}
                  className="field-input"
                />
              </Field>
            </div>

            <div className="mt-7 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <p className="max-w-md text-[12px] leading-relaxed text-espresso/48">
                This concept logs submissions in the browser console until email delivery is connected.
              </p>
              <Button type="submit" trailing={<Send size={15} />}>
                Send Request
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactElement<{ id?: string }>;
}) {
  const id = children.props.id;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[12px] font-medium uppercase tracking-label text-espresso/52">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[13px] text-cherry">
          {error}
        </p>
      )}
    </div>
  );
}
