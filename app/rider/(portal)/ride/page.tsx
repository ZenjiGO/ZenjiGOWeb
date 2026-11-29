"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { PAYMENTS } from "@/lib/config";
import { announce, api } from "@/lib/api";
import { formatMoney } from "@/lib/format";
import { field, text, type Row } from "@/lib/records";

function RideScreen() {
  const params = useSearchParams();
  const id = params.get("id") || "";
  const [ride, setRide] = useState<Row | null>(null);
  const [reason, setReason] = useState("Changed plans");
  const [stars, setStars] = useState(5);
  const [feedback, setFeedback] = useState("");
  const [method, setMethod] = useState("cash");
  const [phone, setPhone] = useState("");

  async function load() {
    if (!id) return;
    const data = (await api.rider.getRide(id)) as Row;
    setRide((data.ride as Row) || data);
  }

  useEffect(() => {
    load().catch((error) => announce(error instanceof Error ? error.message : "Could not load the trip"));
    if (!id) return;
    const timer = window.setInterval(() => {
      api.rider.track(id).then((track) => {
        setRide((current) => ({ ...(current || {}), ...(track as Row) }));
      }).catch(() => undefined);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [id]);

  if (!id) return <p className="muted">No trip selected</p>;
  if (!ride) return <p className="muted">Loading the trip</p>;

  const pin = text(ride, "otp", "pin", "tripPin", "trip_pin");
  const status = text(ride, "status") || "Requested";

  return (
    <div className="cards">
      <section className="card">
        <p className="kicker">{status}</p>
        <h2>{text(ride, "pickup_address", "pickupAddress") || "Pickup"}</h2>
        <p className="sub">{text(ride, "destination_address", "destinationAddress")}</p>
        <p>{text(ride, "ride_type", "rideType")} · {formatMoney(field(ride, "fare", "total", "amount"))}</p>
        <p className="muted">{text(ride, "driverName", "driver_name") || "Waiting for a driver"} {text(ride, "plate", "plateNumber", "plate_number")}</p>
        {pin ? (
          <>
            <p className="kicker">Trip PIN</p>
            <div className="pin-row">
              {pin.slice(0, 4).split("").map((digit, index) => <span className="keycap" key={index}>{digit}</span>)}
            </div>
            <p className="help">Give this to the driver only when you board.</p>
          </>
        ) : null}
      </section>
      <aside className="form">
        <form className="card form" onSubmit={async (event) => {
          event.preventDefault();
          try {
            await api.rider.cancelRide(id, reason);
            announce("Ride cancelled");
            load();
          } catch (error) {
            announce(error instanceof Error ? error.message : "Could not cancel");
          }
        }}>
          <h2>Cancel</h2>
          <label className="field">
            <span>Reason</span>
            <select value={reason} onChange={(event) => setReason(event.target.value)}>
              {["Changed plans", "Driver taking too long", "Found another ride", "Other"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <button className="btn btn-secondary" type="submit">Cancel ride</button>
        </form>
        <form className="card form" onSubmit={async (event) => {
          event.preventDefault();
          try {
            await api.rider.payRide(id, method, phone);
            announce("Payment sent");
            load();
          } catch (error) {
            announce(error instanceof Error ? error.message : "Payment failed");
          }
        }}>
          <h2>Pay</h2>
          <label className="field">
            <span>Method</span>
            <select value={method} onChange={(event) => setMethod(event.target.value)}>
              {PAYMENTS.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          {method === "momo" ? <label className="field"><span>Mobile money number</span><input value={phone} onChange={(e) => setPhone(e.target.value)} /></label> : null}
          <button className="btn btn-primary" type="submit">Pay now</button>
        </form>
        <form className="card form" onSubmit={async (event) => {
          event.preventDefault();
          try {
            await api.rider.rate(id, stars, feedback);
            announce("Rating saved");
          } catch (error) {
            announce(error instanceof Error ? error.message : "Could not rate");
          }
        }}>
          <h2>Rate the driver</h2>
          <label className="field"><span>Stars</span><input type="number" min={1} max={5} value={stars} onChange={(e) => setStars(Number(e.target.value))} /></label>
          <label className="field"><span>Feedback</span><input value={feedback} onChange={(e) => setFeedback(e.target.value)} /></label>
          <button className="btn btn-secondary" type="submit">Submit</button>
        </form>
      </aside>
    </div>
  );
}

export default function RidePage() {
  return <Suspense fallback={<p className="muted">Loading the trip</p>}><RideScreen /></Suspense>;
}
