"use client";

import { FormEvent, useEffect, useState } from "react";
import { announce, api } from "@/lib/api";
import { formatMoney } from "@/lib/format";
import { field, idOf, text, type Row } from "@/lib/records";
import { Empty } from "@/components/portal/place-field";

export default function ActiveRidePage() {
  const [ride, setRide] = useState<Row | null>(null);
  const [pin, setPin] = useState("");
  const [missing, setMissing] = useState(false);

  function load() {
    api.driver.activeRide().then((data) => {
      const row = ((data as Row)?.ride as Row) || (data as Row);
      if (!idOf(row)) {
        setMissing(true);
        setRide(null);
        return;
      }
      setRide(row);
      setMissing(false);
    }).catch(() => setMissing(true));
  }
  useEffect(load, []);

  async function status(next: string, otp?: string) {
    if (!ride) return;
    try {
      await api.driver.updateStatus(idOf(ride), next, otp);
      if (next === "started" && otp) setPin("");
      load();
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not update the trip");
    }
  }

  async function cash(event: FormEvent) {
    event.preventDefault();
    if (!ride) return;
    try {
      await api.driver.collectCash(idOf(ride));
      announce("Cash recorded");
      load();
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not record cash");
    }
  }

  if (missing) return <Empty>No active ride. Accept one from Ride requests.</Empty>;
  if (!ride) return <p className="muted">Loading</p>;

  return (
    <section className="card form" style={{ maxWidth: 640 }}>
      <p className="kicker">{text(ride, "status")}</p>
      <h2>{text(ride, "pickup_address", "pickupAddress")}</h2>
      <p>{text(ride, "destination_address", "destinationAddress")}</p>
      <p>{text(ride, "ride_type", "rideType")} · {formatMoney(field(ride, "fare", "amount"))}</p>
      <p className="muted">{text(ride, "riderName", "rider_name", "passengerName")}</p>
      <div className="hero-actions">
        <button className="btn btn-secondary" type="button" onClick={() => status("arriving")}>Arriving</button>
        <button className="btn btn-secondary" type="button" onClick={() => api.driver.reachedDestination(idOf(ride)).then(load).catch((error) => announce(error instanceof Error ? error.message : "Request failed"))}>At destination</button>
      </div>
      <form className="form" onSubmit={(event) => { event.preventDefault(); status("started", pin); }}>
        <label className="field"><span>Rider trip PIN</span><input value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))} inputMode="numeric" /></label>
        <button className="btn btn-primary">Start trip with PIN</button>
      </form>
      <form onSubmit={cash}><button className="btn btn-secondary" type="submit">Cash collected</button></form>
    </section>
  );
}
