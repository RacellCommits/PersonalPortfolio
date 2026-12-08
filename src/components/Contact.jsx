import { useState } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useToast } from "./Toast";
import { profile, socials } from "../data/portfolio";

const EMPTY_FORM = { name: "", email: "", message: "", honey: "" };

/* Web3Forms turns the POST into an email, so the form works on a static host
   with no backend. Its access key is a public, form-scoped key: create one free
   at web3forms.com and paste it into profile.contactFormKey. */
const FORM_ENDPOINT = "https://api.web3forms.com/submit";

/* With no key configured the form hands the message to the visitor's mail app
   instead of claiming a delivery that never happened. */
const mailtoHref = ({ name, email, message }) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio message from ${name}`)}` +
  `&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;

/** Front-end validation for the contact form. */
function validate(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = "Please tell me your name.";
  else if (values.name.trim().length < 2) errors.name = "That name looks a little short.";

  if (!values.email.trim()) errors.email = "An email address is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(values.email.trim()))
    errors.email = "That email address doesn't look right.";

  if (!values.message.trim()) errors.message = "Add a short message.";
  else if (values.message.trim().length < 12)
    errors.message = "A little more detail helps — 12 characters or more.";

  return errors;
}

export default function Contact() {
  const { toast } = useToast();
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | handoff | error
  const [errorMsg, setErrorMsg] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    // Clear an error as soon as the visitor starts fixing it.
    setErrors((current) => (current[name] ? { ...current, [name]: undefined } : current));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast("Email copied to clipboard");
    } catch {
      // Fallback for browsers without the async clipboard API
      const field = document.createElement("textarea");
      field.value = profile.email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
      toast("Email copied to clipboard");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Honeypot: bots fill every field they find, people never see this one.
    if (values.honey) {
      setStatus("sent");
      return;
    }

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors).find((key) => nextErrors[key]);
    if (firstError) {
      document.getElementById(`contact-${firstError}`)?.focus();
      return;
    }

    // No key configured? Hand off to the visitor's mail app rather than fake it.
    if (!profile.contactFormKey) {
      window.location.href = mailtoHref(values);
      setStatus("handoff");
      window.setTimeout(() => setStatus("idle"), 6000);
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: profile.contactFormKey,
          subject: `Portfolio message from ${values.name.trim()}`,
          from_name: "Portfolio contact form",
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) {
        throw new Error(result.message || "The form service rejected the message.");
      }

      setStatus("sent");
      setValues(EMPTY_FORM);
      toast("Message sent — I'll reply within 48 hours");
      window.setTimeout(() => setStatus("idle"), 3200);
    } catch {
      setStatus("error");
      setErrorMsg("That didn't send. Please email me directly and I'll pick it up from there.");
    }
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white/[0.04] px-3.5 py-3 text-[13.5px] text-ink placeholder:text-haze/70 transition-colors duration-300 focus:bg-white/[0.06] focus:outline-none ${
      errors[field]
        ? "border-rose-400/60 focus:border-rose-400"
        : "border-white/10 focus:border-glow/50"
    }`;

  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something worth using."
          description="Open to full-time roles, product collaborations and interesting data problems. I reply to everything."
        />

        <Reveal>
          <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-9 md:p-10">
            {/* ambient tint inside the card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.22),transparent_70%)] blur-2xl"
            />

            <div className="relative grid gap-10 lg:grid-cols-5 lg:gap-12">
              {/* Left: copy + email */}
              <div className="lg:col-span-2">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">
                  Say hello
                </h3>
                <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted">
                  Tell me what you're building and where it hurts. A short note is plenty — I'll
                  come back with questions and a plan.
                </p>

                <div className="mt-6">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-haze">
                    Email
                  </p>
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
                    <a
                      href={`mailto:${profile.email}`}
                      className="break-all font-mono text-[13px] text-ink transition-colors hover:text-glow"
                    >
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="btn btn-ghost btn-sm self-start sm:self-auto"
                    >
                      <Icon name="copy" className="h-3.5 w-3.5" />
                      Copy Email
                    </button>
                  </div>
                </div>

                <div className="mt-7 space-y-2.5 border-t border-white/10 pt-6 text-[12.5px] text-muted">
                  <p className="flex items-center gap-2.5">
                    <Icon name="phone" className="h-3.5 w-3.5 text-haze" />
                    <a
                      href={`tel:${profile.phone}`}
                      className="font-mono text-[12.5px] text-ink transition-colors hover:text-glow"
                    >
                      {profile.phoneDisplay}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Icon name="pin" className="h-3.5 w-3.5 text-haze" />
                    {profile.location}
                  </p>
                  <p className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    Usually replies within 48 hours
                  </p>
                </div>

                <ul className="mt-6 flex items-center gap-2" aria-label="Social profiles">
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target={social.href.startsWith("http") ? "_blank" : undefined}
                        rel={social.href.startsWith("http") ? "noreferrer noopener" : undefined}
                        aria-label={social.label}
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-glow/40 hover:text-ink"
                      >
                        <Icon name={social.icon} className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: form */}
              <form onSubmit={handleSubmit} noValidate className="lg:col-span-3">
                {/* Honeypot — off-screen and untabbable, so only bots fill it in */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-honey">Leave this field empty</label>
                  <input
                    id="contact-honey"
                    name="honey"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.honey}
                    onChange={updateField}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-haze"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Ada Lovelace"
                      value={values.name}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      className={inputClass("name")}
                    />
                    {errors.name ? (
                      <p id="contact-name-error" role="alert" className="mt-1.5 text-[11.5px] text-rose-300">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-haze"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={values.email}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      className={inputClass("email")}
                    />
                    {errors.email ? (
                      <p id="contact-email-error" role="alert" className="mt-1.5 text-[11.5px] text-rose-300">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-4">
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <label
                      htmlFor="contact-message"
                      className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-haze"
                    >
                      Message
                    </label>
                    <span className="font-mono text-[9.5px] text-haze/70">
                      {values.message.length}/1000
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    maxLength={1000}
                    placeholder="A sentence or two about the project, the timeline, and what success looks like."
                    value={values.message}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className={`${inputClass("message")} resize-none`}
                  />
                  {errors.message ? (
                    <p id="contact-message-error" role="alert" className="mt-1.5 text-[11.5px] text-rose-300">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-night/30 border-t-night"
                        />
                        Sending…
                      </>
                    ) : status === "sent" ? (
                      <>
                        <Icon name="check" className="h-4 w-4" />
                        Message sent
                      </>
                    ) : status === "error" ? (
                      <>
                        Try Again
                        <Icon name="send" className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Send Message
                        <Icon name="send" className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <p
                    aria-live="polite"
                    className={`text-[11.5px] ${
                      status === "error" ? "text-rose-300" : "text-haze"
                    }`}
                  >
                    {status === "sent"
                      ? "Thanks — your message is on its way."
                      : status === "handoff"
                        ? "Your mail app should be opening — press Send there. Nothing happened? Use the email above."
                        : status === "error"
                          ? errorMsg
                          : "No spam, no newsletter. Just a reply."}
                  </p>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
