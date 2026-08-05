"use client";

import { useRef, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Mail, MapPin, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { social } from "@/content/profile";
import { cn } from "@/lib/utils";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const t = useTranslations("contact");
  const [values, setValues] = useState<Record<Field, string>>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [sent, setSent] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validate = (state: Record<Field, string>): Errors => {
    const next: Errors = {};
    if (!state.name.trim()) next.name = t("form.errorName");
    if (!EMAIL_RE.test(state.email.trim())) next.email = t("form.errorEmail");
    if (!state.message.trim()) next.message = t("form.errorMessage");
    return next;
  };

  const handleBlur = (field: Field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate(values);
    setErrors(next);
    setTouched({ name: true, email: true, message: true });

    const firstInvalid = (["name", "email", "message"] as Field[]).find(
      (field) => next[field],
    );
    if (firstInvalid) {
      // Built inside the handler, not during render: reading a ref while
      // rendering is what `react-hooks/refs` forbids.
      const byField = {
        name: nameRef,
        email: emailRef,
        message: messageRef,
      } as const;
      byField[firstInvalid].current?.focus();
      return;
    }

    // No backend, no third-party form service: compose the message and hand it
    // to the visitor's own mail client. Nothing is stored or proxied.
    const subject = encodeURIComponent(`Portfolio — ${values.name.trim()}`);
    const body = encodeURIComponent(
      `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`,
    );
    window.location.href = `mailto:${social.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const fieldClass = (field: Field) =>
    cn(
      "w-full rounded-xl border bg-surface px-4 py-3 text-[0.9375rem] text-fg placeholder:text-fg-subtle transition-colors duration-200",
      touched[field] && errors[field]
        ? "border-red-500 dark:border-red-400"
        : "border-border focus:border-accent-text",
    );

  const details = [
    {
      label: t("emailLabel"),
      value: social.email,
      href: `mailto:${social.email}`,
      Icon: Mail,
    },
    {
      label: t("linkedinLabel"),
      value: "in/jordan-nandjo",
      href: social.linkedin,
      Icon: LinkedinIcon,
    },
    {
      label: t("githubLabel"),
      value: "Mc-Jordan",
      href: social.github,
      Icon: GithubIcon,
    },
  ];

  return (
    <Section
      id="contact"
      kicker={t("kicker")}
      title={t("title")}
      subtitle={t("subtitle")}
      className="nebula"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-fg-subtle">
            {t("directTitle")}
          </h3>
          <ul className="mt-5 space-y-1">
            {details.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    href.startsWith("mailto:")
                      ? undefined
                      : "noreferrer noopener"
                  }
                  className="flex min-h-14 items-center gap-4 rounded-xl px-3 transition-colors duration-200 hover:bg-surface-2"
                >
                  <Icon
                    className="size-[1.125rem] shrink-0 text-accent-text"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <span>
                    <span className="block text-xs text-fg-subtle">{label}</span>
                    <span className="block text-sm text-fg">{value}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="flex min-h-14 items-center gap-4 px-3">
              <MapPin
                className="size-[1.125rem] shrink-0 text-accent-text"
                strokeWidth={1.75}
                aria-hidden
              />
              <span>
                <span className="block text-xs text-fg-subtle">
                  {t("locationLabel")}
                </span>
                <span className="block text-sm text-fg">
                  {t("locationValue")}
                </span>
              </span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-border bg-surface p-6 md:p-8"
          >
            <h3 className="text-base font-semibold">{t("form.title")}</h3>
            <p className="mt-2 text-xs leading-relaxed text-fg-subtle">
              {t("form.note")}
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium"
                >
                  {t("form.name")}
                </label>
                <input
                  id="contact-name"
                  ref={nameRef}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder={t("form.namePlaceholder")}
                  value={values.name}
                  onChange={(event) =>
                    setValues((prev) => ({ ...prev, name: event.target.value }))
                  }
                  onBlur={() => handleBlur("name")}
                  aria-invalid={Boolean(touched.name && errors.name)}
                  aria-describedby={
                    touched.name && errors.name ? "contact-name-error" : undefined
                  }
                  className={fieldClass("name")}
                />
                {touched.name && errors.name ? (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-2 text-xs text-red-600 dark:text-red-400"
                  >
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium"
                >
                  {t("form.email")}
                </label>
                <input
                  id="contact-email"
                  ref={emailRef}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  placeholder={t("form.emailPlaceholder")}
                  value={values.email}
                  onChange={(event) =>
                    setValues((prev) => ({ ...prev, email: event.target.value }))
                  }
                  onBlur={() => handleBlur("email")}
                  aria-invalid={Boolean(touched.email && errors.email)}
                  aria-describedby={
                    touched.email && errors.email
                      ? "contact-email-error"
                      : undefined
                  }
                  className={fieldClass("email")}
                />
                {touched.email && errors.email ? (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="mt-2 text-xs text-red-600 dark:text-red-400"
                  >
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium"
                >
                  {t("form.message")}
                </label>
                <textarea
                  id="contact-message"
                  ref={messageRef}
                  name="message"
                  rows={5}
                  required
                  placeholder={t("form.messagePlaceholder")}
                  value={values.message}
                  onChange={(event) =>
                    setValues((prev) => ({
                      ...prev,
                      message: event.target.value,
                    }))
                  }
                  onBlur={() => handleBlur("message")}
                  aria-invalid={Boolean(touched.message && errors.message)}
                  aria-describedby={
                    touched.message && errors.message
                      ? "contact-message-error"
                      : undefined
                  }
                  className={cn(fieldClass("message"), "resize-y")}
                />
                {touched.message && errors.message ? (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-2 text-xs text-red-600 dark:text-red-400"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button type="submit">
                <Send className="size-4" strokeWidth={2} aria-hidden />
                {t("form.submit")}
              </Button>
            </div>

            <p aria-live="polite" className="mt-4 text-xs text-fg-muted">
              {sent ? t("form.opened", { email: social.email }) : ""}
            </p>
          </form>
        </div>
      </div>
    </Section>
  );
}
