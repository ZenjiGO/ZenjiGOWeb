"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/format";
import { field, rows, text, type Row } from "@/lib/records";
import { Empty } from "@/components/portal/place-field";

export default function DriverHistoryPage() {
  const [rides, setRides] = useState<Row[] | null>(null);
  useEffect(() => {
    api.driver.history().then((data) => setRides(rows(data, ["rides", "items", "history"]))).catch(() => setRides([]));
  }, []);
  if (!rides) return <p className="muted">Loading</p>;
  if (!rides.length) return <Empty>No rides yet</Empty>;
  return (
    <div className="card list">
      {rides.map((ride, index) => (
        <div className="line" key={text(ride, "id") || index}>
          <span>{text(ride, "pickup_address", "pickupAddress")}<small style={{ display: "block" }}>{text(ride, "destination_address", "destinationAddress")} · {text(ride, "status")}</small></span>
          <span>{formatMoney(field(ride, "fare", "amount"))}<small style={{ display: "block" }}>{formatDate(text(ride, "completed_at", "completedAt", "created_at"))}</small></span>
        </div>
      ))}
    </div>
  );
}
