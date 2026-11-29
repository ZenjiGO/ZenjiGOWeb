"use client";

import { FormEvent, useState } from "react";
import { ORG_EMAIL } from "@/lib/config";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "ZenjiGO enquiry").trim();
    const message = String(data.get("message") || "").trim();
    const body = `${message}\n\n— ${name}${email ? ` (${email})` : ""}`;
    window.location.href = `mailto:${ORG_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    form.reset();
  }

  return (
    <form className="form card" onSubmit={onSubmit}>
      <h2>Send a message</h2>
      <div className="grid-2">
        <label className="field">
          <span>Full name</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <label className="field">
        <span>Subject</span>
        <input name="subject" required />
      </label>
      <label className="field">
        <span>Message</span>
        <textarea name="message" rows={5} required />
      </label>
      <button className="btn btn-primary" type="submit">Send message</button>
      {sent ? <p className="ok">Your email app should open with the message to {ORG_EMAIL}.</p> : null}
    </form>
  );
}
