"use client";

import { FormEvent, useEffect, useState } from "react";
import { announce, api } from "@/lib/api";
import { formatMoney } from "@/lib/format";
import { field, idOf, rows, text, type Row } from "@/lib/records";
import { Empty } from "@/components/portal/place-field";

export default function ToursPage() {
  const [packages, setPackages] = useState<Row[]>([]);
  const [bookings, setBookings] = useState<Row[]>([]);
  const [selected, setSelected] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");
  const [pickup, setPickup] = useState("");

  function load() {
    api.rider.tourPackages().then((data) => {
      const list = rows(data, ["packages", "tours", "items"]);
      setPackages(list);
      if (list[0]) setSelected(idOf(list[0]));
    }).catch(() => setPackages([]));
    api.rider.tours().then((data) => setBookings(rows(data, ["bookings", "tours", "items"]))).catch(() => setBookings([]));
  }
  useEffect(load, []);

  async function book(event: FormEvent) {
    event.preventDefault();
    try {
      await api.rider.bookTour({ packageId: selected, date, time, guests: Number(guests), pickup });
      announce("Tour booked");
      load();
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not book the tour");
    }
  }

  return (
    <div className="cards">
      <section className="card">
        <h2>Packages</h2>
        {packages.length === 0 ? <Empty>No packages listed right now</Empty> : (
          <div className="list">
            {packages.map((item) => (
              <button className="line" key={idOf(item)} type="button" onClick={() => setSelected(idOf(item))} style={{ width: "100%", background: selected === idOf(item) ? "var(--raised)" : "transparent", border: 0 }}>
                <span>{text(item, "name", "title")}<small style={{ display: "block" }}>{text(item, "duration", "description")}</small></span>
                <span>{formatMoney(field(item, "price", "amount", "fare"))}</span>
              </button>
            ))}
          </div>
        )}
        <h2 style={{ marginTop: 20 }}>My tour bookings</h2>
        {bookings.length === 0 ? <Empty>No bookings yet</Empty> : (
          <div className="list">
            {bookings.map((item, index) => (
              <div className="line" key={text(item, "code", "id") || index}>
                <span>{text(item, "name", "packageName", "title") || "Tour"}<small style={{ display: "block" }}>{text(item, "code", "bookingCode")}</small></span>
                <span>{text(item, "date")} {text(item, "status")}</span>
              </div>
            ))}
          </div>
        )}
      </section>
      <form className="card form" onSubmit={book}>
        <h2>Book a tour</h2>
        <p className="help">Times are East Africa Time.</p>
        <label className="field"><span>Date</span><input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></label>
        <label className="field"><span>Time</span><input type="time" value={time} onChange={(e) => setTime(e.target.value)} required /></label>
        <label className="field"><span>Guests</span><input value={guests} onChange={(e) => setGuests(e.target.value)} inputMode="numeric" /></label>
        <label className="field"><span>Pickup</span><input value={pickup} onChange={(e) => setPickup(e.target.value)} required /></label>
        <button className="btn btn-primary" disabled={!selected}>Confirm booking</button>
      </form>
    </div>
  );
}
