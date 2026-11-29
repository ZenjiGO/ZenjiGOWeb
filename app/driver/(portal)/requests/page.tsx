"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { announce, api } from "@/lib/api";
import { formatMoney } from "@/lib/format";
import { field, idOf, rows, text, type Row } from "@/lib/records";
import { Empty } from "@/components/portal/place-field";

export default function RequestsPage() {
  const router = useRouter();
  const [items, setItems] = useState<Row[] | null>(null);

  function load() {
    api.driver.rideRequests().then((data) => setItems(rows(data, ["requests", "rides", "items"]))).catch(() => setItems([]));
  }
  useEffect(() => {
    load();
    const timer = window.setInterval(load, 8000);
    return () => window.clearInterval(timer);
  }, []);

  async function accept(id: string) {
    try {
      await api.driver.acceptRide(id);
      router.push("/driver/active");
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not accept");
    }
  }

  if (!items) return <p className="muted">Loading</p>;
  if (!items.length) return <Empty>No ride requests nearby</Empty>;
  return (
    <div className="card list">
      {items.map((ride) => (
        <div className="line" key={idOf(ride)}>
          <span>
            {text(ride, "pickup_address", "pickupAddress")}
            <small style={{ display: "block" }}>{text(ride, "destination_address", "destinationAddress")} · {text(ride, "ride_type", "rideType")}</small>
          </span>
          <span>
            {formatMoney(field(ride, "fare", "amount"))}
            <button className="btn btn-primary btn-sm" type="button" onClick={() => accept(idOf(ride))}>Accept</button>
          </span>
        </div>
      ))}
    </div>
  );
}
