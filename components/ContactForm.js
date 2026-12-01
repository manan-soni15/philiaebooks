"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const empty = { name: "", email: "", subject: "", message: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address so we can reply.";
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = "That email address doesn't look right.";
  if (!values.subject.trim()) errors.subject = "Add a short subject.";
  if (!values.message.trim()) errors.message = "Write a message.";
  else if (values.message.trim().length < 10) errors.message = "Add a little more detail (at least 10 characters).";
  return errors;
}

const fieldClass =
  "w-full border-b-2 bg-transparent px-1 py-3 text-base placeholder:text-ink-soft/70 focus:border-ink focus:outline-none";

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ kind: "idle", message: "" });

  const update = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus({ kind: "error", message: "Please fix the highlighted fields." });
      // Move focus to the first invalid field.
      const first = ["name", "email", "subject", "message"].find((f) => found[f]);
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    if (site.contactEndpoint) {
      setStatus({ kind: "loading", message: "Sending..." });
      try {
        const res = await fetch(site.contactEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error("Request failed");
        setValues(empty);
        setStatus({ kind: "success", message: "Thanks, your message was sent. We'll reply by email." });
      } catch {
        setStatus({ kind: "error", message: "Your message wasn't sent. Please try again in a moment." });
      }
      return;
    }

    if (site.contactEmail) {
      const body = `${values.message}\n\nFrom: ${values.name} (${values.email})`;
      window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
      setStatus({
        kind: "info",
        message: "Your email app should open with your message ready. Send it from there to reach us.",
      });
      return;
    }

    setStatus({
      kind: "info",
      message: "The contact form isn't connected yet, so your message was not sent.",
    });
  }

  const field = (name, label, props = {}) => {
    const error = errors[name];
    const Tag = props.as ?? "input";
    return (
      <div>
        <label htmlFor={`contact-${name}`} className="block text-sm font-medium">
          {label}
        </label>
        <Tag
          id={`contact-${name}`}
          name={name}
          value={values[name]}
          onChange={update(name)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `contact-${name}-error` : undefined}
          className={cn(fieldClass, error ? "border-[#8a2f1d]" : "border-ink/40")}
          {...props.attrs}
        />
        {error && (
          <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-[#8a2f1d]">
            {error}
          </p>
        )}
      </div>
    );
  };

  const isError = status.kind === "error";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7">
      {field("name", "Name", { attrs: { type: "text", autoComplete: "name" } })}
      {field("email", "Email", { attrs: { type: "email", autoComplete: "email", inputMode: "email" } })}
      {field("subject", "Subject", { attrs: { type: "text" } })}
      {field("message", "Message", { as: "textarea", attrs: { rows: 6 } })}

      <div>
        <button
          type="submit"
          disabled={status.kind === "loading"}
          className="inline-flex min-h-12 items-center justify-center rounded-sm bg-ink px-8 text-[0.95rem] font-medium text-ivory transition-colors hover:bg-olive-deep disabled:opacity-60"
        >
          Send message
        </button>
        <p
          role={isError ? "alert" : "status"}
          className={cn("mt-4 min-h-6 text-sm", isError ? "text-[#8a2f1d]" : "text-ink-soft")}
        >
          {status.message}
        </p>
      </div>
    </form>
  );
}
