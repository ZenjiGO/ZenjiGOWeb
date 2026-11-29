"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/format";
import { field, idOf, rows, text, type Row } from "@/lib/records";
import { Empty } from "@/components/portal/place-field";

export default function HistoryPage() {
  const [rides, setRides] = useState<Row[] | null>(null);
  useEffect(() => {
    api.rider.history().then((data) => setRides(rows(data, ["rides", "items", "history"]))).catch(() => setRides([]));
  }, []);
  if (!rides) return <p className="muted">Loading</p>;
  if (!rides.length) return <Empty>No rides yet</Empty>;
  return (
    <div className="card list">
      {rides.map((ride) => (
        <Link key={idOf(ride) || text(ride, "created_at")} href={`/rider/ride?id=${idOf(ride)}`}>
          <span>
            {text(ride, "pickup_address", "pickupAddress") || "Pickup"}
            <small style={{ display: "block" }}>{text(ride, "destination_address", "destinationAddress")} · {text(ride, "status")}</small>
          </span>
          <span>
            {formatMoney(field(ride, "fare", "total", "amount"))}
            <small style={{ display: "block" }}>{formatDate(text(ride, "created_at", "createdAt", "completed_at"))}</small>
          </span>
        </Link>
      ))}
    </div>
  );
}
