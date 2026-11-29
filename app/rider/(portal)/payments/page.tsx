"use client";

import { FormEvent, useEffect, useState } from "react";
import { MOBILE_PROVIDERS } from "@/lib/config";
import { announce, api } from "@/lib/api";
import { idOf, rows, text, type Row } from "@/lib/records";
import { Empty } from "@/components/portal/place-field";

export default function PaymentsPage() {
  const [items, setItems] = useState<Row[] | null>(null);
  const [kind, setKind] = useState("momo");
  const [label, setLabel] = useState("");
  const [phone, setPhone] = useState("");
  const [provider, setProvider] = useState<string>(MOBILE_PROVIDERS[0].code);
  const [last4, setLast4] = useState("");
  const [expiry, setExpiry] = useState("");

  function load() {
    api.rider.paymentMethods().then((data) => setItems(rows(data, ["methods", "paymentMethods", "items"]))).catch(() => setItems([]));
  }
  useEffect(load, []);

  async function add(event: FormEvent) {
    event.preventDefault();
    try {
      if (kind === "card") {
        if (!/^\d{4}$/.test(last4)) {
          announce("Enter only the last four digits");
          return;
        }
        await api.rider.addPaymentMethod({ type: "card", label, last4, expiry, brand: label });
      } else {
        await api.rider.addPaymentMethod({ type: "momo", provider, phone, label: label || provider });
      }
      announce("Payment method added");
      setLabel("");
      setPhone("");
      setLast4("");
      load();
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not add that method");
    }
  }

  return (
    <div className="cards">
      <section className="card">
        <h2>Saved methods</h2>
        <p className="help">The full card number and CVV are never sent from this page. Card charging needs a token from a payment provider.</p>
        {!items ? <p className="muted">Loading</p> : items.length === 0 ? <Empty>No saved payment methods</Empty> : (
          <div className="list">
            {items.map((item) => (
              <div className="line" key={idOf(item)}>
                <span>{text(item, "label", "brand", "provider", "type")}<small style={{ display: "block" }}>{text(item, "phone", "last4", "masked")}</small></span>
                <span>
                  <button className="btn btn-quiet" type="button" onClick={() => api.rider.setDefaultPayment(idOf(item)).then(() => announce("Default updated")).catch((error) => announce(error instanceof Error ? error.message : "Request failed"))}>Default</button>
                  <button className="btn btn-quiet" type="button" onClick={() => api.rider.deletePaymentMethod(idOf(item)).then(load).catch((error) => announce(error instanceof Error ? error.message : "Request failed"))}>Remove</button>
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
      <form className="card form" onSubmit={add}>
        <h2>Add a method</h2>
        <div className="seg">
          <button type="button" aria-pressed={kind === "momo"} onClick={() => setKind("momo")}>Mobile money</button>
          <button type="button" aria-pressed={kind === "card"} onClick={() => setKind("card")}>Card label</button>
        </div>
        <label className="field"><span>Label</span><input value={label} onChange={(e) => setLabel(e.target.value)} /></label>
        {kind === "momo" ? (
          <>
            <label className="field">
              <span>Network</span>
              <select value={provider} onChange={(e) => setProvider(e.target.value)}>
                {MOBILE_PROVIDERS.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}
              </select>
            </label>
            <label className="field"><span>Number registered with that network</span><input value={phone} onChange={(e) => setPhone(e.target.value)} required /></label>
          </>
        ) : (
          <>
            <label className="field"><span>Last four digits</span><input value={last4} onChange={(e) => setLast4(e.target.value.replace(/\D/g, "").slice(0, 4))} inputMode="numeric" required /></label>
            <label className="field"><span>Expiry MM/YY</span><input value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="MM/YY" /></label>
          </>
        )}
        <button className="btn btn-primary">Save payment method</button>
      </form>
    </div>
  );
}
