"use client";

import { FormEvent, useEffect, useState } from "react";
import { announce, api } from "@/lib/api";
import { rows, text, type Row } from "@/lib/records";
import { Empty } from "@/components/portal/place-field";

export default function OffersPage() {
  const [code, setCode] = useState("");
  const [offers, setOffers] = useState<Row[]>([]);
  const [note, setNote] = useState("");

  useEffect(() => {
    api.rider.promos().then((data) => setOffers(rows(data, ["promos", "offers", "items"]))).catch(() => setOffers([]));
  }, []);

  async function apply(event: FormEvent) {
    event.preventDefault();
    try {
      const result = await api.rider.applyPromo(code.trim());
      setNote(text(result, "message") || "Code accepted. Add it again when you book, or it is stored for the next ride.");
      sessionStorage.setItem("zenjigo_pending_promo", JSON.stringify({ code: code.trim() }));
    } catch (error) {
      announce(error instanceof Error ? error.message : "That code was not accepted");
    }
  }

  return (
    <div className="cards">
      <form className="card form" onSubmit={apply}>
        <h2>Promo code</h2>
        <label className="field"><span>Code</span><input value={code} onChange={(e) => setCode(e.target.value)} required /></label>
        <button className="btn btn-primary">Apply</button>
        {note ? <p className="ok">{note}</p> : null}
      </form>
      <section className="card">
        <h2>Available offers</h2>
        {offers.length === 0 ? <Empty>No public offers right now</Empty> : (
          <div className="list">
            {offers.map((item, index) => (
              <div className="line" key={text(item, "code") || index}>
                <span>{text(item, "title", "name", "code")}<small style={{ display: "block" }}>{text(item, "description")}</small></span>
                <button className="btn btn-quiet" type="button" onClick={() => setCode(text(item, "code"))}>Use</button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
