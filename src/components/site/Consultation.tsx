import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  emptyConsultation,
  validateConsultation,
  type ConsultationErrors,
  type ConsultationValues,
  type Intent,
} from "@/lib/consultation";
import { contact } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export type ConsultationPrefill = { intent?: Intent; message?: string; key: number };

const intents: { value: Intent; label: string }[] = [
  { value: "buy", label: "Buy" },
  { value: "sell", label: "Sell" },
  { value: "both", label: "Both" },
];

const order: (keyof ConsultationValues)[] = ["name", "email", "phone", "intent", "message"];

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  return (
    <p
      id={id}
      role={message ? "alert" : undefined}
      className="mt-2 min-h-[22px] text-[14px] font-medium leading-[1.5] text-ink"
    >
      {message}
    </p>
  );
}

export function Consultation({ prefill }: { prefill: ConsultationPrefill | null }) {
  const uid = useId();
  const [values, setValues] = useState<ConsultationValues>(emptyConsultation);
  const [errors, setErrors] = useState<ConsultationErrors>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!prefill) return;
    setSent(false);
    setValues((v) => ({
      ...v,
      ...(prefill.intent ? { intent: prefill.intent } : {}),
      ...(prefill.message ? { message: prefill.message } : {}),
    }));
  }, [prefill]);

  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  const set = <K extends keyof ConsultationValues>(key: K, value: ConsultationValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors(({ [key]: _removed, ...rest }) => rest);
  };

  // Design preview: the form is validated, then discarded. Nothing is sent or stored.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateConsultation(values);
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setValues(emptyConsultation);
    setSent(true);
  };

  const id = (name: string) => `${uid}-${name}`;
  const describe = (name: keyof ConsultationValues) => ({
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": id(`${name}-error`),
  });
  const labelClass = "eyebrow block text-[11px] text-taupe";

  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="shell section-y grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 id="contact-title" className="display-section max-w-[11ch]">
              Let&rsquo;s talk about your next move.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-10 border-t border-stone text-[17px] lg:mt-16 lg:max-w-[420px] lg:text-[18px]">
              <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 border-b border-line py-4">
                <dt className={cn(labelClass, "pt-2")}>Direct</dt>
                <dd>
                  <a href={contact.direct.href} className="nav-line">
                    {contact.direct.label}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 border-b border-line py-4">
                <dt className={cn(labelClass, "pt-2")}>Office</dt>
                <dd>
                  <a href={contact.office.href} className="nav-line">
                    {contact.office.label}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 border-b border-line py-4">
                <dt className={cn(labelClass, "pt-2")}>Email</dt>
                <dd className="min-w-0">
                  <a href={contact.email.href} className="nav-line break-all">
                    {contact.email.label}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 border-b border-line py-4">
                <dt className={cn(labelClass, "pt-2")}>Address</dt>
                <dd>
                  <address className="not-italic">
                    {contact.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          {sent ? (
            <div
              ref={successRef}
              tabIndex={-1}
              role="status"
              className="border-y border-stone py-14 outline-hidden lg:py-20"
            >
              <p className="font-serif text-[clamp(44px,5vw,72px)] font-light leading-none">
                Thank you.
              </p>
              <p className="mt-6 max-w-[34ch] text-taupe">
                This is a design preview, so your message was not sent.
              </p>
              <button type="button" onClick={() => setSent(false)} className="link-line mt-10">
                Write another message
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="contact-title">
              <div>
                <label htmlFor={id("name")} className={labelClass}>
                  Name
                </label>
                <input
                  id={id("name")}
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  required
                  value={values.name}
                  onChange={(e) => set("name", e.target.value)}
                  className="field"
                  {...describe("name")}
                />
                <FieldError id={id("name-error")} message={errors.name} />
              </div>

              <div className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={id("email")} className={labelClass}>
                    Email
                  </label>
                  <input
                    id={id("email")}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    maxLength={255}
                    required
                    value={values.email}
                    onChange={(e) => set("email", e.target.value)}
                    className="field"
                    {...describe("email")}
                  />
                  <FieldError id={id("email-error")} message={errors.email} />
                </div>
                <div>
                  <label htmlFor={id("phone")} className={labelClass}>
                    Phone <span className="normal-case tracking-normal">(optional)</span>
                  </label>
                  <input
                    id={id("phone")}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={24}
                    value={values.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    className="field"
                    {...describe("phone")}
                  />
                  <FieldError id={id("phone-error")} message={errors.phone} />
                </div>
              </div>

              <fieldset className="mt-4" aria-describedby={id("intent-error")}>
                <legend className={labelClass}>I want to</legend>
                <div className="mt-4 grid grid-cols-3">
                  {intents.map((opt, i) => (
                    <label key={opt.value} className="relative cursor-pointer">
                      <input
                        type="radio"
                        name="intent"
                        value={opt.value}
                        checked={values.intent === opt.value}
                        onChange={() => set("intent", opt.value)}
                        className="peer sr-only"
                      />
                      <span
                        className={cn(
                          "flex h-14 items-center justify-center border border-stone text-[13px] font-medium uppercase tracking-[0.18em] transition-colors duration-500 ease-editorial peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ink hover:border-ink",
                          i > 0 && "-ml-px",
                        )}
                      >
                        {opt.label}
                      </span>
                    </label>
                  ))}
                </div>
                <FieldError id={id("intent-error")} message={errors.intent} />
              </fieldset>

              <div className="mt-4">
                <label htmlFor={id("message")} className={labelClass}>
                  Message <span className="normal-case tracking-normal">(optional)</span>
                </label>
                <textarea
                  id={id("message")}
                  name="message"
                  rows={3}
                  maxLength={1000}
                  value={values.message}
                  onChange={(e) => set("message", e.target.value)}
                  className="field resize-y"
                  {...describe("message")}
                />
                <FieldError id={id("message-error")} message={errors.message} />
              </div>

              <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
                Send message
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
