"use client";

import { FormEvent, useEffect, useState } from "react";
import { announce, api } from "@/lib/api";
import { rows, text, type Row } from "@/lib/records";
import { PlaceField, type PlaceValue, Empty } from "@/components/portal/place-field";

export default function ParcelsPage() {
  const [items, setItems] = useState<Row[] | null>(null);
  const [pickup, setPickup] = useState<PlaceValue>({ address: "" });
  const [dest, setDest] = useState<PlaceValue>({ address: "" });
  const [description, setDescription] = useState("");
  const [receiver, setReceiver] = useState("");
  const [phone, setPhone] = useState("");
  const [weight, setWeight] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  function load() {
    api.rider.parcels().then((data) => setItems(rows(data, ["parcels", "items"]))).catch(() => setItems([]));
  }
  useEffect(load, []);

  async function book(event: FormEvent) {
    event.preventDefault();
    try {
      await api.rider.createParcel({
        pickupAddress: pickup.address,
        pickupLat: pickup.lat,
        pickupLng: pickup.lng,
        deliveryAddress: dest.address,
        destinationAddress: dest.address,
        deliveryLat: dest.lat,
        deliveryLng: dest.lng,
        description,
        receiverName: receiver,
        receiverPhone: phone,
        weight,
        pickupDate: date,
        pickupTime: time,
      });
      announce("Parcel booked");
      setDescription("");
      load();
    } catch (error) {
      announce(error instanceof Error ? error.message : "Could not book the parcel");
    }
  }

  return (
    <div className="cards">
      <form className="card form" onSubmit={book}>
        <h2>Send a parcel</h2>
        <PlaceField label="Pickup" value={pickup} onChange={setPickup} />
        <PlaceField label="Delivery" value={dest} onChange={setDest} />
        <label className="field"><span>What are you sending</span><input value={description} onChange={(e) => setDescription(e.target.value)} required /></label>
        <label className="field"><span>Receiver name</span><input value={receiver} onChange={(e) => setReceiver(e.target.value)} /></label>
        <label className="field"><span>Receiver phone</span><input value={phone} onChange={(e) => setPhone(e.target.value)} required /></label>
        <label className="field"><span>Weight</span><input value={weight} onChange={(e) => setWeight(e.target.value)} /></label>
        <div className="grid-2">
          <label className="field"><span>Pickup date</span><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
          <label className="field"><span>Pickup time</span><input type="time" value={time} onChange={(e) => setTime(e.target.value)} /></label>
        </div>
        <button className="btn btn-primary">Book parcel</button>
      </form>
      <section className="card">
        <h2>My parcels</h2>
        {!items ? <p className="muted">Loading</p> : items.length === 0 ? <Empty>No parcels yet</Empty> : (
          <div className="list">
            {items.map((item, index) => (
              <div className="line" key={text(item, "id") || index}>
                <span>{text(item, "description", "item") || "Parcel"}<small style={{ display: "block" }}>{text(item, "deliveryAddress", "destination_address", "destinationAddress")}</small></span>
                <span>{text(item, "status")}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
