"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { announce, api, setUser } from "@/lib/api";
import { formatMoney } from "@/lib/format";
import { field, idOf, rows, text, type Row } from "@/lib/records";
import { Empty } from "@/components/portal/place-field";

export default function DriverDashboard() {
  const [me, setMe] = useState<Row | null>(null);
  const [online, setOnline] = useState(false);
  const [requests, setRequests] = useState<Row[]>([]);
  const [today, setToday] = useState("—");

  useEffect(() => {
    api.driver.me().then((data) => {
      const row = data as Row;
      setMe(row);
      setUser(row);
      setOnline(Boolean(row.online || row.isOnline));
    }).catch((error) => announce(error instanceof Error ? error.message : "Request failed"));
    api.driver.rideRequests().then((data) => setRequests(rows(data, ["requests", "rides", "items"]).slice(0, 4))).catch(() => setRequests([]));
    api.driver.earnings().then((data) => {
      const rowsData = rows(data, ["days", "daily", "items"]);
      const sum = rowsData.reduce((total, row) => total + Number(field(row, "amount", "earnings", "total") || 0), 0);
      const direct = field(data, "today", "total", "amount");
      setToday(formatMoney(direct ?? (rowsData.length ? sum : null)));
    }).catch(() => setToday("—"));
  }, []);

  async function toggle(next: boolean) {
    try {
      await api.driver.setOnline(next);
      setOnline(next);
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not change status");
    }
  }

  return (
    <div className="cards">
      <section className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>Incoming requests</h2>
          <Link href="/driver/requests">View all</Link>
        </div>
        {requests.length === 0 ? <Empty>No requests right now</Empty> : (
          <div className="list">
            {requests.map((ride) => (
              <div className="line" key={idOf(ride)}>
                <span>{text(ride, "pickup_address", "pickupAddress")}<small style={{ display: "block" }}>{text(ride, "ride_type", "rideType")}</small></span>
                <span>{formatMoney(field(ride, "fare", "amount"))}</span>
              </div>
            ))}
          </div>
        )}
      </section>
      <aside className="form">
        <div className="card">
          <span className="muted">Status</span>
          <p className="stat" style={{ fontSize: 22 }}>{online ? "Online" : "Offline"}</p>
          <label className="switch">
            <input type="checkbox" checked={online} onChange={(event) => toggle(event.target.checked)} />
            {online ? "Accepting trips" : "Go online"}
          </label>
          <p className="help">{text(me, "fullName", "full_name")} · rating {text(me, "rating", "rating_avg", "average_rating") || "—"}</p>
        </div>
        <div className="card">
          <span className="muted">Earnings</span>
          <p className="stat">{today}</p>
          <Link href="/driver/earnings">Earnings and payouts</Link>
        </div>
      </aside>
    </div>
  );
}
