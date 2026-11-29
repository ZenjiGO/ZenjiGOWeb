"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { RIDE_TYPES } from "@/lib/config";
import { api } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/format";
import { field, idOf, rows, text, type Row } from "@/lib/records";
import { Empty } from "@/components/portal/place-field";

export default function RiderDashboard() {
  const [name, setName] = useState("");
  const [balance, setBalance] = useState<string>("—");
  const [rides, setRides] = useState<Row[] | null>(null);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    api.rider.me().then((me) => setName(text(me, "fullName", "full_name", "name"))).catch(() => setName(""));
    api.rider.walletBalance().then((wallet) => {
      const amount = field(wallet, "balance", "available", "amount") ?? field((wallet as Row)?.wallet as Row, "balance");
      setBalance(formatMoney(amount));
    }).catch(() => setBalance("—"));
    api.rider.history().then((data) => setRides(rows(data, ["rides", "items", "history"]).slice(0, 5))).catch(() => setRides([]));
    api.rider.activeRide().then((data) => {
      const ride = (data as Row)?.ride ?? data;
      const id = idOf(ride);
      if (id && text(ride, "status") && text(ride, "status") !== "null") setActive(id);
    }).catch(() => undefined);
  }, []);

  return (
    <div className="cards">
      <section className="card">
        <h2>{name ? name : "Where to"}</h2>
        <Link className="btn btn-secondary" href="/rider/book" style={{ width: "100%" }}>
          Enter a destination
        </Link>
        <div className="types" style={{ marginTop: 16 }}>
          {RIDE_TYPES.map((ride) => (
            <Link key={ride.id} href={`/rider/book?type=${ride.id}`}>
              <img src={ride.cutout} alt="" />
              <div>{ride.name}</div>
            </Link>
          ))}
        </div>
        <h2 style={{ marginTop: 24 }}>Recent rides</h2>
        {rides == null ? <p className="muted">Loading</p> : rides.length === 0 ? <Empty>No rides yet</Empty> : (
          <div className="list">
            {rides.map((ride) => (
              <Link key={idOf(ride)} href={`/rider/ride?id=${idOf(ride)}`}>
                <span>
                  {text(ride, "pickup_address", "pickupAddress") || "Pickup"}
                  <small style={{ display: "block" }}>{text(ride, "destination_address", "destinationAddress")}</small>
                </span>
                <span>{formatDate(text(ride, "created_at", "createdAt"))}</span>
              </Link>
            ))}
          </div>
        )}
      </section>
      <aside>
        {active ? (
          <div className="card" style={{ marginBottom: 16 }}>
            <h2>Trip in progress</h2>
            <Link className="btn btn-primary" href={`/rider/ride?id=${active}`}>Open trip</Link>
          </div>
        ) : null}
        <div className="card">
          <span className="muted">Wallet balance</span>
          <p className="stat">{balance}</p>
          <Link href="/rider/wallet">Top up</Link>
        </div>
      </aside>
    </div>
  );
}
