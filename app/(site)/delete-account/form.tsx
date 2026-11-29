"use client";

import { FormEvent, useState } from "react";
import { ORG_EMAIL } from "@/lib/config";

export function DeleteForm() {
  const [opened, setOpened] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) || "").trim();
    const body = [
      "I am submitting a ZenjiGO data deletion request.",
      "",
      "Full name: " + value("fullName"),
      "Email: " + value("email"),
      "Account phone number: " + value("phone"),
      "Account type: " + value("accountType"),
      "Request: " + value("requestType"),
      "Additional details: " + (value("details") || "None"),
      "",
      "I confirm that I am the account holder or authorised to make this request.",
    ].join("\n");
    const subject = "ZenjiGO Account or Data Deletion Request";
    setOpened(true);
    window.location.href = `mailto:${ORG_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="form card" onSubmit={onSubmit}>
      <h2>Submit a deletion request</h2>
      <p className="help">Fields are required except the note. Use the phone number on the ZenjiGO account.</p>
      <div className="grid-2">
        <label className="field"><span>Full name</span><input name="fullName" required maxLength={120} autoComplete="name" /></label>
        <label className="field"><span>Email</span><input name="email" type="email" required maxLength={160} autoComplete="email" /></label>
        <label className="field"><span>Phone on the account</span><input name="phone" type="tel" required maxLength={40} autoComplete="tel" /></label>
        <label className="field">
          <span>Account type</span>
          <select name="accountType" required defaultValue="">
            <option value="" disabled>Select</option>
            <option>Rider</option>
            <option>Driver</option>
            <option>Both rider and driver</option>
            <option>Not sure</option>
          </select>
        </label>
      </div>
      <label className="field">
        <span>What should we delete</span>
        <select name="requestType" required defaultValue="">
          <option value="" disabled>Select</option>
          <option value="Delete my ZenjiGO account and all associated personal data">Delete my account and associated personal data</option>
          <option value="Delete selected personal data without deleting my account">Delete selected personal data only</option>
        </select>
      </label>
      <label className="field">
        <span>Additional details</span>
        <textarea name="details" rows={4} maxLength={1500} placeholder="Which data, if you are not closing the account" />
      </label>
      <label className="switch">
        <input type="checkbox" name="confirm" required />
        I am the account holder, or I am authorised to make this request
      </label>
      <div className="hero-actions">
        <button className="btn btn-primary" type="submit">Prepare email request</button>
        <a className="btn btn-quiet" href={`mailto:${ORG_EMAIL}?subject=ZenjiGO%20Account%20or%20Data%20Deletion%20Request`}>Email support directly</a>
      </div>
      {opened ? <p className="help">If your email app did not open, send the request to {ORG_EMAIL} with the account phone number and the request type.</p> : null}
    </form>
  );
}
